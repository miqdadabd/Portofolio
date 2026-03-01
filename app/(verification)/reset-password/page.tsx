import { Card, CardContent } from '@/components/ui/card';
import { NewPasswordForm } from '@/modules/auth/ui/sections/new-password-form';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Reset Password',
};

const Page = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <Card className="w-full max-w-md p-6 shadow-md">
        <CardContent>
          <h2 className="text-center text-2xl font-bold mb-6 text-gray-700">Atur Ulang Password Anda</h2>
          <p className="text-center text-muted-foreground mb-4">Masukkan password baru untuk akun Anda di bawah ini.</p>
          <NewPasswordForm />
        </CardContent>
      </Card>
    </div>
  );
};

export default Page;
