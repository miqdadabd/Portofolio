import { v4 as uuidv4 } from 'uuid';

import { db } from '@/db';
import { getVerificationTokenByEmail } from '@/data/verification-token';
import { getPasswordResetTokenByEmail } from '@/data/password-reset-token';
import { resetPasswordTokens, verificationEmailTokens } from '@/db/schema';
import { eq } from 'drizzle-orm';

export const generatePasswordResetToken = async (email: string) => {
  const token = uuidv4();
  const expires = new Date(new Date().getTime() + 3600 * 1000);

  const existingToken = await getPasswordResetTokenByEmail(email);

  if (existingToken) {
    await db.delete(resetPasswordTokens).where(eq(resetPasswordTokens.id, existingToken.id)).returning();
  }

  const passwordResetToken = await db.insert(resetPasswordTokens).values({ email, expires, token }).returning();

  return passwordResetToken[0];
};

export const generateVerificationToken = async (email: string) => {
  const token = uuidv4();
  const expires = new Date(new Date().getTime() + 3600 * 1000);

  const existingToken = await getVerificationTokenByEmail(email);

  if (existingToken) {
    await db.delete(verificationEmailTokens).where(eq(verificationEmailTokens.id, existingToken.id)).returning();
  }

  const verificationToken = await db.insert(verificationEmailTokens).values({ email, expires, token }).returning();

  return verificationToken[0];
};
