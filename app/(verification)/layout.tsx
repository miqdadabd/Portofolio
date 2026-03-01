import { ReactNode } from 'react';

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-svh">
      <div className="flex flex-1 items-center justify-center">
        <div className="w-full ">{children}</div>
      </div>
    </div>
  );
};

export default Layout;
