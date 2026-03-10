'use client';

import Link from 'next/link';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect, useRef } from 'react';
import { 
  ShoppingCartIcon, 
  MagnifyingGlassIcon,
  UserIcon,
  Bars3Icon,
  XMarkIcon,
  ArrowRightOnRectangleIcon,
  UserCircleIcon,
  CogIcon
} from '@heroicons/react/24/outline';
import { searchProducts, products } from '../data/mockData';
import { Product } from '../types';

export default function Navbar() {
  const { cartCount } = useCart();
  const { user, isAdmin, logout } = useAuth();
  const [mounted, setMounted] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Handle search
  useEffect(() => {
    if (searchQuery.length > 1) {
      const results = searchProducts(searchQuery).slice(0, 5);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-400 hover:text-gray-500"
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-bold text-arreiou-red">
              ARREIOU
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <Link href="/" className="text-gray-900 hover:text-arreiou-red font-medium transition-colors">
              Início
            </Link>
            <Link href="/#categories" className="text-gray-500 hover:text-arreiou-red font-medium transition-colors">
              Categorias
            </Link>
            <Link href="/produtos" className="text-gray-500 hover:text-arreiou-red font-medium transition-colors">
              Produtos
            </Link>
            <Link href="/#about" className="text-gray-500 hover:text-arreiou-red font-medium transition-colors">
              Quem Somos
            </Link>
            <Link href="/contact" className="text-gray-500 hover:text-arreiou-red font-medium transition-colors">
              Contacto
            </Link>
          </div>

          {/* Search, Cart, User */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className="relative" ref={searchRef}>
              <div className="hidden md:flex items-center">
                <div className="relative">
                  <input
                    type="text"
                    className="w-48 lg:w-64 pl-10 pr-3 py-2 border border-gray-300 rounded-full leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-arreiou-red focus:border-arreiou-red text-sm transition-all"
                    placeholder="Pesquisar produtos..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setSearchOpen(true)}
                  />
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
                  </div>
                </div>
              </div>
              
              {/* Search Results Dropdown */}
              {searchOpen && searchResults.length > 0 && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl z-50 border border-gray-100">
                  {searchResults.map((product) => (
                    <Link
                      key={product.id}
                      href={`/produto/${product.id}`}
                      className="flex items-center p-3 hover:bg-gray-50 border-b border-gray-100 last:border-0"
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery('');
                      }}
                    >
                      <div className="h-10 w-10 relative bg-gray-100 rounded overflow-hidden flex-shrink-0">
                        <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="ml-3 flex-1">
                        <p className="text-sm font-medium text-gray-900 line-clamp-1">{product.name}</p>
                        <p className="text-xs text-arreiou-red font-semibold">
                          {product.price.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}
                        </p>
                      </div>
                    </Link>
                  ))}
                  <Link
                    href={`/pesquisar?q=${searchQuery}`}
                    className="block p-3 text-center text-sm text-arreiou-red hover:bg-gray-50 font-medium"
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery('');
                    }}
                  >
                    Ver todos os resultados
                  </Link>
                </div>
              )}

              {/* Mobile search button */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="md:hidden p-2 text-gray-400 hover:text-arreiou-red"
                aria-label="Pesquisar"
              >
                <MagnifyingGlassIcon className="h-6 w-6" />
              </button>
            </div>

            {/* Cart */}
            <Link href="/cart" className="p-2 text-gray-400 hover:text-arreiou-red relative">
              <ShoppingCartIcon className="h-6 w-6" />
              {mounted && cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-arreiou-red rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Admin Button - Opens in new tab */}
            <a 
              href="/admin/login" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 text-gray-400 hover:text-arreiou-red"
              title="Área Admin (Nova Aba)"
            >
              <CogIcon className="h-6 w-6" />
            </a>

            {/* User Menu */}
            <div className="relative" ref={userMenuRef}>
              {mounted && user ? (
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center space-x-1 text-gray-400 hover:text-arreiou-red"
                  title="Menu do utilizador"
                >
                  <UserIcon className="h-6 w-6" />
                </button>
              ) : (
                <Link href="/login" className="flex items-center space-x-1 text-gray-400 hover:text-arreiou-red">
                  <UserIcon className="h-6 w-6" />
                </Link>
              )}

              {/* User Dropdown */}
              {userMenuOpen && user && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl z-50 border border-gray-100 py-2">
                  <div className="px-4 py-2 border-b border-gray-100">
                    <p className="text-sm font-medium text-gray-900">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                  <Link
                    href="/conta"
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    <UserCircleIcon className="h-4 w-4 mr-2" />
                    Minha Conta
                  </Link>
                  {isAdmin && (
                    <Link
                      href="/admin"
                      className="flex items-center px-4 py-2 text-sm text-arreiou-red hover:bg-gray-50 font-medium"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      Painel Admin
                    </Link>
                  )}
                  <Link
                    href="/pedidos"
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    Meus Pedidos
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setUserMenuOpen(false);
                    }}
                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <ArrowRightOnRectangleIcon className="h-4 w-4 mr-2" />
                    Sair
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-3">
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              placeholder="Pesquisar..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="px-2 py-2 space-y-1">
            <Link href="/" className="block px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-50 rounded-md">
              Início
            </Link>
            <Link href="/#categories" className="block px-3 py-2 text-base font-medium text-gray-500 hover:bg-gray-50 rounded-md">
              Categorias
            </Link>
            <Link href="/produtos" className="block px-3 py-2 text-base font-medium text-gray-500 hover:bg-gray-50 rounded-md">
              Produtos
            </Link>
            <Link href="/#about" className="block px-3 py-2 text-base font-medium text-gray-500 hover:bg-gray-50 rounded-md">
              Quem Somos
            </Link>
            <Link href="/contact" className="block px-3 py-2 text-base font-medium text-gray-500 hover:bg-gray-50 rounded-md">
              Contacto
            </Link>
            {/* Admin Link for Mobile */}
            <a 
              href="/admin/login" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block px-3 py-2 text-base font-medium text-arreiou-red hover:bg-gray-50 rounded-md"
            >
              Área Admin (Nova Aba)
            </a>
            {user ? (
              <>
                <Link href="/conta" className="block px-3 py-2 text-base font-medium text-gray-500 hover:bg-gray-50 rounded-md">
                  Minha Conta
                </Link>
                <Link href="/pedidos" className="block px-3 py-2 text-base font-medium text-gray-500 hover:bg-gray-50 rounded-md">
                  Meus Pedidos
                </Link>
                {isAdmin && (
                  <Link href="/admin" className="block px-3 py-2 text-base font-medium text-arreiou-red hover:bg-gray-50 rounded-md">
                    Painel Admin
                  </Link>
                )}
              </>
            ) : (
              <Link href="/login" className="block px-3 py-2 text-base font-medium text-arreiou-red hover:bg-gray-50 rounded-md">
                Entrar
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
