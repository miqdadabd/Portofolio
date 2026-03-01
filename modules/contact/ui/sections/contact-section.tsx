import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { emailSchema } from '@/lib/schemas';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { InputGradient } from '../components/input-gradient';
import { TextareaGradient } from '../components/textarea-gradient';
import { Suspense, useState } from 'react';
import { Button } from '@/components/ui/button';
import { LoaderIcon, SendIcon } from 'lucide-react';
import { sendEmail } from '@/actions/send-email';
import { toast } from 'sonner';
import { Skeleton } from '@/components/ui/skeleton';
import { ErrorBoundary } from 'react-error-boundary';

export const ContactSection = () => {
  return (
    <Suspense fallback={<ContactSectionSkeleton />}>
      <ErrorBoundary fallback={<p>Error</p>}>
        <ContactSectionSuspense />
      </ErrorBoundary>
    </Suspense>
  );
};

const ContactSectionSkeleton = () => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-24 w-full" />
      <Skeleton className="h-10 w-32" />
    </div>
  );
};

const ContactSectionSuspense = () => {
  const [loading, setLoading] = useState(false);
  const form = useForm<z.infer<typeof emailSchema>>({
    resolver: zodResolver(emailSchema),
    defaultValues: {
      name: '',
      message: '',
      senderEmail: '',
      subject: '',
    },
  });

  const onSubmit = async (values: z.infer<typeof emailSchema>) => {
    try {
      setLoading(true);
      const result = await sendEmail(values);

      if (result.success) {
        toast.success('Email sent successfully');
      } else {
        toast.error('Email failed to send');
      }
    } catch (error) {
      toast.error('An error occurred in the system. Try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="flex flex-col gap-1">
                <FormLabel className="text-base font-normal text-white ">Name</FormLabel>
                <FormControl>
                  <InputGradient required placeholder="Your name" {...field} disabled={loading} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="senderEmail"
            render={({ field }) => (
              <FormItem className="flex flex-col gap-1">
                <FormLabel className="text-base font-normal text-white ">Email</FormLabel>
                <FormControl>
                  <InputGradient required type="email" placeholder="your@email.com" {...field} disabled={loading} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="subject"
          render={({ field }) => (
            <FormItem className="flex flex-col gap-1">
              <FormLabel className="text-base font-normal text-white ">Subject</FormLabel>
              <FormControl>
                <InputGradient required placeholder="What's this about?" {...field} disabled={loading} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-white">Message</FormLabel>
              <FormControl>
                <TextareaGradient placeholder="Your message..." disabled={loading} {...field} />
              </FormControl>
            </FormItem>
          )}
        />

        <Button type="submit" disabled={loading} variant="black">
          {loading ? (
            <>
              <LoaderIcon className="size-4 animate-spin" />
              Loading...
            </>
          ) : (
            <>
              <SendIcon className="w-4 h-4 mr-2" />
              Send Message
            </>
          )}
        </Button>
      </form>
    </Form>
  );
};
