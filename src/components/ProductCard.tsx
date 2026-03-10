'use client';

import Image from 'next/image';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { PlusIcon } from '@heroicons/react/24/outline';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col h-full">
      <div className="relative h-48 w-full bg-gray-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover"
        />
      </div>
      <div className="p-4 flex flex-col flex-grow space-y-2">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-bold text-gray-900 line-clamp-1">{product.name}</h3>
          <span className="bg-[var(--color-arreiou-yellow)]/20 text-[var(--color-arreiou-dark)] text-xs px-2 py-1 rounded font-semibold whitespace-nowrap">
            {product.category}
          </span>
        </div>
        <p className="text-gray-500 text-sm flex-grow line-clamp-2">{product.description}</p>
        <div className="pt-2 flex items-center justify-between">
          <span className="text-xl font-extrabold text-[var(--color-arreiou-red)]">
            {product.price.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}
          </span>
          <button
            onClick={() => addToCart(product)}
            className="bg-[var(--color-arreiou-red)] text-white p-2 rounded-full hover:bg-red-700 transition-colors shadow-lg"
            title="Adicionar ao carrinho"
          >
            <PlusIcon className="h-6 w-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
