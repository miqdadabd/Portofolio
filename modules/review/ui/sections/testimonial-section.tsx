import { DEFAULT_LIMIT } from '@/lib/utils';
import { trpc } from '@/trpc/client';
import { PenToolIcon, StarIcon } from 'lucide-react';
import { AnimatedTestimonials } from '../components/animated-testimonial';
import { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { Skeleton } from '@/components/ui/skeleton';

export const TestimonialSection = () => {
  return (
    <Suspense fallback={<TestimonialSectionSkeleton />}>
      <ErrorBoundary fallback={<p>Error</p>}>
        <TestimonialSectionSuspense />
      </ErrorBoundary>
    </Suspense>
  );
};

const TestimonialSectionSkeleton = () => {
  return (
    <div className="space-y-4">
      {/* Grid - Statistik Review */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Average Rating */}
        <div className="rounded-lg border bg-black p-4 text-white shadow-sm">
          <div className="flex flex-row items-center justify-between pb-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-4" />
          </div>
          <div className="flex items-center gap-2">
            <Skeleton className="h-8 w-12" />
            <Skeleton className="h-4 w-10" />
          </div>
        </div>

        {/* Total Review */}
        <div className="rounded-lg border bg-black p-4 text-white shadow-sm">
          <div className="flex flex-row items-center justify-between pb-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-4" />
          </div>
          <Skeleton className="h-8 w-12" />
        </div>

        {/* Rating Distribution */}
        <div className="rounded-lg border bg-black p-4 text-white shadow-sm col-span-2">
          <Skeleton className="h-4 w-36 mb-2" />
          <div className="space-y-2">
            {[...Array(5)].map((_, index) => (
              <div key={index} className="flex items-center gap-2">
                <Skeleton className="h-4 w-12" />
                <Skeleton className="h-2 w-full" />
                <Skeleton className="h-4 w-10" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const TestimonialSectionSuspense = () => {
  const [item] = trpc.dashboard.getCount.useSuspenseQuery();
  const [testimonials] = trpc.review.getMany.useSuspenseQuery({ limit: DEFAULT_LIMIT });
  const testimonial = testimonials.items.map((test) => ({
    id: test.id,
    firstName: test.firstName,
    lastName: test.lastName,
    email: test.email ?? '',
    rating: test.rating,
    imageUrl: test.imageUrl,
    comment: test.comment ?? '',
  }));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="rounded-lg border bg-black p-4 text-white shadow-sm">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="text-sm font-medium">Average Rating</h3>
            <StarIcon className="size-4 fill-yellow-400 text-yellow-400" />
          </div>
          <div className="flex items-center gap-2">
            <p className="text-2xl font-bold">{item.reviewRating}</p>
            <p className="text-xs text-muted">of 5</p>
          </div>
        </div>
        <div className="rounded-lg border bg-black p-4 text-white shadow-sm">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="text-sm font-medium">Total Review</h3>
            <PenToolIcon className="size-4" />
          </div>
          <div className="flex items-center gap-2">
            <p className="text-2xl font-bold">{item.reviewsCount}</p>
          </div>
        </div>
        <div className="rounded-lg border bg-black p-4 text-white shadow-sm col-span-2">
          <h3 className="text-sm font-medium pb-2">Rating Distribution</h3>
          <div className="space-y-2">
            {Object.entries(item.ratingDistribution).map(([rating, count]) => (
              <div key={rating} className="flex items-center gap-2">
                <div className="flex w-12 items-center gap-1">
                  <StarIcon className="size-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm">{rating}</span>
                </div>
                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-yellow-400 transition-all duration-300"
                    style={{
                      width: `${(count / item.reviewsCount) * 100}%`,
                    }}
                  />
                </div>
                <span className="text-sm text-muted w-12 text-right">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <AnimatedTestimonials testimonials={testimonial} autoplay={true} />
    </div>
  );
};
