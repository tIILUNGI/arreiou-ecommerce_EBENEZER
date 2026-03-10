'use client';

import { usePathname } from 'next/navigation';
import Navbar from './Navbar';
import Footer from './Footer';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '';
  const isAdminRoute = pathname.startsWith('/admin');
  const isLoginRoute = pathname === '/login' || pathname === '/admin/login';
  const hideLayout = isAdminRoute || isLoginRoute;

  return (
    <div className="flex flex-col min-h-screen">
      {!hideLayout && <Navbar />}
      <main className={hideLayout ? 'flex-grow-0 min-h-screen' : 'flex-grow'}>
        {children}
      </main>
      {!hideLayout && <Footer />}
    </div>
  );
}
