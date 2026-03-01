import { ProjectIdView } from '@/modules/dashboard/ui/views/project-id-view';
import { HydrateClient, trpc } from '@/trpc/server';
import { Metadata } from 'next';

interface PageProps {
  params: Promise<{ projectId: string }>;
}

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Update project',
};

const Page = async ({ params }: PageProps) => {
  const { projectId } = await params;

  void trpc.projectsAdmin.getOne.prefetch({ projectId });

  return (
    <HydrateClient>
      <ProjectIdView projectId={projectId} />
    </HydrateClient>
  );
};

export default Page;
