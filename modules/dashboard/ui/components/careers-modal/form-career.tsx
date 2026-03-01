import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/input';
import { careersInsertSchema, careersUpdateSchema } from '@/db/schema';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { trpc } from '@/trpc/client';
import { toast } from 'sonner';
import { Loader2Icon } from 'lucide-react';

interface FormCareerProps {
  careerId?: string;
  onClose: () => void;
  title?: string | null;
  company?: string | null;
  period?: string | null;
  work?: 'onsite' | 'freelance' | 'remote' | 'fulltime' | 'part time' | '3.44/4.00 GPA' | undefined;
  career?: 'study' | 'work' | 'graduate' | undefined;
}

const workType = ['onsite', 'freelance', 'remote', 'fulltime', 'part time', '3.44/4.00 GPA'];
const careerType = ['study', 'work', 'graduate'];

export const FormCareer = ({ careerId, onClose, ...props }: FormCareerProps) => {
  const utils = trpc.useUtils();
  const formSchema = careerId ? careersUpdateSchema : careersInsertSchema;

  const create = trpc.careersAdmin.create.useMutation({
    onSuccess: () => {
      utils.careersAdmin.getMany.invalidate();
      onClose();
      toast.success('Karir di tambahkan');
    },
    onError: (error) => {
      toast.error(`${error.message}`);
    },
  });

  const update = trpc.careersAdmin.update.useMutation({
    onSuccess: () => {
      utils.careersAdmin.getMany.invalidate();
      onClose();
      toast.success('Karir di update');
    },
    onError: (error) => {
      toast.error(`${error.message}`);
    },
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: props.title || '',
      company: props.company || '',
      period: props.period || '',
      workType: props.work || undefined,
      careerType: props.career || undefined,
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    if (careerId) {
      update.mutate({
        ...values,
        id: careerId,
      });
    } else {
      create.mutate(values);
    }
  };

  const isPending = create.isPending || update.isPending;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="careerType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tipe karir</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value ?? undefined} disabled={isPending}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih tipe" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {careerType.map((career) => (
                    <SelectItem key={career} value={career}>
                      {career}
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
          name="workType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tipe kerja</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value ?? undefined} disabled={isPending}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih tipe" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {workType.map((work) => (
                    <SelectItem key={work} value={work}>
                      {work}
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
              <FormLabel>Role</FormLabel>
              <FormControl>
                <Input {...field} placeholder="Tambah role" value={field.value || ''} disabled={isPending} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="company"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Perusahaan</FormLabel>
              <FormControl>
                <Input {...field} placeholder="Tambah perusahaan" value={field.value || ''} disabled={isPending} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="period"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Periode</FormLabel>
              <FormControl>
                <Input {...field} placeholder="Tambah periode" value={field.value || ''} disabled={isPending} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full rounded-full" disabled={isPending}>
          {isPending && <Loader2Icon className="size-4 mr-2 animate-spin" />}
          {careerId ? 'Update' : 'Submit'}
        </Button>
      </form>
    </Form>
  );
};
