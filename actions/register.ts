'use server';

import * as z from 'zod';
import { registerSchema } from '@/lib/schemas';
import bcrypt from 'bcryptjs';
import { getUserByEmail } from '@/data/user';
import { db } from '@/db';
import { generateVerificationToken } from '@/lib/tokens';
import { sendVerificationEmail } from '@/lib/mail';
import { users } from '@/db/schema';

export const register = async (values: z.infer<typeof registerSchema>) => {
  const validatedFields = registerSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: 'Validasi gagal. Periksa kembali email dan password Anda.' };
  }

  const { email, password, name, username } = validatedFields.data;
  const hashedPassword = await bcrypt.hash(password, 10);
  const existingUser = await getUserByEmail(email);

  if (existingUser) {
    return { error: 'Email sudah terdaftar!' };
  }

  await db.insert(users).values({ email, username, name, password: hashedPassword }).returning();

  const verificationToken = await generateVerificationToken(email);
  await sendVerificationEmail(verificationToken.email, verificationToken.token);

  return { success: 'Email verifikasi terkirim' };
};
