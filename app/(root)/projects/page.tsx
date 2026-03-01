import { ProjectsView } from '@/modules/projects/ui/views/projects-view';
import { HydrateClient, trpc } from '@/trpc/server';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects',
};

export const dynamic = 'force-dynamic';

const Page = async () => {
  void trpc.projects.getMany.prefetch({ limit: 12 });
  return (
    <HydrateClient>
      <ProjectsView />
    </HydrateClient>
  );
};

export default Page;
