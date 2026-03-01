'use client';

import { FcGoogle } from 'react-icons/fc';
import { Button } from '@/components/ui/button';
import { signIn } from 'next-auth/react';
import { usePathname, useSearchParams } from 'next/navigation';

export const GoogleButton = () => {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl');
  const pathname = usePathname();

  const isSignIn = pathname === '/sign-in';

  const onClick = (provider: 'google' | 'github') => {
    signIn(provider, {
      callbackUrl: callbackUrl || '/',
    });
  };

  return (
    <>
      <Button className="w-full border-2 font-black" type="button" onClick={() => onClick('google')} variant="outline">
        <FcGoogle className="mr-2 w-5 h-5" />
        {isSignIn ? 'Masuk' : 'Daftar'} dengan Google
      </Button>
      <p className="text-center relative text-muted-foreground py-4">
        <span className="relative z-10 bg-background px-4">{isSignIn ? 'Masuk' : 'Daftar'} dengan email Anda</span>
        <span className="absolute left-0 right-0 top-1/2 h-[1px] bg-slate-300 z-0"></span>
        <span className="absolute left-0 right-0 bottom-1/2 h-[1px] bg-slate-300 z-0"></span>
      </p>
    </>
  );
};
