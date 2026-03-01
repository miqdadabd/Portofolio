import { db } from '@/db';
import { baseProcedure, createTRPCRouter, protectedProcedure } from '@/trpc/init';
import { TRPCError } from '@trpc/server';
import { review, reviewInsertSchema } from '@/db/schema';
import { z } from 'zod';
import { desc, inArray } from 'drizzle-orm';
import { UTApi } from 'uploadthing/server';

export const reviewsRouter = createTRPCRouter({
  bulkDelete: protectedProcedure
    .input(
      z.object({
        ids: z.array(z.string().uuid()),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const { id: userId } = ctx.user;
      const { ids } = input;
      const utapi = new UTApi();

      if (!ids.length) {
        throw new TRPCError({ code: 'BAD_REQUEST', message: 'No items selected' });
      }

      if (!userId) {
        throw new TRPCError({ code: 'UNAUTHORIZED' });
      }

      const existingImages = await db.select({ imageKey: review.imageKey }).from(review).where(inArray(review.id, ids));

      const imageKeys = existingImages.map((img) => img.imageKey).filter((key): key is string => key !== null && key !== undefined);

      if (imageKeys.length > 0) {
        await utapi.deleteFiles(imageKeys);
      }

      const deletedItems = await db.delete(review).where(inArray(review.id, ids)).returning({ id: review.id });

      // Check if all items were deleted
      const deletedCount = deletedItems.length;
      const notDeletedCount = ids.length - deletedCount;

      return {
        success: true,
        deletedCount,
        notDeletedCount,
        deletedIds: deletedItems.map((item) => item.id),
      };
    }),
  getMany: baseProcedure
    .input(
      z.object({
        page: z.number().min(1).default(1),
        limit: z.number().min(1).max(100),
      })
    )
    .query(async ({ input }) => {
      const { page, limit } = input;
      const offset = (page - 1) * limit;

      const reviewData = await db.select().from(review).orderBy(desc(review.updatedAt), desc(review.id)).limit(limit).offset(offset);

      return {
        items: reviewData,
        pageCount: limit,
      };
    }),
  create: baseProcedure.input(reviewInsertSchema).mutation(async ({ input }) => {
    const { firstName, lastName, rating, comment, email, imageUrl, imageKey } = input;

    if (!firstName || !lastName || rating <= 0) {
      throw new TRPCError({ code: 'BAD_REQUEST', message: 'first name, last name and rating is required' });
    }

    const createdReview = await db.insert(review).values({
      firstName,
      lastName,
      rating,
      comment,
      email,
      imageUrl,
      imageKey,
    });

    return createdReview;
  }),
});
