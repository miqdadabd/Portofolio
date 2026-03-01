'use client';

import { trpc } from '@/trpc/client';
import { GraduationCap, Briefcase, Book } from 'lucide-react';

const careerIcons = {
  graduate: GraduationCap,
  work: Briefcase,
  study: Book,
};

export const TimelineSection = () => {
  const { data: career, isLoading } = trpc.careersAdmin.getManyClient.useQuery();

  if (isLoading) return <p className="text-center text-gray-500">Loading...</p>;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="text-center mb-12 relative ">
        <h2 className="text-4xl font-bold text-white">Career Timeline</h2>
        <p className="text-zinc-400 mt-2">A journey through my studies, work experiences, and achievements</p>
      </div>
      <div className="relative border-l-4 border-blue-500 pl-4 space-y-6">
        {career?.map((item) => {
          const Icon = careerIcons[item.careerType] || Briefcase;
          return (
            <div key={item.id} className="relative">
              <div className="absolute -left-[10px] top-0 bg-blue-500 w-4 h-4 rounded-full animate-ping" />
              <div className="bg-black border p-4 shadow-md rounded-lg">
                <h3 className="font-semibold text-lg text-white flex items-center gap-2">
                  {item.title ?? 'Untitled'}
                  <Icon className="size-5 text-blue-500" />
                </h3>
                <p className="text-white text-sm">{item.company ?? 'Unknown Company'}</p>
                <p className="text-sm text-white capitalize">{item.workType}</p>
                <span className="text-xs text-white block mt-2">{item.period ?? 'No period'}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
