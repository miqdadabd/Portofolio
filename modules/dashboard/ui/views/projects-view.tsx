import { ProjectCreateModal } from '../components/projects-create-modal';
import { ProjectsSection } from '../sections/projects-section';

export const ProjectsView = () => {
  return (
    <div className="flex flex-col gap-y-6 pt-2.5">
      <div className="flex items-center justify-between mb-6 px-4">
        <div>
          <h1 className="text-2xl font-bold">Project</h1>
          <p className="text-xs text-muted-foreground">Kelola data Anda</p>
        </div>
        <ProjectCreateModal />
      </div>
      <ProjectsSection />
    </div>
  );
};
