import { DEFAULT_LIMIT } from '@/lib/utils';
import { TestimonialView } from '@/modules/review/ui/views/testimonial-view';
import { HydrateClient, trpc } from '@/trpc/server';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Testimonials',
};

export const dynamic = 'force-dynamic';

const Page = async () => {
  void trpc.dashboard.getCount.prefetch();
  void trpc.review.getMany.prefetch({ limit: DEFAULT_LIMIT });

  return (
    <HydrateClient>
      <TestimonialView />
    </HydrateClient>
  );
};

export default Page;
