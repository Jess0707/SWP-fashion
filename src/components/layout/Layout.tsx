import type { ReactNode } from 'react';
import Navbar from '../navigations/Navbar';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <main className="">
        {children}
      </main>
    </div>
  );
};

export default Layout;
