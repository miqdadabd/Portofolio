import { db } from '@/db';
import { z } from 'zod';
import { careers, careersInsertSchema, careersUpdateSchema } from '@/db/schema';
import { baseProcedure, createTRPCRouter, protectedProcedure } from '@/trpc/init';
import { desc, eq, inArray } from 'drizzle-orm';
import { TRPCError } from '@trpc/server';

export const careersAdminRouter = createTRPCRouter({
  getManyClient: baseProcedure.query(async () => {
    const careersData = await db.select().from(careers).orderBy(desc(careers.updatedAt), desc(careers.id));

    return careersData;
  }),
  bulkDelete: protectedProcedure
    .input(
      z.object({
        ids: z.array(z.string().uuid()),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const { id: userId } = ctx.user;
      const { ids } = input;

      if (!ids.length) {
        throw new TRPCError({ code: 'BAD_REQUEST', message: 'No items selected' });
      }

      if (!userId) {
        throw new TRPCError({ code: 'UNAUTHORIZED' });
      }

      const deletedItems = await db.delete(careers).where(inArray(careers.id, ids)).returning({ id: careers.id });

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

      const careersData = await db.select().from(careers).orderBy(desc(careers.updatedAt), desc(careers.id)).limit(limit).offset(offset);

      return {
        items: careersData,
        pageCount: limit,
      };
    }),
  update: protectedProcedure.input(careersUpdateSchema).mutation(async ({ input, ctx }) => {
    const { id, title, careerType, company, period, workType } = input;
    const { id: userId, role } = ctx.user;
    const isAdmin = role === 'admin';

    if (!userId) {
      throw new TRPCError({ code: 'UNAUTHORIZED' });
    }

    if (!isAdmin) {
      throw new TRPCError({ code: 'UNAUTHORIZED' });
    }

    if (!id) {
      throw new TRPCError({ code: 'BAD_REQUEST', message: 'ID is required' });
    }

    const updatedCareers = await db
      .update(careers)
      .set({
        title,
        careerType,
        company,
        period,
        workType,
      })
      .where(eq(careers.id, id));

    return updatedCareers;
  }),
  create: protectedProcedure.input(careersInsertSchema).mutation(async ({ input, ctx }) => {
    const { title, careerType, company, period, workType } = input;
    const { id: userId, role } = ctx.user;
    const isAdmin = role === 'admin';

    if (!userId) {
      throw new TRPCError({ code: 'UNAUTHORIZED' });
    }

    if (!isAdmin) {
      throw new TRPCError({ code: 'UNAUTHORIZED' });
    }

    const createdCareer = await db.insert(careers).values({
      title,
      careerType,
      company,
      period,
      workType,
    });

    return createdCareer;
  }),
});
