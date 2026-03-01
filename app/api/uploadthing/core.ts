import { z } from 'zod';
import { createUploadthing, type FileRouter } from 'uploadthing/next';
import { UploadThingError, UTApi } from 'uploadthing/server';
import { db } from '@/db';
import { imageProjects, projects, users } from '@/db/schema';
import { and, eq } from 'drizzle-orm';
import { currentUser } from '@/hooks/auth-server';

const f = createUploadthing();

export const ourFileRouter = {
  reviewUploader: f({ image: { maxFileSize: '4MB', maxFileCount: 1 } })
    .middleware(async () => {
      return { timestamp: new Date().toISOString() };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log('Upload completed at', metadata.timestamp);
      console.log('file URL', file.ufsUrl);
      return {
        uploadedAt: metadata.timestamp,
        fileUrl: file.ufsUrl,
      };
    }),
  addImageProjectUploader: f({
    image: {
      maxFileSize: '4MB',
      maxFileCount: 1,
    },
  })
    .input(
      z.object({
        projectId: z.string().uuid(),
      })
    )
    .middleware(async ({ input }) => {
      const user = await currentUser();

      if (!user) throw new UploadThingError('Unauthorized');

      return { user, ...input };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      await db.insert(imageProjects).values({ imageUrl: file.ufsUrl, imageKey: file.key, projectId: metadata.projectId }).returning();

      return { uploadedBy: metadata.user.id };
    }),
  changeImageProjectUploader: f({
    image: {
      maxFileSize: '4MB',
      maxFileCount: 1,
    },
  })
    .input(
      z.object({
        projectId: z.string().uuid(),
        imageId: z.string().uuid(),
      })
    )
    .middleware(async ({ input }) => {
      const user = await currentUser();

      if (!user) throw new UploadThingError('Unauthorized');
      if (!user.id) throw new UploadThingError('Unauthorized');

      const [existingUser] = await db.select().from(users).where(eq(users.id, user.id));

      if (!existingUser) throw new UploadThingError('Unauthorized');

      const [existingImage] = await db
        .select({
          imageKey: imageProjects.imageKey,
        })
        .from(imageProjects)
        .where(and(eq(imageProjects.projectId, input.projectId), eq(imageProjects.id, input.imageId)));

      if (!existingImage) throw new UploadThingError('Not found');

      if (existingImage.imageKey) {
        const utapi = new UTApi();

        await utapi.deleteFiles(existingImage.imageKey);
        await db
          .update(imageProjects)
          .set({ imageKey: null, imageUrl: null })
          .where(and(eq(imageProjects.projectId, input.projectId), eq(imageProjects.id, input.imageId)));
      }

      return { user, ...input };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      await db
        .update(imageProjects)
        .set({ imageUrl: file.ufsUrl, imageKey: file.key })
        .where(and(eq(imageProjects.projectId, metadata.projectId), eq(imageProjects.id, metadata.imageId)));

      return { uploadedBy: metadata.user.id };
    }),
  changeThumbnailProjectUploader: f({
    image: {
      maxFileSize: '4MB',
      maxFileCount: 1,
    },
  })
    .input(
      z.object({
        projectId: z.string().uuid(),
      })
    )
    .middleware(async ({ input }) => {
      const user = await currentUser();

      if (!user) throw new UploadThingError('Unauthorized');
      if (!user.id) throw new UploadThingError('Unauthorized');

      const [existingUser] = await db.select().from(users).where(eq(users.id, user.id));

      if (!existingUser) throw new UploadThingError('Unauthorized');

      const [existingImage] = await db
        .select({
          thumbnailKey: projects.thumbnailKey,
        })
        .from(projects)
        .where(eq(projects.id, input.projectId));

      if (!existingImage) throw new UploadThingError('Not found');

      if (existingImage.thumbnailKey) {
        const utapi = new UTApi();

        await utapi.deleteFiles(existingImage.thumbnailKey);
        await db.update(projects).set({ thumbnailKey: null, thumbnailUrl: null }).where(eq(projects.id, input.projectId));
      }

      return { user, ...input };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      await db.update(projects).set({ thumbnailUrl: file.ufsUrl, thumbnailKey: file.key }).where(eq(projects.id, metadata.projectId));

      return { uploadedBy: metadata.user.id };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
