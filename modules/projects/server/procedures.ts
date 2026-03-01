import { db } from '@/db';
import { z } from 'zod';
import { imageProjects, projects } from '@/db/schema';
import { baseProcedure, createTRPCRouter } from '@/trpc/init';
import { count, desc, eq } from 'drizzle-orm';
import { TRPCError } from '@trpc/server';

export const projectsRouter = createTRPCRouter({
  getOne: baseProcedure.input(z.object({ projectId: z.string().uuid() })).query(async ({ input }) => {
    const { projectId } = input;

    const [project] = await db.select().from(projects).where(eq(projects.id, projectId));

    if (!project) {
      throw new TRPCError({ code: 'NOT_FOUND' });
    }

    const images = await db.select().from(imageProjects).where(eq(imageProjects.projectId, projectId));

    return {
      ...project,
      imageProjects: images,
    };
  }),
  getMany: baseProcedure
    .input(
      z.object({
        page: z.number().min(1).default(1),
        limit: z.number().min(1).max(100),
        category: z.string().optional(),
      })
    )
    .query(async ({ input }) => {
      const { page, limit, category } = input;
      const offset = (page - 1) * limit;

      const projectsData = await db
        .select()
        .from(projects)
        .where(category ? eq(projects.category, category) : undefined)
        .orderBy(desc(projects.updatedAt), desc(projects.id))
        .limit(limit)
        .offset(offset);

      const totalCountResult = await db.select({ count: count() }).from(projects);
      const totalCount = totalCountResult[0].count;

      // Calculate the actual number of pages
      const pageCount = Math.ceil(totalCount / limit);
      return {
        items: projectsData,
        pageCount: pageCount,
        totalCount: totalCount,
      };
    }),
});
