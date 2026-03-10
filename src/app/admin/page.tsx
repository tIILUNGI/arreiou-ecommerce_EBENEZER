'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useOrders } from '../../context/OrderContext';
import { products, users, contactMessages } from '../../data/mockData';
import { 
  CurrencyDollarIcon, 
  ShoppingCartIcon, 
  UsersIcon, 
  CubeIcon,
  ExclamationTriangleIcon,
  ArrowTrendingUpIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

export default function AdminDashboard() {
  const { orders } = useOrders();
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    totalCustomers: 0,
    totalProducts: 0,
    pendingOrders: 0,
    lowStockProducts: 0,
    unreadMessages: 0
  });

  useEffect(() => {
    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    const lowStock = products.filter(p => p.stock < 20).length;
    const unreadMessages = contactMessages.filter(m => m.status === 'new').length;
    const totalRevenue = orders
      .filter(o => o.paymentStatus === 'paid')
      .reduce((sum, o) => sum + o.total, 0);

    setStats({
      totalOrders: orders.length,
      totalRevenue,
      totalCustomers: users.filter(u => u.role === 'customer').length,
      totalProducts: products.length,
      pendingOrders,
      lowStockProducts: lowStock,
      unreadMessages
    });
  }, [orders]);

  const statCards = [
    { name: 'Total de Vendas', value: stats.totalOrders, icon: ShoppingCartIcon, color: 'bg-blue-500' },
    { name: 'Receita Total', value: `${stats.totalRevenue.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}`, icon: CurrencyDollarIcon, color: 'bg-green-500' },
    { name: 'Clientes', value: stats.totalCustomers, icon: UsersIcon, color: 'bg-purple-500' },
    { name: 'Produtos', value: stats.totalProducts, icon: CubeIcon, color: 'bg-orange-500' },
  ];

  const recentOrders = orders.slice(0, 5);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'processing': return 'bg-purple-100 text-purple-800';
      case 'shipped': return 'bg-indigo-100 text-indigo-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pending': return 'Pendente';
      case 'confirmed': return 'Confirmado';
      case 'processing': return 'Em Processamento';
      case 'shipped': return 'Enviado';
      case 'delivered': return 'Entregue';
      case 'cancelled': return 'Cancelado';
      default: return status;
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => (
          <div key={stat.name} className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className={`flex-shrink-0 rounded-md p-3 ${stat.color}`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">{stat.name}</dt>
                    <dd className="text-lg font-semibold text-gray-900">{stat.value}</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Alerts */}
      {(stats.pendingOrders > 0 || stats.lowStockProducts > 0 || stats.unreadMessages > 0) && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {stats.pendingOrders > 0 && (
            <Link href="/admin/orders" className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-center hover:bg-yellow-100 transition-colors">
              <ExclamationTriangleIcon className="h-6 w-6 text-yellow-500" />
              <div className="ml-3">
                <p className="text-sm font-medium text-yellow-800">{stats.pendingOrders} pedidos pendentes</p>
              </div>
            </Link>
          )}
          {stats.lowStockProducts > 0 && (
            <Link href="/admin/products" className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex items-center hover:bg-orange-100 transition-colors">
              <ExclamationTriangleIcon className="h-6 w-6 text-orange-500" />
              <div className="ml-3">
                <p className="text-sm font-medium text-orange-800">{stats.lowStockProducts} produtos com stock baixo</p>
              </div>
            </Link>
          )}
          {stats.unreadMessages > 0 && (
            <Link href="/admin/messages" className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center hover:bg-blue-100 transition-colors">
              <ExclamationTriangleIcon className="h-6 w-6 text-blue-500" />
              <div className="ml-3">
                <p className="text-sm font-medium text-blue-800">{stats.unreadMessages} mensagens não lidas</p>
              </div>
            </Link>
          )}
        </div>
      )}

      {/* Recent Orders */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-5 py-4 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-lg font-medium text-gray-900">Pedidos Recentes</h3>
          <Link href="/admin/orders" className="text-sm text-arreiou-red hover:text-red-700 font-medium">
            Ver todos →
          </Link>
        </div>
        {orders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pedido</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-medium text-arreiou-red">{order.orderNumber}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{order.userName}</div>
                      <div className="text-sm text-gray-500">{order.userEmail}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center text-sm text-gray-500">
                        <ClockIcon className="h-4 w-4 mr-1" />
                        {new Date(order.createdAt).toLocaleDateString('pt-AO')}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-semibold text-gray-900">
                        {order.total.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(order.status)}`}>
                        {getStatusLabel(order.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Link href={`/admin/orders/${order.id}`} className="text-arreiou-red hover:text-red-700 text-sm font-medium">
                        Ver detalhes
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            Nenhum pedido encontrado
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-5 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Ações Rápidas</h3>
        </div>
        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link href="/admin/products/new" className="flex items-center p-4 bg-arreiou-red/5 border border-arreiou-red/20 rounded-lg hover:bg-arreiou-red/10 transition-colors">
            <CubeIcon className="h-8 w-8 text-arreiou-red" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-900">Adicionar Produto</p>
            </div>
          </Link>
          <Link href="/admin/orders" className="flex items-center p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors">
            <ShoppingCartIcon className="h-8 w-8 text-blue-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-900">Gerir Pedidos</p>
            </div>
          </Link>
          <Link href="/admin/customers" className="flex items-center p-4 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors">
            <UsersIcon className="h-8 w-8 text-purple-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-900">Ver Clientes</p>
            </div>
          </Link>
          <Link href="/admin/messages" className="flex items-center p-4 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors">
            <ArrowTrendingUpIcon className="h-8 w-8 text-green-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-900">Ver Mensagens</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
