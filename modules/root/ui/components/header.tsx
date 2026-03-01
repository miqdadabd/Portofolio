'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';

const navItems = [
  {
    name: 'Home',
    link: '/',
  },
  {
    name: 'Projects',
    link: '/projects',
  },
  {
    name: 'Testimonials',
    link: '/testimonials',
  },
  {
    name: 'Blog',
    link: '/blog',
  },
  {
    name: 'Contact',
    link: '/contact',
  },
];

interface HeaderProps {
  className?: string;
}

export const Header = ({ className }: HeaderProps) => {
  const pathname = usePathname();

  const activeItem = navItems.find((item) => (item.link === '/' ? pathname === '/' : pathname.startsWith(item.link)))?.link;
  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 1.2,
          type: 'spring',
          bounce: 0.5,
        }}
        className={cn(
          'flex max-w-fit fixed top-2 inset-x-0 mx-auto border border-white/[0.2] rounded-full bg-black shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] z-[5000] pr-2 pl-2 py-2  items-center justify-center space-x-0.5 md:space-x-4',
          className
        )}
      >
        {navItems.map((navItem, idx: number) => {
          const isActive = activeItem === navItem.link;
          return (
            <Link key={`link=${idx}`} href={navItem.link} className={cn('text-sm font-medium relative border-white/[0.2] text-white px-2 md:px-4 py-2 rounded-full', isActive && 'border font-semibold')}>
              <span>{navItem.name}</span>
              {isActive && (
                <motion.span
                  layoutId="active-link"
                  className="absolute inset-x-0 w-1/2 mx-auto -bottom-px bg-gradient-to-r from-transparent via-blue-500 to-transparent h-px"
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </Link>
          );
        })}
      </motion.div>
    </AnimatePresence>
  );
};
