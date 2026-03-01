import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { trpc } from '@/trpc/client';
import { motion } from 'framer-motion';
import { Suspense, useState } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { ProjectCard } from '../components/project-card';
import { PaginationControls } from '../components/pagination-controls';
import { categories } from '@/lib/utils';
import SearchButton from '../components/search-button';

export const ProjectsSection = () => {
  return (
    <Suspense fallback={<ProjectsSectionSkeleton />}>
      <ErrorBoundary fallback={<p>Error</p>}>
        <ProjectsSectionSuspense />
      </ErrorBoundary>
    </Suspense>
  );
};

const ProjectsSectionSkeleton = () => {
  return (
    <>
      <div className="flex flex-col-reverse md:flex-row justify-between gap-4">
        <Skeleton className="w-24 h-10" />
        <Skeleton className="w-24 h-10" />
      </div>
      <div className="w-full pt-4 px-4 overflow-hidden">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className="w-full h-[400px]" />
          ))}
        </div>
      </div>
    </>
  );
};

const ProjectsSectionSuspense = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const [projects] = trpc.projects.getMany.useSuspenseQuery({ page: currentPage, limit: itemsPerPage, category: selectedCategory });

  const allProjects = projects.items || [];
  const pageCount = projects.pageCount || 1;
  const totalProjects = projects.totalCount;

  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value === 'all' ? undefined : value);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div>
      <div className="flex flex-col-reverse md:flex-row justify-between gap-4">
        <Select onValueChange={handleCategoryChange} defaultValue="all">
          <SelectTrigger className="bg-black text-white">
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent className="bg-black text-white">
            <SelectItem value="all">All Projects</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category.id} value={category.name}>
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <SearchButton />
      </div>

      {/* grid card */}
      <div className="w-full pt-4 px-4 overflow-hidden">
        {allProjects.length === 0 ? (
          <div className="flex h-60 items-center justify-center rounded-lg border border-gray-800">
            <p className="text-white">No projects found</p>
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1,
                },
              },
            }}
            initial="hidden"
            animate="visible"
            key={`page-${currentPage}-category-${selectedCategory}`}
          >
            {allProjects.map((project, index) => (
              <motion.div
                key={project.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.5,
                      delay: index * 0.1,
                    },
                  },
                }}
              >
                <ProjectCard id={project.id} category={project.category} description={project.description} title={project.title} repositoryUrl={project.repositoryUrl} thumbnailUrl={project.thumbnailUrl} webUrl={project.webUrl} />
              </motion.div>
            ))}
          </motion.div>
        )}
        <PaginationControls currentPage={currentPage} totalPages={pageCount} onPageChange={handlePageChange} />
      </div>

      <div className="mt-6 text-center text-sm text-gray-400">
        Showing {allProjects.length} of {totalProjects} projects
      </div>
    </div>
  );
};
