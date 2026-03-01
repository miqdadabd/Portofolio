import { ReviewView } from '@/modules/review/ui/views/review-view';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Add Review',
};

const Page = () => {
  return <ReviewView />;
};

export default Page;
