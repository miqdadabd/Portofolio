import { db } from '@/db';
import { resetPasswordTokens } from '@/db/schema';
import { eq } from 'drizzle-orm';

export const getPasswordResetTokenByToken = async (token: string) => {
  try {
    const passwordResetToken = await db.select().from(resetPasswordTokens).where(eq(resetPasswordTokens.token, token)).limit(1);

    return passwordResetToken[0];
  } catch (error) {
    console.error('Error fetching token: ', error);
    return null;
  }
};

export const getPasswordResetTokenByEmail = async (email: string) => {
  try {
    const passwordResetToken = await db.select().from(resetPasswordTokens).where(eq(resetPasswordTokens.email, email)).limit(1);

    return passwordResetToken[0];
  } catch {
    return null;
  }
};
