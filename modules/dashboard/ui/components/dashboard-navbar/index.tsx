import { Separator } from '@/components/ui/separator';
import { SidebarTrigger } from '@/components/ui/sidebar';
import Image from 'next/image';
import Link from 'next/link';
import { Breadcrumbs } from './breadcrumbs';
import { ModeToggle } from './mode-toggle';

export const DashboardNavbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-background flex items-center px-2 pr-5 z-50 border-b shadow-md">
      <div className="flex items-center gap-4 w-full ">
        {/* Menu and Logo */}
        <div className="flex items-center flex-shrink-0">
          <SidebarTrigger />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <Breadcrumbs />
        </div>

        <div className="flex-1" />

        <div className="flex-shrink-0 items-center flex gap-4">
          <ModeToggle />
          <Link prefetch href="/dashboard">
            <div className="p-4 flex items-center">
              <Image src="/logo/logo.png" alt="logo" width={32} height={32} />
              <p className="text-xl font-semibold tracking-tight -ml-1.5">andra</p>
            </div>
          </Link>
        </div>
      </div>
    </nav>
  );
};
