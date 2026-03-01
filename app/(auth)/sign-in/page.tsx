import { LoginForm } from '@/modules/auth/ui/sections/login-form';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Masuk',
};

const Page = () => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-2xl font-bold">Masuk</h1>
        <p className="text-balance text-sm text-muted-foreground">Masukkan email Anda di bawah ini</p>
      </div>
      <LoginForm />
    </div>
  );
};

export default Page;
