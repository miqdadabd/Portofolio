import { userRole } from '@/db/schema';
import { type DefaultSession } from 'next-auth';

export type SafeUser = Omit<User, 'createdAt' | 'updatedAt' | 'emailVerified'> & {
  createdAt: string;
  updatedAt: string;
  emailVerified: string | null;
  role?: userRole;
};

export type ExtendedUser = DefaultSession['user'] & {
  role: userRole;
};

declare module 'next-auth' {
  interface Session {
    user: ExtendedUser;
  }
}
