import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getInitials = (name: string): string =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

export const DEFAULT_LIMIT = 10;
export const IMAGE_FALLBACK = '/images/fallback.svg';
export const AVATAR_FALLBACK = '/images/avatar-fallback.svg';

export const categories = [
  {
    id: 1,
    name: 'BACK END',
  },
  {
    id: 2,
    name: 'FRONT END',
  },
  {
    id: 3,
    name: 'FULL STACK',
  },
  {
    id: 4,
    name: 'CERTIFICATE',
  },
];
