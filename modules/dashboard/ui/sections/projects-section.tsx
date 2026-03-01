'use client';

import { AlertBulkDelete } from '@/components/alert-bulk-delete';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DEFAULT_LIMIT, IMAGE_FALLBACK } from '@/lib/utils';
import { trpc } from '@/trpc/client';
import { format } from 'date-fns';
import { EyeIcon, Globe2Icon, Loader2Icon, LockIcon, MoreHorizontalIcon, PencilIcon, Trash2Icon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Suspense, useState } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { toast } from 'sonner';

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
      <div className="border-y">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[510px]">Thumbnail</TableHead>
              <TableHead>Kategori</TableHead>
              <TableHead>Visibilitas</TableHead>

              <TableHead>Dibuat</TableHead>
              <TableHead>Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array.from({ length: 5 }).map((_, index) => (
              <TableRow key={index}>
                <TableCell className="pl-6">
                  <div className="flex items-center gap-4">
                    <Skeleton className="h-20 w-36" />
                    <div className="flex flex-col gap-2">
                      <Skeleton className="h-4 w-[100px]" />
                      <Skeleton className="h-3 w-[150px]" />
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-20" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-16" />
                </TableCell>

                <TableCell>
                  <Skeleton className="h-4 w-12 ml-auto" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
};

const ProjectsSectionSuspense = () => {
  const utils = trpc.useUtils();
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [projects] = trpc.projectsAdmin.getMany.useSuspenseQuery({
    limit: DEFAULT_LIMIT,
    page,
  });

  const allProjects = projects.items || [];
  const pageCount = projects.pageCount || 1;

  const toggleSelectAll = () => {
    if (selectedItems.length === allProjects.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(allProjects.map((project) => project.id));
    }
  };

  const toggleSelectItem = (id: string) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter((itemId) => itemId !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  const bulkDelete = trpc.projectsAdmin.bulkDeleteProject.useMutation({
    onSuccess: (data) => {
      toast.success(`Berhasil hapus ${data.deletedCount} project`);
      utils.projectsAdmin.getMany.invalidate();
      setSelectedItems([]);
    },
    onError: (error) => {
      toast.error(`${error.message || 'Gagal hapus project'}`);
    },
  });

  const handleDelete = () => {
    if (selectedItems.length === 0) {
      toast.error('Tidak ada item yang di pilih');
      return;
    }

    setIsConfirmOpen(true);
  };

  const confirmDelete = () => {
    bulkDelete.mutate({ ids: selectedItems });
    setIsConfirmOpen(false);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    setSelectedItems([]); // Clear selections when changing page
  };

  // Generate pagination items
  const getPaginationItems = () => {
    const items = [];

    // Always show first page
    items.push(
      <PaginationItem key="first">
        <PaginationLink isActive={page === 1} onClick={() => handlePageChange(1)}>
          1
        </PaginationLink>
      </PaginationItem>
    );

    // Show ellipsis if needed
    if (page > 3) {
      items.push(
        <PaginationItem key="ellipsis-1">
          <PaginationEllipsis />
        </PaginationItem>
      );
    }

    // Show current page and neighbors
    for (let i = Math.max(2, page - 1); i <= Math.min(pageCount - 1, page + 1); i++) {
      if (i === 1 || i === pageCount) continue; // Skip first and last as they're always shown
      items.push(
        <PaginationItem key={i}>
          <PaginationLink isActive={page === i} onClick={() => handlePageChange(i)}>
            {i}
          </PaginationLink>
        </PaginationItem>
      );
    }

    // Show ellipsis if needed
    if (page < pageCount - 2) {
      items.push(
        <PaginationItem key="ellipsis-2">
          <PaginationEllipsis />
        </PaginationItem>
      );
    }

    // Always show last page if there's more than one page
    if (pageCount > 1) {
      items.push(
        <PaginationItem key="last">
          <PaginationLink isActive={page === pageCount} onClick={() => handlePageChange(pageCount)}>
            {pageCount}
          </PaginationLink>
        </PaginationItem>
      );
    }

    return items;
  };

  return (
    <Card>
      <AlertBulkDelete open={isConfirmOpen} onOpenChange={setIsConfirmOpen} selectedItems={selectedItems.length} confirmDelete={confirmDelete} />
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox checked={allProjects.length > 0 && selectedItems.length === allProjects.length} onCheckedChange={toggleSelectAll} aria-label="Select all items" />
                </TableHead>
                <TableHead className="w-[510px]">Thumbnail</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Visibilitas</TableHead>

                <TableHead>Dibuat</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allProjects.map((project) => (
                <TableRow key={project.id}>
                  <TableCell>
                    <Checkbox checked={selectedItems.includes(project.id)} onCheckedChange={() => toggleSelectItem(project.id)} aria-label={`Select ${project.title}`} />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-4">
                      <div className="relative aspect-video w-36 shrink-0">
                        <Image src={project.thumbnailUrl || IMAGE_FALLBACK} alt={project.title} fill className="size-full object-contain" />
                      </div>
                      <div className="flex flex-col overflow-hidden gap-y-1">
                        <span className="text-sm line-clamp-1">{project.title}</span>
                        <span className="text-xs  text-muted-foreground line-clamp-1 truncate overflow-hidden block w-full max-w-[100px]">{project.description || 'Tidak ada deskripsi'}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{project.category}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      {project.visibility === 'private' ? <LockIcon className="size-4 mr-2" /> : <Globe2Icon className="size-4 mr-2" />}
                      <span className="capitalize">{project.visibility}</span>
                    </div>
                  </TableCell>
                  <TableCell>{format(new Date(project.createdAt), 'd MMM yyyy')}</TableCell>
                  <TableCell>
                    <DropdownMenu modal={false}>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontalIcon className="size-4" />
                          <span className="sr-only">Open Menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Aksi</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                          <Link prefetch href={`/projects/${project.id}`}>
                            <EyeIcon className="size-4 mr-2" />
                            Lihat
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link prefetch href={`/dashboard/project/${project.id}`}>
                            <PencilIcon className="size-4 mr-2" />
                            Update
                          </Link>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
              {allProjects.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-6 text-muted-foreground">
                    Tidak ada project ditemukan
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={6} className="p-2">
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-muted-foreground">
                      {selectedItems.length} dari {allProjects.length} item dipilih
                    </div>
                    <Pagination>
                      <PaginationContent>
                        <PaginationItem>
                          <PaginationPrevious onClick={() => page > 1 && handlePageChange(page - 1)} className={page <= 1 ? 'pointer-events-none opacity-50' : ''} />
                        </PaginationItem>
                        <div className="flex items-center gap-1">{getPaginationItems()}</div>
                        <PaginationItem>
                          <PaginationNext onClick={() => page < pageCount && handlePageChange(page + 1)} className={page >= pageCount ? 'pointer-events-none opacity-50' : ''} />
                        </PaginationItem>
                      </PaginationContent>
                    </Pagination>
                    <Button variant="destructive" size="sm" onClick={handleDelete} disabled={selectedItems.length === 0 || bulkDelete.isPending}>
                      {bulkDelete.isPending ? (
                        <span className="flex items-center gap-2">
                          <Loader2Icon className="size-4 animate-spin" />
                          Deleting...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <Trash2Icon className="h-4 w-4" />
                          Hapus yang Dipilih
                        </span>
                      )}
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};
