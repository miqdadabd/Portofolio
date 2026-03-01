import { ThemeProvider } from '@/components/theme-provider';
import { currentUser } from '@/hooks/auth-server';
import { DashboardLayout } from '@/modules/dashboard/ui/layout/dashboard-layout';
import { redirect } from 'next/navigation';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = async ({ children }: LayoutProps) => {
  const user = await currentUser();

  if (!user) {
    redirect('/');
  }

  const isAdmin = user?.role === 'admin';

  if (!isAdmin) {
    redirect('/');
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
      <DashboardLayout>{children}</DashboardLayout>;
    </ThemeProvider>
  );
};

export default Layout;
