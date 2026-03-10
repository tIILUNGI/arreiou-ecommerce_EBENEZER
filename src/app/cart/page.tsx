'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '../../context/CartContext';
import { TrashIcon, MinusIcon, PlusIcon } from '@heroicons/react/24/outline';

export default function CartPage() {
  const { cart, cartTotal, removeFromCart, updateQuantity } = useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">O seu carrinho está vazio</h1>
        <p className="text-gray-500 mb-12">Adicione alguns produtos para começar a comprar.</p>
        <Link href="/" className="btn-primary px-8 py-3 text-lg">
          Continuar a Comprar
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-12">Carrinho de Compras</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <div key={item.id} className="flex flex-col sm:flex-row items-center bg-white p-6 rounded-xl shadow-sm border border-gray-100 gap-6">
              <div className="relative h-24 w-24 flex-shrink-0">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover rounded-md"
                />
              </div>
              <div className="flex-grow text-center sm:text-left">
                <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
                <p className="text-gray-500 text-sm mb-2">{item.category}</p>
                <p className="text-arreiou-red font-bold">
                  {item.price.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center border border-gray-200 rounded-lg">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-2 hover:bg-gray-100 text-gray-500 transition-colors"
                  >
                    <MinusIcon className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center font-semibold text-gray-900">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-2 hover:bg-gray-100 text-gray-500 transition-colors"
                  >
                    <PlusIcon className="h-4 w-4" />
                  </button>
                </div>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors p-2"
                >
                  <TrashIcon className="h-6 w-6" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 p-8 rounded-2xl h-fit border border-gray-100 shadow-sm sticky top-24">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Resumo</h2>
          <div className="space-y-4 mb-8">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>{cartTotal.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Entrega</span>
              <span className="text-green-600 font-medium">Grátis</span>
            </div>
            <div className="border-t border-gray-200 pt-4 flex justify-between text-xl font-extrabold text-gray-900">
              <span>Total</span>
              <span>{cartTotal.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</span>
            </div>
          </div>
          <Link href="/checkout" className="w-full btn-primary block text-center py-4 text-lg font-bold shadow-md">
            Finalizar Compra
          </Link>
          <p className="text-center text-xs text-gray-400 mt-4">
            Pague no momento da entrega.
          </p>
        </div>
      </div>
    </div>
  );
}
