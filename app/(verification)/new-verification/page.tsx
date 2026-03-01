import { NewVerificationForm } from '@/modules/auth/ui/sections/new-verification-form';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Verifikasi Email',
};

const Page = () => {
  return (
    <div className="container relative flex py-20 flex-col items-center justify-center lg:px-0">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        <NewVerificationForm />
      </div>
    </div>
  );
};

export default Page;
