import { DashboardView } from '@/modules/dashboard/ui/views/dashboard-view';
import { HydrateClient, trpc } from '@/trpc/server';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dashboard',
};

export const dynamic = 'force-dynamic';

const Page = async () => {
  void trpc.dashboard.getCount.prefetch();

  return (
    <HydrateClient>
      <DashboardView />
    </HydrateClient>
  );
};

export default Page;
