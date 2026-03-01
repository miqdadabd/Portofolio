import { createTRPCRouter } from '../init';
import { usersAdminRouter } from '@/modules/dashboard/server/users-procedures';
import { projectsAdminRouter } from '@/modules/dashboard/server/project-procedures';
import { reviewsRouter } from '@/modules/review/server/procedures';
import { careersAdminRouter } from '@/modules/dashboard/server/careers-procedures';
import { dashboardRouter } from '@/modules/dashboard/server/dashboard-procedures';
import { projectsRouter } from '@/modules/projects/server/procedures';

export const appRouter = createTRPCRouter({
  dashboard: dashboardRouter,
  projectsAdmin: projectsAdminRouter,
  usersAdmin: usersAdminRouter,
  careersAdmin: careersAdminRouter,
  review: reviewsRouter,
  projects: projectsRouter,
});
// export type definition of API
export type AppRouter = typeof appRouter;
