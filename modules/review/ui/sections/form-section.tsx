'use client';

import { z } from 'zod';
import { toast } from 'sonner';
import { useState } from 'react';
import { trpc } from '@/trpc/client';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { AVATAR_FALLBACK } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { reviewInsertSchema } from '@/db/schema';
import { InputReview } from '../components/input';
import { useUploadThing } from '@/lib/uploadthing';
import { zodResolver } from '@hookform/resolvers/zod';
import { UserAvatar } from '@/components/user-avatar';
import { Loader2Icon, UploadIcon } from 'lucide-react';
import { StarRating } from '../components/star-rating';
import { TextareaReview } from '../components/textarea';
import { TooltipRequired } from '@/components/tooltip-required';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';

export const FormSection = () => {
  const utils = trpc.useUtils();
  const [isUploading, setIsUploading] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const { startUpload } = useUploadThing('reviewUploader');

  const form = useForm<z.infer<typeof reviewInsertSchema>>({
    resolver: zodResolver(reviewInsertSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      rating: 0,
      comment: '',
      imageUrl: '',
      imageKey: '',
    },
  });

  const create = trpc.review.create.useMutation({
    onSuccess: () => {
      toast.success('Review submitted');
      utils.review.getMany.invalidate();
      form.reset();
      setPreviewImage(null);
    },
    onError: (error) => {
      toast.error(`${error || 'Review error'}`);
    },
  });

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Create a preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    // Upload the file
    setIsUploading(true);
    try {
      const uploadResult = await startUpload([file]);

      if (uploadResult && uploadResult[0]) {
        const { ufsUrl, key } = uploadResult[0];
        form.setValue('imageUrl', ufsUrl);
        form.setValue('imageKey', key);
        toast.success('Image uploaded');
      }
    } catch (error) {
      toast.error('Upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  const onSubmit = (values: z.infer<typeof reviewInsertSchema>) => {
    create.mutate(values);
  };

  return (
    <motion.div
      className="bg-[#000319] text-white border border-neutral-600  flex flex-col gap-6 rounded-xl py-6 shadow-sm"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
    >
      <div className="pt-6 px-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="rating"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    <TooltipRequired trigger="*" message="The field is required" />
                    Rating
                  </FormLabel>
                  <FormControl>
                    <StarRating value={field.value} onChange={field.onChange} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <TooltipRequired trigger="*" message="The field is required" />
                      First Name
                    </FormLabel>
                    <FormControl>
                      <InputReview placeholder="Your first name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <TooltipRequired trigger="*" message="The field is required" />
                      Last Name
                    </FormLabel>
                    <FormControl>
                      <InputReview placeholder="Your last name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <InputReview type="email" placeholder="your@email.com" {...field} value={field.value || ''} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="comment"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Comment</FormLabel>
                  <FormControl>
                    <TextareaReview placeholder="Share your experience..." className="resize-none min-h-[120px]" {...field} value={field.value || ''} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="space-y-2">
              <FormLabel>Upload Avatar (Optional)</FormLabel>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <Button type="button" variant="outline" onClick={() => document.getElementById('image-upload')?.click()} disabled={isUploading} className="w-full md:w-auto">
                    {isUploading ? (
                      <>
                        <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <UploadIcon className="mr-2 h-4 w-4" />
                        Upload Image
                      </>
                    )}
                  </Button>
                  <InputReview id="image-upload" type="file" accept="image/*" className="hidden" onChange={handleFileChange} disabled={isUploading} />
                </div>

                {previewImage && <UserAvatar imageUrl={previewImage || AVATAR_FALLBACK} name="Preview" size="xl" />}
              </div>
            </div>

            <Button type="submit" className="w-full rounded-full bg-[#CBACF9] text-neutral-800 hover:bg-[#CBACF9]/80 cursor-pointer" disabled={create.isPending || isUploading}>
              {create.isPending ? (
                <>
                  <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                'Submit Review'
              )}
            </Button>
          </form>
        </Form>
      </div>
    </motion.div>
  );
};
