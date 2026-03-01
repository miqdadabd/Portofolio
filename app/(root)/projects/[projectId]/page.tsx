import { ProjectView } from '@/modules/projects/ui/views/project-view';
import { HydrateClient, trpc } from '@/trpc/server';
import { Metadata } from 'next';

interface PageProps {
  params: Promise<{ projectId: string }>;
}

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Detail',
};

const Page = async ({ params }: PageProps) => {
  const { projectId } = await params;

  void trpc.projects.getOne.prefetch({ projectId });

  return (
    <HydrateClient>
      <ProjectView projectId={projectId} />
    </HydrateClient>
  );
};

export default Page;
