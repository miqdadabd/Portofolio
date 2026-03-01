'use client';

import { useCallback, useState } from 'react';
import { newVerification } from '@/actions/new-verification';
import { useSearchParams } from 'next/navigation';
import { FormError } from '@/components/form-error';
import { FormSuccess } from '@/components/form-success';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { LoaderIcon, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const NewVerificationForm = () => {
  const [error, setError] = useState<string | undefined>();
  const [success, setSuccess] = useState<string | undefined>();
  const [loading, setLoading] = useState<boolean>(false);
  const searchParams = useSearchParams();

  const token = searchParams.get('token');

  const onSubmit = useCallback(() => {
    if (success || error) return;

    if (!token) {
      setError('Token tidak ada');
      return;
    }

    setLoading(true);
    newVerification(token)
      .then((data) => {
        if (data.success) {
          setSuccess(data.success);
          setError(undefined);
        } else if (data.error) {
          setError(data.error);
          setSuccess(undefined);
        }
      })
      .catch(() => {
        setError('Terjadi kesalahan!');
        setSuccess(undefined);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [token, success, error]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full">
        <LoaderIcon className="size-6 animate-spin" />
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center gap-4">
        <XCircle className="h-10 w-10 text-red-600" />
        <h3 className="font-bold text-2xl">Verifikasi Gagal</h3>
        <p className="text-muted-foreground text-center text-lg">Token tidak valid atau sudah kedaluwarsa. Silakan coba verifikasi lagi atau hubungi dukungan.</p>
        <FormError message={error} />
        <Button variant="destructive" className="mt-4 px-6 py-3 text-lg" onClick={onSubmit}>
          Coba Lagi
        </Button>{' '}
        {/* Tombol Coba Lagi */}
      </div>
    );
  }

  if (success) {
    return (
      <Card className="flex h-full flex-col items-center justify-center p-6">
        <CardContent className="space-y-6 text-center">
          <div className="relative h-60 w-60 mb-6">
            <Image src="/images/hippo-email-sent.png" fill alt="konfirmasi email terkirim" />
          </div>
          <h3 className="font-bold text-3xl text-primary">Email Terverifikasi!</h3>
          <p className="text-muted-foreground text-lg">Terima kasih telah memverifikasi email Anda.</p>
          <FormSuccess message={success} />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="flex h-full flex-col items-center justify-center p-6">
      <CardContent className="space-y-6 text-center">
        <div className="relative mb-6 h-60 w-60">
          <Image src="/images/hippo-email-sent.png" fill alt="verifikasi email" />
        </div>
        <h3 className="font-semibold text-xl text-muted-foreground">Silakan verifikasi email Anda dengan menekan tombol di bawah ini.</h3>
        <Button onClick={onSubmit}>Verifikasi Email</Button>
      </CardContent>
    </Card>
  );
};
