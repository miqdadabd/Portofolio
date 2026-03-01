'use client';

import { useRouter } from 'next/navigation';
import { ProjectSection } from '../sections/project-section';

interface ProjectViewProps {
  projectId: string;
}

export const ProjectView = ({ projectId }: ProjectViewProps) => {
  const router = useRouter();
  return (
    <div className="space-y-10 z-[9999]">
      <div>
        <button className="relative inline-flex h-8 overflow-hidden rounded-lg p-[1px] focus:outline-none" onClick={() => router.back()}>
          <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#0A0A0A_0%,#007BFF_50%,#0A0A0A_100%)]" />
          <span
            className={`inline-flex h-full w-full cursor-pointer items-center justify-center rounded-lg
             bg-black px-3 text-sm font-medium text-white backdrop-blur-3xl gap-2 `}
          >
            Back
          </span>
        </button>
      </div>
      <ProjectSection projectId={projectId} />
    </div>
  );
};
