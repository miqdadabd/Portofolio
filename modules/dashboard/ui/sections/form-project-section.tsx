'use client';

import * as z from 'zod';
import { toast } from 'sonner';
import Image from 'next/image';
import { trpc } from '@/trpc/client';
import { useForm } from 'react-hook-form';
import { Suspense, useState } from 'react';
import { useRouter } from 'next/navigation';
import { categories, IMAGE_FALLBACK } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Skeleton } from '@/components/ui/skeleton';
import { ErrorBoundary } from 'react-error-boundary';
import { zodResolver } from '@hookform/resolvers/zod';
import { AddImageUploadModal } from '../components/add-image-upload-modal';
import { ChangeImageUploadModal } from '../components/change-image-upload-modal';
import { CopyCheckIcon, CopyIcon, Globe2Icon, ImagePlusIcon, Loader2Icon, LockIcon, MoreVerticalIcon, PlusIcon, Trash2Icon } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { ChangeThumbnailUploadModal } from '../components/change-thumbnail-upload-modal';
import Link from 'next/link';
import config from '@/lib/config';
import { projectUpdateSchema } from '@/db/schema';

interface FormProjectSectionProps {
  projectId: string;
}

export const FormProjectSection = ({ projectId }: FormProjectSectionProps) => {
  return (
    <Suspense fallback={<FormProjectSectionSkelton />}>
      <ErrorBoundary fallback={<p>Error</p>}>
        <FormProjectSectionSuspense projectId={projectId} />
      </ErrorBoundary>
    </Suspense>
  );
};

const FormProjectSectionSkelton = () => {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="space-y-2">
          <Skeleton className="h-7 w-32" />
          <Skeleton className="h-4 w-40" />
        </div>
        <Skeleton className="h-9 w-24" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="space-y-8 lg:col-span-3">
          <div className="space-y-2">
            <Skeleton className="h-5 w-16" />
            <Skeleton className="h-10 w-full" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-[220px] w-full" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-[84px] w-[153px]" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-10 w-full" />
          </div>
        </div>
        <div className="flex flex-col gap-y-8 lg:col-span-2">
          <div className="flex flex-col gap-4 bg-[#F9F9F9] rounded-xl overflow-hidden">
            <Skeleton className="aspect-video" />
            <div className="px-4 py-4 space-y-6">
              <div className="space-y-2">
                <Skeleton className="h-5 w-20" />
                <Skeleton className="h-10 w-full" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-5 w-32" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-5 w-32" />
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-10 w-full" />
          </div>
        </div>
      </div>
    </div>
  );
};

const FormProjectSectionSuspense = ({ projectId }: FormProjectSectionProps) => {
  const router = useRouter();
  const utils = trpc.useUtils();
  const [project] = trpc.projectsAdmin.getOne.useSuspenseQuery({ projectId });
  const [changeImageModalOpen, setChangeImageModalOpen] = useState(false);
  const [addImageModalOpen, setAddImageModalOpen] = useState(false);
  const [changeThumbnailModalOpen, setChangeThumbnailModalOpen] = useState(false);
  const [selectedImageId, setSelectedImageId] = useState<string | null>(null);

  const update = trpc.projectsAdmin.updateProject.useMutation({
    onSuccess: () => {
      utils.projectsAdmin.getMany.invalidate();
      utils.projectsAdmin.getOne.invalidate({ projectId });
      toast.success('Project di perbarui');
    },
    onError: () => {
      toast.error('Ada sesuatu yang salah!');
    },
  });

  const remove = trpc.projectsAdmin.removeProject.useMutation({
    onSuccess: () => {
      utils.projectsAdmin.getMany.invalidate();
      toast.success('Project dihapus');
      router.push('/dashboard/project');
    },
    onError: () => {
      toast.error('Terjadi kesalahan');
    },
  });

  const removeImage = trpc.projectsAdmin.removeImage.useMutation({
    onSuccess: () => {
      utils.projectsAdmin.getMany.invalidate();
      utils.projectsAdmin.getOne.invalidate({ projectId });
      toast.success('Gambar di hapus');
    },
    onError: () => {
      toast.error('Gambar gagal di hapus');
    },
  });

  const form = useForm<z.infer<typeof projectUpdateSchema>>({
    resolver: zodResolver(projectUpdateSchema),
    defaultValues: project,
  });

  const onSubmit = (values: z.infer<typeof projectUpdateSchema>) => {
    update.mutate(values);
  };

  const fullUrl = `${config.env.nextPublicUrl}/projects/${project.id}`;
  const [isCopied, setIsCopied] = useState(false);

  const onCopy = async () => {
    await navigator.clipboard.writeText(fullUrl);
    setIsCopied(true);

    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  };

  return (
    <>
      <AddImageUploadModal open={addImageModalOpen} onOpenChange={setAddImageModalOpen} projectId={projectId} />
      <ChangeImageUploadModal open={changeImageModalOpen} onOpenChange={setChangeImageModalOpen} projectId={projectId} imageId={selectedImageId || ''} />
      <ChangeThumbnailUploadModal open={changeThumbnailModalOpen} onOpenChange={setChangeThumbnailModalOpen} projectId={projectId} />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold">Detail project</h1>
              <p className="text-xs text-muted-foreground">Kelola project anda</p>
            </div>
            <div className="flex items-center gap-x-2">
              <Button disabled={update.isPending} type="submit">
                {update.isPending ? <Loader2Icon className="animate-spin" /> : 'Simpan'}
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button type="button" variant="ghost" size="icon">
                    <MoreVerticalIcon />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => remove.mutate({ projectId })}>
                    <Trash2Icon className="size-4 mr-2" />
                    Hapus
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 ">
            <div className="space-y-8 lg:col-span-3 ">
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Kategori</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value ?? undefined}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih kategori" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.name}>
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <div className="flex items-center gap-x-2 ">Judul</div>
                    </FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Tambah judul untuk project Anda" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <div className="flex items-center gap-x-2 ">Deskripsi</div>
                    </FormLabel>
                    <FormControl>
                      <Textarea {...field} value={field.value ?? ''} rows={10} className="resize-none pr-10" placeholder="Tambah deskripsi untuk video Anda" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div>
                <FormLabel>Gambar</FormLabel>
                <div className="flex gap-2 flex-wrap">
                  {project.imageProjects.length > 0 ? (
                    project.imageProjects.map((image) => (
                      <div key={image.id} className="p-0.5 border border-dashed border-neutral-400 relative h-[84px] w-[153px] group">
                        <Image src={image.imageUrl || IMAGE_FALLBACK} fill alt="" className="object-cover" />

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button type="button" variant="ghost" size="icon" className="bg-black/50 hover:bg-black/50 absolute top-1 right-1 rounded-full opacity-100 md:opacity-0 group-hover:opacity-100 duration-300 size-7">
                              <MoreVerticalIcon className="text-white" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="start" side="right">
                            <DropdownMenuItem onClick={() => setAddImageModalOpen(true)}>
                              <PlusIcon className="size-4 mr-1" />
                              Tambah
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => {
                                setSelectedImageId(image.id);
                                setChangeImageModalOpen(true);
                              }}
                            >
                              <ImagePlusIcon className="size-4 mr-1" />
                              Ganti
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => removeImage.mutate({ imageId: image.id })}>
                              <Trash2Icon className="size-4 mr-1" />
                              Hapus
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    ))
                  ) : (
                    <div className="p-0.5 border border-dashed border-neutral-400 relative h-[84px] w-[153px] group">
                      <Image src={IMAGE_FALLBACK} fill alt="" className="object-cover" />
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button type="button" variant="ghost" size="icon" className="bg-black/50 hover:bg-black/50 absolute top-1 right-1 rounded-full opacity-100 md:opacity-0 group-hover:opacity-100 duration-300 size-7">
                            <MoreVerticalIcon className="text-white" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" side="right">
                          <DropdownMenuItem onClick={() => setAddImageModalOpen(true)}>
                            <PlusIcon className="size-4 mr-1" />
                            Tambah
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  )}
                </div>
              </div>

              <FormField
                control={form.control}
                name="repositoryUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <div className="flex items-center gap-x-2 ">Repository Url</div>
                    </FormLabel>
                    <FormControl>
                      <Input {...field} value={field.value ?? undefined} type="url" placeholder="Tambah repository url" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="webUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <div className="flex items-center gap-x-2 ">Web Url</div>
                    </FormLabel>
                    <FormControl>
                      <Input {...field} value={field.value ?? undefined} type="url" placeholder="Tambah web url" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="flex flex-col gap-y-8 lg:col-span-2">
              <div className="flex flex-col gap-4 bg-[#F9F9F9] rounded-xl overflow-hidden h-fit">
                <FormField
                  control={form.control}
                  name="thumbnailUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <div className="aspect-video overflow-hidden relative group">
                          <Image src={project.thumbnailUrl || IMAGE_FALLBACK} alt="" fill className="w-full h-full object-contain" />
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button type="button" variant="ghost" size="icon" className="bg-black/50 hover:bg-black/50 absolute top-1 right-1 rounded-full opacity-100 md:opacity-0 group-hover:opacity-100 duration-300 size-7">
                                <MoreVerticalIcon className="text-white" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start" side="right">
                              <DropdownMenuItem onClick={() => setChangeThumbnailModalOpen(true)}>
                                <ImagePlusIcon className="size-4 mr-1" />
                                Ganti
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="p-4 flex flex-col gap-y-6">
                  <div className="flex justify-between items-center gap-x-2">
                    <div className="flex flex-col gap-y-1">
                      <p className="text-xs text-muted-foreground">Link project</p>
                      <div className="flex items-center gap-x-2">
                        <Link prefetch href={`/projects/${project.id}`}>
                          <p className="line-clamp-1 text-sm text-blue-500">{fullUrl}</p>
                        </Link>
                        <Button type="button" variant="ghost" size="icon" className="shrink-0" onClick={onCopy} disabled={isCopied}>
                          {isCopied ? <CopyCheckIcon /> : <CopyIcon />}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <FormField
                control={form.control}
                name="visibility"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Visibilitas</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value ?? undefined}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih visibilitas" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="public">
                          <div className="flex items-center">
                            <Globe2Icon className="size-4 mr-2" />
                            Public
                          </div>
                        </SelectItem>
                        <SelectItem value="private">
                          <div className="flex items-center">
                            <LockIcon className="size-4 mr-2" />
                            Private
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
        </form>
      </Form>
    </>
  );
};
