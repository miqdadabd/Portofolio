'use server';

import * as z from 'zod';
import { loginSchema } from '@/lib/schemas';
import { signIn } from '@/lib/auth';
import { AuthError } from 'next-auth';
import { getUserByEmail } from '@/data/user';
import { generateVerificationToken } from '@/lib/tokens';
import { sendVerificationEmail } from '@/lib/mail';

export const login = async (values: z.infer<typeof loginSchema>) => {
  const validatedFields = loginSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: 'Validasi gagal.' };
  }

  const { email, password } = validatedFields.data;

  const user = await getUserByEmail(email);

  if (!user || !user.email || !user.password) {
    return { error: 'Email atau password salah!' };
  }

  if (!user.emailVerified) {
    const verificationToken = await generateVerificationToken(user.email);

    await sendVerificationEmail(verificationToken.email, verificationToken.token);

    return { success: 'Verifikasi email terkirim' };
  }

  try {
    let redirectTo = '/';
    if (user.role === 'admin') {
      redirectTo = '/dashboard';
    } else {
      redirectTo = '/project';
    }

    await signIn('credentials', {
      email,
      password,
      redirectTo,
    });
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return { error: 'Validasi gagal. Periksa kembali email dan password Anda.' };
        default:
          return { error: 'Ada sesuatu yang salah!' };
      }
    }
    throw error;
  }

  return { success: 'Login Berhasil!' };
};
