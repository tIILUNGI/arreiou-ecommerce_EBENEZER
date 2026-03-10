'use client';

import { useCart } from '../../context/CartContext';
import { useOrders } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { CheckCircleIcon } from '@heroicons/react/24/outline';

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();
  const { addOrder } = useOrders();
  const { user } = useAuth();
  const [submitted, setSubmitted] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
  });
  const router = useRouter();

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.name.split(' ')[0] || '',
        lastName: user.name.split(' ').slice(1).join(' ') || '',
        email: user.email,
        phone: user.phone,
        address: user.address || '',
      });
    }
  }, [user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const order = addOrder({
      userId: user?.id || 'guest',
      userName: `${formData.firstName} ${formData.lastName}`,
      userEmail: formData.email,
      userPhone: formData.phone,
      userAddress: formData.address,
      items: cart.map(item => ({
        productId: item.id,
        productName: item.name,
        productImage: item.image,
        price: item.price,
        quantity: item.quantity,
        total: item.price * item.quantity,
      })),
      subtotal: cartTotal,
      deliveryFee: 0,
      discount: 0,
      total: cartTotal,
      status: 'pending',
      paymentMethod: 'cash',
      paymentStatus: 'pending',
    });

    setOrderNumber(order.orderNumber);
    setSubmitted(true);
    clearCart();
  };

  if (submitted) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center flex flex-col items-center">
        <CheckCircleIcon className="h-24 w-24 text-green-500 mb-8" />
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Pedido Realizado com Sucesso!</h1>
        <p className="text-xl text-gray-500 mb-4">
          O seu pedido foi recebido e está a ser processado.
        </p>
        <p className="text-2xl font-bold text-arreiou-red mb-8">
          Número do Pedido: {orderNumber}
        </p>
        <p className="text-gray-600 mb-12">
          Entraremos em contacto para agendar a entrega.<br />
          Pode acompanhar o estado do seu pedido na área de cliente</p>
        <Link href="/" className="btn-primary px-8 py-3 text-lg">
          Voltar ao Início
        </Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
            <h1 className="text-2xl font-bold mb-4">O seu carrinho está vazio</h1>
            <Link href="/" className="btn-primary">Voltar ao Início</Link>
        </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-16">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-8">Informações de Entrega</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">Nome</label>
              <input 
                type="text" 
                id="firstName" 
                required 
                value={formData.firstName}
                onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--color-arreiou-red)] focus:border-transparent outline-none" 
              />
            </div>
            <div>
              <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Apelido</label>
              <input 
                type="text" 
                id="lastName" 
                required 
                value={formData.lastName}
                onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--color-arreiou-red)] focus:border-transparent outline-none" 
              />
            </div>
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input 
              type="email" 
              id="email" 
              required 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--color-arreiou-red)] focus:border-transparent outline-none" 
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Telemóvel</label>
            <input 
              type="tel" 
              id="phone" 
              required 
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--color-arreiou-red)] focus:border-transparent outline-none" 
            />
          </div>
          <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">Endereço Completo</label>
            <textarea 
              id="address" 
              rows={3} 
              required 
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--color-arreiou-red)] focus:border-transparent outline-none resize-none"
            ></textarea>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Método de Pagamento</label>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 flex items-center gap-3">
              <input type="radio" checked readOnly className="h-4 w-4 text-[var(--color-arreiou-red)]" />
              <span className="text-gray-900 font-medium">Pagamento no momento da entrega (TPA ou Numerário)</span>
            </div>
          </div>
          <button type="submit" className="w-full bg-[var(--color-arreiou-red)] text-white py-4 text-xl font-bold shadow-xl hover:bg-red-700 transition-colors rounded-lg">
            Confirmar Pedido
          </button>
        </form>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-8">O seu Pedido</h2>
        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 divide-y divide-gray-200">
          <div className="space-y-4 pb-6">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between items-center text-sm">
                <div className="flex-grow">
                  <span className="font-bold text-gray-900">{item.name}</span>
                  <span className="text-gray-500 ml-2">x {item.quantity}</span>
                </div>
                <span className="font-semibold text-gray-900">
                  {(item.price * item.quantity).toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}
                </span>
              </div>
            ))}
          </div>
          <div className="pt-6 space-y-3">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>{cartTotal.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Entrega</span>
              <span>Grátis</span>
            </div>
            <div className="flex justify-between text-2xl font-extrabold text-[var(--color-arreiou-red)] pt-4">
              <span>Total</span>
              <span>{cartTotal.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
