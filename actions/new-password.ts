'use server';

import * as z from 'zod';
import bcrypt from 'bcryptjs';
import { db } from '@/db';
import { getPasswordResetTokenByToken } from '@/data/password-reset-token';
import { getUserByEmail } from '@/data/user';
import { NewPasswordSchema } from '@/lib/schemas';
import { resetPasswordTokens, users } from '@/db/schema';
import { eq } from 'drizzle-orm';

export const newPassword = async (values: z.infer<typeof NewPasswordSchema>, token?: string | null) => {
  if (!token) {
    return { error: 'Token tidak ada!' };
  }

  const validatedFields = NewPasswordSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: 'Invalid fields' };
  }

  const { password } = validatedFields.data;

  const existingToken = await getPasswordResetTokenByToken(token);

  if (!existingToken) {
    return { error: 'Token tidak ditemukan' };
  }

  const hasExpired = new Date(existingToken.expires) < new Date();

  if (hasExpired) {
    return { error: 'Token kedaluarsa' };
  }

  const existingUser = await getUserByEmail(existingToken.email);

  if (!existingUser) {
    return { error: 'Email tidak ditemukan ' };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await db.update(users).set({ password: hashedPassword }).where(eq(users.id, existingUser.id));

  await db.delete(resetPasswordTokens).where(eq(resetPasswordTokens.id, existingToken.id)).returning();

  return { success: 'Password telah di perbarui!' };
};
