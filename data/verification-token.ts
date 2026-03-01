import { db } from '@/db';
import { verificationEmailTokens } from '@/db/schema';
import { eq } from 'drizzle-orm';

export const getVerificationTokenByToken = async (token: string) => {
  try {
    const verificationToken = await db.select().from(verificationEmailTokens).where(eq(verificationEmailTokens.token, token)).limit(1);

    return verificationToken[0];
  } catch {
    return null;
  }
};

export const getVerificationTokenByEmail = async (email: string) => {
  try {
    const verificationToken = await db.select().from(verificationEmailTokens).where(eq(verificationEmailTokens.email, email)).limit(1);

    return verificationToken[0];
  } catch {
    return null;
  }
};
