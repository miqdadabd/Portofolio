import { RegisterForm } from '@/modules/auth/ui/sections/register-form';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Daftar',
};

const Page = () => {
  return (
    <div className="flex flex-col gap-4 w-full">
      <h1 className="font-bold text-2xl md:text-3xl">Daftar akun</h1>
      <RegisterForm />
    </div>
  );
};

export default Page;
