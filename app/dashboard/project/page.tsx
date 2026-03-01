import { DEFAULT_LIMIT } from '@/lib/utils';
import { ProjectsView } from '@/modules/dashboard/ui/views/projects-view';
import { HydrateClient, trpc } from '@/trpc/server';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Project',
};

export const dynamic = 'force-dynamic';

const Page = async () => {
  void trpc.projectsAdmin.getMany.prefetch({ limit: DEFAULT_LIMIT });

  return (
    <HydrateClient>
      <ProjectsView />
    </HydrateClient>
  );
};

export default Page;
