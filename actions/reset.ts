'use server';

import * as z from 'zod';
import { ResetSchema } from '@/lib/schemas';
import { getUserByEmail } from '@/data/user';
import { sendResetPasswordEmail } from '@/lib/mail';
import { generatePasswordResetToken } from '@/lib/tokens';

export const reset = async (values: z.infer<typeof ResetSchema>) => {
  const validatedFields = ResetSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: 'Email salah' };
  }

  const { email } = validatedFields.data;

  const existingUser = await getUserByEmail(email);

  if (!existingUser) {
    return { error: 'Email tidak terdaftar' };
  }

  const passwordResetToken = await generatePasswordResetToken(email);
  await sendResetPasswordEmail(passwordResetToken.email, passwordResetToken.token);

  return { success: 'Reset password terkirim, harap cek email anda' };
};
