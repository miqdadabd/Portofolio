import { db } from '@/db';
import { z } from 'zod';
import { users } from '@/db/schema';
import { baseProcedure, createTRPCRouter, protectedProcedure } from '@/trpc/init';
import { desc, eq, inArray } from 'drizzle-orm';
import { TRPCError } from '@trpc/server';
import { UTApi } from 'uploadthing/server';

export const usersAdminRouter = createTRPCRouter({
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

      const existingImages = await db.select({ imageKey: users.imageKey }).from(users).where(inArray(users.id, ids));

      const imageKeys = existingImages.map((img) => img.imageKey).filter((key): key is string => key !== null && key !== undefined);

      if (imageKeys.length > 0) {
        await utapi.deleteFiles(imageKeys);
      }

      const deletedItems = await db.delete(users).where(inArray(users.id, ids)).returning({ id: users.id });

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

      const usersData = await db.select().from(users).orderBy(desc(users.updatedAt), desc(users.id)).limit(limit).offset(offset);

      return {
        items: usersData,
        pageCount: limit,
      };
    }),
  removeImage: protectedProcedure.mutation(async ({ ctx }) => {
    const { id: userId } = ctx.user;
    const utapi = new UTApi();

    if (!userId) {
      throw new TRPCError({ code: 'UNAUTHORIZED' });
    }

    const [existingImage] = await db
      .select({
        imageKey: users.imageKey,
      })
      .from(users)
      .where(eq(users.id, userId));

    if (!existingImage) {
      throw new TRPCError({ code: 'BAD_REQUEST' });
    }

    if (existingImage.imageKey) {
      await utapi.deleteFiles(existingImage.imageKey);
    }

    const [removedImage] = await db.update(users).set({ image: null, imageKey: null }).where(eq(users.id, userId)).returning();

    return removedImage;
  }),
});
