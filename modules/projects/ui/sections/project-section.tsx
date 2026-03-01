'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { IMAGE_FALLBACK } from '@/lib/utils';
import { trpc } from '@/trpc/client';
import { ExternalLink, GlobeIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Suspense, useState } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { FaGithub } from 'react-icons/fa';
import { ImageModal } from '../components/image-modal';

interface ProjectSectionProps {
  projectId: string;
}

export const ProjectSection = ({ projectId }: ProjectSectionProps) => {
  return (
    <Suspense fallback={<ProjectSectionSkeleton />}>
      <ErrorBoundary fallback={<p>Error</p>}>
        <ProjectSectionSuspense projectId={projectId} />
      </ErrorBoundary>
    </Suspense>
  );
};

const ProjectSectionSkeleton = () => {
  return (
    <div className="space-y-4 w-full max-w-6xl mx-auto p-4">
      {/* Header Skeleton */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Skeleton className="h-10 w-3/4 sm:w-1/2" />
        <Skeleton className="h-6 w-24" />
      </div>

      {/* Link Buttons Skeleton */}
      <div className="flex flex-wrap gap-3">
        <Skeleton className="h-9 w-32" />
        <Skeleton className="h-9 w-32" />
      </div>

      {/* Thumbnail Skeleton */}
      <Skeleton className="aspect-video w-full rounded-xl" />

      {/* Project description Skeleton */}
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="space-y-2">
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-3/4" />
        </div>
      </div>

      {/* Project gallery Skeleton */}
      <div className="space-y-6">
        <Separator className="bg-gray-800" />
        <Skeleton className="h-8 w-48" />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <Skeleton key={item} className="aspect-[4/3] w-full rounded-lg" />
          ))}
        </div>
      </div>

      {/* Project metadata Skeleton */}
      <div className="rounded-lg border border-gray-800 bg-gray-900/50 p-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Skeleton className="h-4 w-20 mb-2" />
            <Skeleton className="h-5 w-32" />
          </div>
          <div>
            <Skeleton className="h-4 w-24 mb-2" />
            <Skeleton className="h-5 w-32" />
          </div>
        </div>
      </div>
    </div>
  );
};

const ProjectSectionSuspense = ({ projectId }: ProjectSectionProps) => {
  const [project] = trpc.projects.getOne.useSuspenseQuery({ projectId });

  const [modalOpen, setModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const allImages = [
    { id: 'thumbnail', imageUrl: project.thumbnailUrl || IMAGE_FALLBACK },
    ...project.imageProjects.map((img) => ({
      id: img.id,
      imageUrl: img.imageUrl || '/placeholder.svg',
    })),
  ];

  // Open modal with thumbnail
  const openThumbnailModal = () => {
    setCurrentImageIndex(0);
    setModalOpen(true);
  };

  // Open modal with gallery image
  const openGalleryModal = (index: number) => {
    // Add 1 to skip the thumbnail which is at index 0
    setCurrentImageIndex(index + 1);
    setModalOpen(true);
  };

  return (
    <div className="space-y-4 w-full max-w-6xl mx-auto p-4">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-bold text-white sm:text-4xl">{project.title}</h1>
        <div className="relative inline-flex h-8 w-fit overflow-hidden rounded-lg p-[1px] focus:outline-none">
          <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#0A0A0A_0%,#007BFF_50%,#0A0A0A_100%)]" />
          <span
            className={`inline-flex h-full w-full cursor-pointer items-center justify-center rounded-lg
             bg-black px-3 text-sm font-medium text-white backdrop-blur-3xl gap-2 `}
          >
            {project.category || 'uncategorized'}
          </span>
        </div>
      </div>
      {/* Link */}
      <div className="flex flex-wrap gap-3">
        {project.webUrl && (
          <Button variant="black" size="sm" asChild className="border-gray-700 text-gray-300 hover:text-white">
            <Link href={project.webUrl} target="_blank" rel="noopener noreferrer">
              <GlobeIcon className="mr-2 h-4 w-4" />
              {project.category === 'CERTIFICATE' ? 'View Credentials' : 'Visit Website'}
              <ExternalLink className="ml-1 h-3 w-3" />
            </Link>
          </Button>
        )}

        {project.repositoryUrl && (
          <Button variant="black" size="sm" asChild className="border-gray-700 text-gray-300 hover:text-white">
            <Link href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
              <FaGithub className="mr-2 h-4 w-4" />
              View Code
              <ExternalLink className="ml-1 h-3 w-3" />
            </Link>
          </Button>
        )}
      </div>
      {/* Thumbnail */}
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-gray-800 cursor-pointer" onClick={openThumbnailModal}>
        <Image src={project.thumbnailUrl || IMAGE_FALLBACK} alt={project.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="text-white bg-black/50 px-4 py-2 rounded-md">View Larger</span>
        </div>
      </div>
      {/* Project description */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-white">About this project</h2>
        <p className="leading-relaxed text-gray-300">{project.description}</p>
      </div>

      {/* Project gallery */}
      {project.imageProjects.length > 0 && (
        <div className="space-y-6">
          <Separator className="bg-gray-800" />

          <h2 className="text-xl font-semibold text-white">Project Gallery</h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.imageProjects.map((image, index) => (
              <div key={image.id} className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-gray-800 cursor-pointer" onClick={() => openGalleryModal(index)}>
                <Image src={image.imageUrl || '/placeholder.svg'} alt={`Project image ${image.id}`} fill className="object-cover transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white bg-black/50 px-4 py-2 rounded-md">View Larger</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Project metadata */}
      <div className="rounded-lg border border-gray-800 bg-black p-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm text-gray-400">Created</p>
            <p className="text-gray-300">
              {new Date(project.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Last Updated</p>
            <p className="text-gray-300">
              {new Date(project.updatedAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
        </div>
      </div>

      <ImageModal isOpen={modalOpen} onClose={() => setModalOpen(false)} images={allImages} currentIndex={currentImageIndex} />
    </div>
  );
};
