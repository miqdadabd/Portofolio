import { db } from '@/db';
import { z } from 'zod';
import { imageProjects, projects, projectUpdateSchema } from '@/db/schema';
import { baseProcedure, createTRPCRouter, protectedProcedure } from '@/trpc/init';
import { desc, eq, inArray } from 'drizzle-orm';
import { TRPCError } from '@trpc/server';
import { UTApi } from 'uploadthing/server';

export const projectsAdminRouter = createTRPCRouter({
  bulkDeleteProject: protectedProcedure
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

      const existingImages = await db.select({ imageKey: imageProjects.imageKey }).from(imageProjects).where(inArray(imageProjects.projectId, ids));
      const imageKeys = existingImages.map((img) => img.imageKey).filter((key): key is string => key !== null && key !== undefined);

      if (imageKeys.length > 0) {
        await utapi.deleteFiles(imageKeys);
      }

      const existingThumbnail = await db.select({ thumbnailKey: projects.thumbnailKey }).from(projects).where(inArray(projects.id, ids));
      const thumbnailKeys = existingThumbnail.map((img) => img.thumbnailKey).filter((key): key is string => key !== null && key !== undefined);

      if (thumbnailKeys.length > 0) {
        await utapi.deleteFiles(thumbnailKeys);
      }

      const deletedItems = await db.delete(projects).where(inArray(projects.id, ids)).returning({ id: projects.id });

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
        categoryId: z.string().uuid().nullish(),
        page: z.number().min(1).default(1),
        limit: z.number().min(1).max(100),
      })
    )
    .query(async ({ input }) => {
      const { page, limit, categoryId } = input;
      const offset = (page - 1) * limit;

      const projectsData = await db.select().from(projects).orderBy(desc(projects.updatedAt), desc(projects.id)).limit(limit).offset(offset);

      return {
        items: projectsData,
        pageCount: limit,
      };
    }),
  removeImage: protectedProcedure.input(z.object({ imageId: z.string().uuid() })).mutation(async ({ ctx, input }) => {
    const { imageId } = input;
    const { id: userId } = ctx.user;
    const utapi = new UTApi();

    if (!imageId) {
      throw new TRPCError({ code: 'NOT_FOUND' });
    }

    if (!userId) {
      throw new TRPCError({ code: 'UNAUTHORIZED' });
    }

    const [existingImage] = await db
      .select({
        imageKey: imageProjects.imageKey,
      })
      .from(imageProjects)
      .where(eq(imageProjects.id, imageId));

    if (!existingImage) {
      throw new TRPCError({ code: 'BAD_REQUEST' });
    }

    if (existingImage.imageKey) {
      await utapi.deleteFiles(existingImage.imageKey);
    }

    const [removedImage] = await db.delete(imageProjects).where(eq(imageProjects.id, imageId)).returning();

    return removedImage;
  }),
  removeProject: protectedProcedure.input(z.object({ projectId: z.string().uuid() })).mutation(async ({ ctx, input }) => {
    const { projectId } = input;
    const { id: userId } = ctx.user;

    if (!projectId) {
      throw new TRPCError({ code: 'NOT_FOUND' });
    }

    if (!userId) {
      throw new TRPCError({ code: 'UNAUTHORIZED' });
    }

    const [removedProject] = await db.delete(projects).where(eq(projects.id, projectId)).returning();

    return removedProject;
  }),
  updateProject: protectedProcedure.input(projectUpdateSchema).mutation(async ({ ctx, input }) => {
    const { id, title, category, description, repositoryUrl, visibility, webUrl } = input;
    const { id: userId } = ctx.user;

    if (!id) {
      throw new TRPCError({ code: 'NOT_FOUND' });
    }

    if (!userId) {
      throw new TRPCError({ code: 'UNAUTHORIZED' });
    }

    const [updatedProject] = await db
      .update(projects)
      .set({
        title,
        description,
        category,
        repositoryUrl,
        visibility,
        webUrl,
        updatedAt: new Date(),
      })
      .where(eq(projects.id, id))
      .returning();

    return updatedProject;
  }),
  createTitle: protectedProcedure.input(z.object({ title: z.string().min(1) })).mutation(async ({ ctx, input }) => {
    const { id: userId } = ctx.user;
    const { title } = input;

    const [project] = await db
      .insert(projects)
      .values({
        userId,
        title,
      })
      .returning();

    return project;
  }),
});
