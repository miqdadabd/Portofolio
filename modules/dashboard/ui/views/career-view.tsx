import { CareersModal } from '../components/careers-modal';
import { CareersSection } from '../sections/career-section';

export const CareerView = () => {
  return (
    <div className="flex flex-col gap-y-6 pt-2.5">
      <div className="flex items-center justify-between mb-6 px-4">
        <div>
          <h1 className="text-2xl font-bold">Karir</h1>
          <p className="text-xs text-muted-foreground">Kelola data karir Anda</p>
        </div>
        <CareersModal />
      </div>
      <CareersSection />
    </div>
  );
};
