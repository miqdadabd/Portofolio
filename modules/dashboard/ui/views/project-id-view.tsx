import { FormProjectSection } from '../sections/form-project-section';

interface ProjectIdViewProps {
  projectId: string;
}

export const ProjectIdView = ({ projectId }: ProjectIdViewProps) => {
  return (
    <div className="px-4 pt-2.5 max-w-screen pb-4">
      <FormProjectSection projectId={projectId} />
    </div>
  );
};
