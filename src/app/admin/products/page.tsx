'use client';

import { useState } from 'react';
import { categories } from '../../../data/mockData';
import { Category } from '../../../types';
import { useProducts } from '../../../context/ProductContext';
import { 
  MagnifyingGlassIcon, 
  PlusIcon,
  PencilSquareIcon,
  TrashIcon,
  EyeIcon,
  FunnelIcon,
  ArrowLeftIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import Image from 'next/image';
import Link from 'next/link';

export default function ProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<Category | 'all'>('all');
  const [viewProduct, setViewProduct] = useState<string | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    category: 'Bebidas' as Category,
    price: 0,
    stock: 0,
    description: '',
    image: '',
    brand: '',
    sku: '',
    featured: false,
  });

  const filteredProducts = products.filter(product => {
    const matchesSearch = 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (product.brand && product.brand.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const getStockColor = (stock: number) => {
    if (stock === 0) return 'text-red-600';
    if (stock < 20) return 'text-orange-600';
    return 'text-green-600';
  };

  const selectedProductData = viewProduct ? products.find(p => p.id === viewProduct) : null;
  const editingProductData = editingProduct ? products.find(p => p.id === editingProduct) : null;

  const handleAddProduct = () => {
    if (!formData.name || !formData.image) {
      alert('Nome e imagem são obrigatórios!');
      return;
    }
    addProduct({
      name: formData.name,
      category: formData.category,
      price: formData.price,
      stock: formData.stock,
      description: formData.description,
      image: formData.image,
      brand: formData.brand,
      sku: formData.sku,
      featured: formData.featured,
    });
    setFormData({
      name: '',
      category: 'Bebidas',
      price: 0,
      stock: 0,
      description: '',
      image: '',
      brand: '',
      sku: '',
      featured: false,
    });
    setIsAddingProduct(false);
  };

  const handleEditProduct = () => {
    if (!editingProduct || !formData.name || !formData.image) {
      alert('Nome e imagem são obrigatórios!');
      return;
    }
    updateProduct(editingProduct, formData);
    setFormData({
      name: '',
      category: 'Bebidas',
      price: 0,
      stock: 0,
      description: '',
      image: '',
      brand: '',
      sku: '',
      featured: false,
    });
    setEditingProduct(null);
  };

  const handleDeleteProduct = (id: string) => {
    deleteProduct(id);
    setDeleteConfirm(null);
  };

  const startEdit = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      setFormData({
        name: product.name,
        category: product.category,
        price: product.price,
        stock: product.stock,
        description: product.description,
        image: product.image,
        brand: product.brand || '',
        sku: product.sku || '',
        featured: product.featured || false,
      });
      setEditingProduct(productId);
      setViewProduct(null);
    }
  };

  // If viewing a product
  if (viewProduct && selectedProductData) {
    return (
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={() => setViewProduct(null)}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeftIcon className="h-5 w-5 mr-2" />
          Voltar à lista
        </button>
        
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="relative h-64 bg-gray-100">
            <Image
              src={selectedProductData.image}
              alt={selectedProductData.name}
              fill
              className="object-cover"
              unoptimized
            />
            {selectedProductData.featured && (
              <span className="absolute top-4 right-4 bg-arreiou-yellow text-arreiou-dark text-sm px-3 py-1 rounded font-bold">
                Destaque
              </span>
            )}
          </div>
          
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{selectedProductData.name}</h1>
                <p className="text-gray-500">{selectedProductData.category}</p>
              </div>
              <span className="text-3xl font-bold text-arreiou-red">
                {selectedProductData.price.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-500">Stock</p>
                <p className={`text-xl font-bold ${getStockColor(selectedProductData.stock)}`}>
                  {selectedProductData.stock} unidades
                </p>
              </div>
              {selectedProductData.brand && (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Marca</p>
                  <p className="text-xl font-bold">{selectedProductData.brand}</p>
                </div>
              )}
              {selectedProductData.sku && (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">SKU</p>
                  <p className="text-xl font-bold">{selectedProductData.sku}</p>
                </div>
              )}
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Descrição</h3>
              <p className="text-gray-600">{selectedProductData.description}</p>
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={() => startEdit(viewProduct)}
                className="flex-1 bg-arreiou-red text-white py-3 rounded-lg hover:bg-red-700 flex items-center justify-center"
              >
                <PencilSquareIcon className="h-5 w-5 mr-2" />
                Editar Produto
              </button>
              <button
                onClick={() => setDeleteConfirm(viewProduct)}
                className="px-6 py-3 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 flex items-center"
              >
                <TrashIcon className="h-5 w-5 mr-2" />
                Eliminar
              </button>
            </div>
          </div>
        </div>

        {/* Delete Confirmation */}
        {deleteConfirm === viewProduct && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg max-w-md">
              <h3 className="text-lg font-bold mb-4">Confirmar Eliminação</h3>
              <p className="text-gray-600 mb-6">Tem certeza que deseja eliminar este produto?</p>
              <div className="flex gap-4">
                <button
                  onClick={() => handleDeleteProduct(viewProduct)}
                  className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700"
                >
                  Eliminar
                </button>
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 border border-gray-300 py-2 rounded-lg hover:bg-gray-50"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // If adding or editing product
  if (isAddingProduct || editingProduct) {
    const isEditing = !!editingProduct;
    const productData = isEditing ? editingProductData : null;
    
    return (
      <div className="max-w-2xl mx-auto">
        <button 
          onClick={() => {
            setIsAddingProduct(false);
            setEditingProduct(null);
          }}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeftIcon className="h-5 w-5 mr-2" />
          Cancelar
        </button>
        
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h1 className="text-2xl font-bold mb-6">
            {isEditing ? 'Editar Produto' : 'Adicionar Novo Produto'}
          </h1>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nome *</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-4 py-2" 
                placeholder="Nome do produto" 
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value as Category})}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2"
                >
                  {categories.map(cat => (
                    <option key={cat.name} value={cat.name}>{cat.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Preço (AOA) *</label>
                <input 
                  type="number" 
                  value={formData.price || ''}
                  onChange={(e) => setFormData({...formData, price: Number(e.target.value)})}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2" 
                  placeholder="0" 
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
                <input 
                  type="number" 
                  value={formData.stock || ''}
                  onChange={(e) => setFormData({...formData, stock: Number(e.target.value)})}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2" 
                  placeholder="0" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Marca</label>
                <input 
                  type="text" 
                  value={formData.brand}
                  onChange={(e) => setFormData({...formData, brand: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2" 
                  placeholder="Marca" 
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
              <textarea 
                rows={3} 
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-4 py-2" 
                placeholder="Descrição do produto"
              ></textarea>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">URL da Imagem *</label>
              <input 
                type="url" 
                value={formData.image}
                onChange={(e) => setFormData({...formData, image: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-4 py-2" 
                placeholder="https://..." 
              />
              {formData.image && (
                <div className="mt-2 relative h-32 w-32 bg-gray-100 rounded overflow-hidden">
                  <img src={formData.image} alt="Preview" className="h-full w-full object-cover" />
                </div>
              )}
            </div>
            
            <div className="flex items-center">
              <input
                type="checkbox"
                id="featured"
                checked={formData.featured}
                onChange={(e) => setFormData({...formData, featured: e.target.checked})}
                className="h-4 w-4 text-arreiou-red border-gray-300 rounded"
              />
              <label htmlFor="featured" className="ml-2 text-sm text-gray-900">
                Produto em Destaque
              </label>
            </div>
          </div>
          
          <button
            onClick={isEditing ? handleEditProduct : handleAddProduct}
            className="w-full mt-6 bg-arreiou-red text-white py-3 rounded-lg hover:bg-red-700 font-semibold"
          >
            {isEditing ? 'Guardar Alterações' : 'Guardar Produto'}
          </button>
        </div>
      </div>
    );
  }

  // Normal view - product list
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestão de Produtos</h1>
          <p className="text-sm text-gray-500">{products.length} produtos no total</p>
        </div>
        <button
          onClick={() => setIsAddingProduct(true)}
          className="inline-flex items-center px-4 py-2 bg-arreiou-red text-white rounded-lg hover:bg-red-700"
        >
          <PlusIcon className="h-5 w-5 mr-2" />
          Adicionar Produto
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white shadow rounded-lg p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Pesquisar produtos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-full border border-gray-300 rounded-lg px-4 py-2"
            />
          </div>
          <div className="flex items-center gap-2">
            <FunnelIcon className="h-5 w-5 text-gray-400" />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as Category | 'all')}
              className="border border-gray-300 rounded-lg px-4 py-2"
            >
              <option value="all">Todas as Categorias</option>
              {categories.map(cat => (
                <option key={cat.name} value={cat.name}>{cat.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredProducts.map(product => (
          <div key={product.id} className="bg-white shadow rounded-lg overflow-hidden">
            <div className="relative h-40 bg-gray-100">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                className="object-cover"
                unoptimized
              />
              {product.featured && (
                <span className="absolute top-2 right-2 bg-arreiou-yellow text-arreiou-dark text-xs px-2 py-1 rounded font-bold">
                  Destaque
                </span>
              )}
            </div>
            <div className="p-4">
              <h3 className="text-sm font-semibold text-gray-900 line-clamp-1">{product.name}</h3>
              <p className="text-xs text-gray-500 mb-2">{product.category}</p>
              <div className="flex justify-between items-center mb-3">
                <span className="text-lg font-bold text-arreiou-red">
                  {product.price.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}
                </span>
                <span className={`text-sm ${getStockColor(product.stock)}`}>
                  Stock: {product.stock}
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setViewProduct(product.id)}
                  className="flex-1 px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Ver
                </button>
                <button 
                  onClick={() => startEdit(product.id)}
                  className="flex-1 px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Editar
                </button>
              </div>
              <button 
                onClick={() => setDeleteConfirm(product.id)}
                className="mt-2 w-full px-3 py-1.5 text-sm text-red-600 border border-red-200 rounded-lg hover:bg-red-50"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12 bg-white shadow rounded-lg">
          <p className="text-gray-500">Nenhum produto encontrado</p>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-md">
            <h3 className="text-lg font-bold mb-4">Confirmar Eliminação</h3>
            <p className="text-gray-600 mb-6">Tem certeza que deseja eliminar este produto?</p>
            <div className="flex gap-4">
              <button
                onClick={() => handleDeleteProduct(deleteConfirm)}
                className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700"
              >
                Eliminar
              </button>
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 border border-gray-300 py-2 rounded-lg hover:bg-gray-50"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
