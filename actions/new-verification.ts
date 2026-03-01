'use server';

import { db } from '@/db';
import { getUserByEmail } from '@/data/user';
import { getVerificationTokenByToken } from '@/data/verification-token';
import { users, verificationEmailTokens } from '@/db/schema';
import { eq } from 'drizzle-orm';

export const newVerification = async (token: string) => {
  const existingToken = await getVerificationTokenByToken(token);

  if (!existingToken) {
    return { error: 'Token tidak ada' };
  }

  const hasExpired = new Date(existingToken.expires) < new Date();

  if (hasExpired) {
    return { error: 'Token kedaluarsa' };
  }

  const existingUser = await getUserByEmail(existingToken.email);

  if (!existingUser) {
    return { error: 'Email tidak ada' };
  }

  await db.update(users).set({ emailVerified: new Date(), email: existingToken.email }).where(eq(users.id, existingUser.id));

  await db.delete(verificationEmailTokens).where(eq(verificationEmailTokens.id, existingToken.id)).returning();

  return { success: 'Email terverifikasi!' };
};
