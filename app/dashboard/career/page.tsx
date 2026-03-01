import { DEFAULT_LIMIT } from '@/lib/utils';
import { CareerView } from '@/modules/dashboard/ui/views/career-view';
import { HydrateClient, trpc } from '@/trpc/server';
import { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Karir',
};

const Page = async () => {
  void trpc.careersAdmin.getMany.prefetch({ limit: DEFAULT_LIMIT });

  return (
    <HydrateClient>
      <CareerView />
    </HydrateClient>
  );
};

export default Page;
