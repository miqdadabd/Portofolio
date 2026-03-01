import { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import { currentUser } from '@/hooks/auth-server';
import Image from 'next/image';
import { GalleryVerticalEndIcon } from 'lucide-react';
import Link from 'next/link';

const AuthLayout = async ({ children }: { children: ReactNode }) => {
  const user = await currentUser();

  if (user && user.role === 'admin') {
    redirect('/dashboard');
  }

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <Link prefetch href="/" className="flex items-center gap-2 font-medium">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <GalleryVerticalEndIcon className="size-4" />
            </div>
            Candra Inc.
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full ">{children}</div>
        </div>
      </div>
      <div className="relative hidden bg-muted lg:block">
        <Image src="/images/auth-illustration.png" alt="Image" fill className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale" />
      </div>
    </div>
  );
};

export default AuthLayout;
