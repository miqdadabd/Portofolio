import { DEFAULT_LIMIT } from '@/lib/utils';
import { ReviewDashboardView } from '@/modules/dashboard/ui/views/review-dashboard-view';
import { HydrateClient, trpc } from '@/trpc/server';
import { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Review',
};

const Page = async () => {
  void trpc.review.getMany.prefetch({ limit: DEFAULT_LIMIT });

  return (
    <HydrateClient>
      <ReviewDashboardView />
    </HydrateClient>
  );
};

export default Page;
