import { ReviewDashboardSection } from '../sections/review-dashboard-section';

export const ReviewDashboardView = () => {
  return (
    <div className="flex flex-col gap-y-6 pt-2.5 px-4">
      <div>
        <h1 className="text-2xl font-bold">Review</h1>
        <p className="text-xs text-muted-foreground">Kelola data review</p>
      </div>
      <ReviewDashboardSection />
    </div>
  );
};
