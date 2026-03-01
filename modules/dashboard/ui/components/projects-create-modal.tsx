'use client';

import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { trpc } from '@/trpc/client';
import { Loader2Icon, PlusIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { ResponsiveModal } from '@/components/responsive-modal';
import { useState } from 'react';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/input';

const titleSchema = z.object({
  title: z.string().min(1, {
    message: 'Judul harus diisi',
  }),
});

export const ProjectCreateModal = () => {
  const router = useRouter();
  const utils = trpc.useUtils();
  const [open, setOpen] = useState(false);

  const form = useForm<z.infer<typeof titleSchema>>({
    resolver: zodResolver(titleSchema),
    defaultValues: {
      title: '',
    },
  });

  const create = trpc.projectsAdmin.createTitle.useMutation({
    onSuccess: (data) => {
      toast.success('Project dibuat');
      utils.projectsAdmin.getMany.invalidate();

      router.push(`/dashboard/project/${data.id}`);
    },
  });

  const onSubmit = (values: z.infer<typeof titleSchema>) => {
    create.mutate({ title: values.title });
  };

  return (
    <>
      <ResponsiveModal title="Tambah Judul" open={open} onOpenChange={setOpen}>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="w-full space-y-4">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Judul</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Tambah judul untuk project Anda" disabled={create.isPending} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full " disabled={create.isPending}>
                Submit
              </Button>
            </div>
          </form>
        </Form>
      </ResponsiveModal>
      <Button type="button" variant="outline" onClick={() => setOpen(true)} disabled={create.isPending} className="w-fit hover:bg-blue-200">
        {create.isPending ? <Loader2Icon className="animate-spin" /> : <PlusIcon />}
        Buat
      </Button>
    </>
  );
};
