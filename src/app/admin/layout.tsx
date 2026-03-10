'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../context/AuthContext';
import { ProductProvider } from '../../context/ProductContext';
import { 
  HomeIcon, 
  ShoppingCartIcon, 
  CubeIcon, 
  UsersIcon, 
  EnvelopeIcon, 
  ChartBarIcon,
  ArrowRightOnRectangleIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline';

const navigation = [
  { name: 'Dashboard', href: '/admin', icon: HomeIcon },
  { name: 'Pedidos', href: '/admin/orders', icon: ShoppingCartIcon },
  { name: 'Produtos', href: '/admin/products', icon: CubeIcon },
  { name: 'Clientes', href: '/admin/customers', icon: UsersIcon },
  { name: 'Mensagens', href: '/admin/messages', icon: EnvelopeIcon },
  { name: 'Estatísticas', href: '/admin/stats', icon: ChartBarIcon },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isAdmin, isLoading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  // Allow access to login page without authentication - check first
  const isLoginPage = pathname === '/admin/login';

  useEffect(() => {
    if (!isLoginPage && !isLoading && (!user || !isAdmin)) {
      router.push('/admin/login');
    }
  }, [user, isAdmin, isLoading, router, isLoginPage]);

  // If it's the login page, just render the children without the admin sidebar
  if (isLoginPage) {
    return (
      <div className="min-h-screen bg-gray-100">
        <ProductProvider>
          {children}
        </ProductProvider>
      </div>
    );
  }

  // Show loading while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-arreiou-red"></div>
      </div>
    );
  }

  // If not logged in as admin, show loading (will redirect via useEffect)
  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-arreiou-red"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="hidden md:fixed md:inset-y-0 md:left-0 md:z-50 md:w-64 md:bg-gray-900 md:flex md:flex-col">
        <div className="flex-1 flex flex-col min-h-0">
          <div className="flex items-center h-16 flex-shrink-0 px-4 bg-gray-800">
            <Link href="/admin" className="text-2xl font-bold text-arreiou-yellow">
              ARREIOU
            </Link>
            <span className="ml-2 text-xs text-gray-400 bg-gray-700 px-2 py-0.5 rounded">Admin</span>
          </div>
          <div className="flex-1 flex flex-col overflow-y-auto">
            <nav className="flex-1 px-2 py-4 space-y-1">
              {navigation.map((item) => {
                const isActive = pathname === item.href || 
                  (item.href !== '/admin' && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
                      isActive
                        ? 'bg-arreiou-red text-white'
                        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                    }`}
                  >
                    <item.icon
                      className={`mr-3 flex-shrink-0 h-6 w-6 ${
                        isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'
                      }`}
                    />
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          </div>
          <div className="flex-shrink-0 flex bg-gray-800 p-4">
            <div className="flex items-center w-full justify-between">
              <div className="ml-3">
                <p className="text-sm font-medium text-white">{user.name}</p>
                <p className="text-xs font-medium text-gray-400">Administrador</p>
              </div>
              <button
                onClick={() => {
                  logout();
                  router.push('/');
                }}
                className="ml-auto flex-shrink-0 bg-gray-800 p-1 rounded-full text-gray-400 hover:text-white"
              >
                <ArrowRightOnRectangleIcon className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="md:pl-64">
        {/* Top header */}
        <div className="sticky top-0 z-40 flex items-center h-16 px-4 bg-white shadow-sm border-b border-gray-200">
          <div className="flex-1 flex justify-between">
            <div className="flex items-center">
              <h1 className="text-lg font-semibold text-gray-900">
                {navigation.find(n => pathname === n.href || (n.href !== '/admin' && pathname.startsWith(n.href)))?.name || 'Dashboard'}
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-sm text-gray-500 hover:text-arreiou-red">
                Ver Loja
              </Link>
              <span className="text-sm text-gray-500">|</span>
              <span className="text-sm text-gray-900">{user.name}</span>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="py-6 px-4 sm:px-6 lg:px-8">
          <ProductProvider>
            {children}
          </ProductProvider>
        </main>
      </div>
    </div>
  );
}
