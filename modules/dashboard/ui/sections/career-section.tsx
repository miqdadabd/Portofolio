'use client';

import { AlertBulkDelete } from '@/components/alert-bulk-delete';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Skeleton } from '@/components/ui/skeleton';
import { DEFAULT_LIMIT } from '@/lib/utils';
import { trpc } from '@/trpc/client';
import { Loader2Icon, Trash2Icon } from 'lucide-react';
import { Suspense, useState } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { toast } from 'sonner';
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
import { CareersModal } from '../components/careers-modal';

export const CareersSection = () => {
  return (
    <Suspense fallback={<CareersSectionSkeleton />}>
      <ErrorBoundary fallback={<p>Error</p>}>
        <CareersSectionSuspense />
      </ErrorBoundary>
    </Suspense>
  );
};

const CareersSectionSkeleton = () => {
  return (
    <>
      <div className="border-y">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Role</TableHead>
              <TableHead>Perusahaan</TableHead>
              <TableHead>Periode</TableHead>
              <TableHead>Tipe Kerja</TableHead>
              <TableHead>Tipe Karir</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array.from({ length: 5 }).map((_, index) => (
              <TableRow key={index}>
                <TableCell>
                  <Skeleton className="h-4 w-20" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-20" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-16" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-16" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-16" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
};

const CareersSectionSuspense = () => {
  const utils = trpc.useUtils();
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [careers] = trpc.careersAdmin.getMany.useSuspenseQuery({
    limit: DEFAULT_LIMIT,
  });

  const allCareers = careers.items || [];
  const pageCount = 1;

  const toggleSelectAll = () => {
    if (selectedItems.length === allCareers.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(allCareers.map((career) => career.id));
    }
  };

  const toggleSelectItem = (id: string) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter((itemId) => itemId !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  const bulkDelete = trpc.careersAdmin.bulkDelete.useMutation({
    onSuccess: (data) => {
      toast.success(`Berhasil hapus ${data.deletedCount} karir`);
      utils.careersAdmin.getMany.invalidate();
      setSelectedItems([]);
    },
    onError: (error) => {
      toast.error(`${error.message || 'Gagal hapus karir'}`);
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
                  <Checkbox checked={allCareers.length > 0 && selectedItems.length === allCareers.length} onCheckedChange={toggleSelectAll} aria-label="Select all items" />
                </TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Perusahaan</TableHead>
                <TableHead>Periode</TableHead>
                <TableHead>Tipe Kerja</TableHead>
                <TableHead>Tipe Karir</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allCareers.map((career) => (
                <TableRow key={career.id}>
                  <TableCell>
                    <Checkbox checked={selectedItems.includes(career.id)} onCheckedChange={() => toggleSelectItem(career.id)} aria-label={`Select ${career.title}`} />
                  </TableCell>
                  <TableCell>
                    <div className="  overflow-hidden gap-y-1">
                      <span className="text-sm line-clamp-1">{career.title || 'no name'}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="  overflow-hidden gap-y-1">
                      <span className="text-sm line-clamp-1">{career.company}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="  overflow-hidden gap-y-1">
                      <span className="text-sm line-clamp-1">{career.period}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="  overflow-hidden gap-y-1">
                      <span className="text-sm line-clamp-1">{career.careerType}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="  overflow-hidden gap-y-1">
                      <span className="text-sm line-clamp-1">{career.workType}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <CareersModal careerId={career.id} career={career.careerType} company={career.company} title={career.title} period={career.period} work={career.workType} />
                  </TableCell>
                </TableRow>
              ))}
              {allCareers.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-6 text-muted-foreground">
                    Tidak ada karir ditemukan
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={6} className="p-2">
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-muted-foreground">
                      {selectedItems.length} dari {allCareers.length} item dipilih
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
