'use client';

import { useParams, useRouter } from 'next/navigation';
import { categories } from '../../../data/mockData';
import { useProducts } from '../../../context/ProductContext';
import ProductCard from '../../../components/ProductCard';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export default function CategoryPage() {
  const params = useParams();
  const router = useRouter();
  const { products } = useProducts();
  
  const categorySlug = params?.category as string;
  
  // Find category by slug
  const categoryData = categories.find(c => 
    c.slug.toLowerCase() === categorySlug?.toLowerCase()
  );

  if (categorySlug && !categoryData) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Categoria não encontrada</h1>
        <Link href="/" className="inline-block bg-arreiou-red text-white px-6 py-3 rounded-lg hover:bg-red-700">
          Voltar ao Início
        </Link>
      </div>
    );
  }

  const categoryProducts = categoryData ? products.filter(p => p.category === categoryData.name) : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center space-x-4 mb-8">
        <button 
          onClick={() => router.back()} 
          className="p-2 text-gray-500 hover:text-arreiou-red transition-colors"
          aria-label="Voltar"
        >
          <ArrowLeftIcon className="h-6 w-6" />
        </button>
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900">{categoryData?.name || 'Carregando...'}</h1>
          <p className="text-gray-500">{categoryData?.description || ''}</p>
        </div>
      </div>

      {categoryProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categoryProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : categoryData ? (
        <div className="py-20 text-center text-gray-400">
          Nenhum produto encontrado nesta categoria.
        </div>
      ) : (
        <div className="py-20 text-center text-gray-400">
          Carregando produtos...
        </div>
      )}
    </div>
  );
}
