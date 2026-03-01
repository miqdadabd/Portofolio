import Footer from '@/modules/root/ui/components/footer';
import { Header } from '@/modules/root/ui/components/header';
import { ReactNode } from 'react';

const Layout = async ({ children }: { children: ReactNode }) => {
  return (
    <main className="relative bg-black overflow-hidden flex min-h-screen flex-1 flex-col px-5 xs:px-10 ">
      <div className="mx-auto w-full max-w-7xl">
        <Header />
        <div className="py-[10vh]">{children}</div>
        <Footer />
      </div>
    </main>
  );
};

export default Layout;
