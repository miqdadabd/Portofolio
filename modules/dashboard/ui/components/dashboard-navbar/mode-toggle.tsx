'use client';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';

export function ModeToggle() {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <button
      onClick={toggleTheme}
      className={cn('relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring', theme === 'dark' ? 'bg-slate-700' : 'bg-slate-200')}
      aria-pressed={theme === 'dark'}
    >
      <span className="sr-only">Toggle theme</span>
      <span
        className={cn(
          'pointer-events-none absolute inset-y-0.5 aspect-square rounded-full bg-white shadow-lg transition-transform',
          theme === 'dark' ? 'translate-x-5 flex items-center justify-center' : 'translate-x-0.5 flex items-center justify-center'
        )}
      >
        {theme === 'dark' ? <Moon className="h-3 w-3 text-slate-700" /> : <Sun className="h-3 w-3 text-amber-500" />}
      </span>
    </button>
  );
}
