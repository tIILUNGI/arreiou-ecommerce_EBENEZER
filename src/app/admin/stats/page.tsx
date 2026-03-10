'use client';

import { useState } from 'react';
import { orders, products, users, contactMessages } from '../../../data/mockData';
import { 
  CurrencyDollarIcon, 
  ShoppingCartIcon, 
  UsersIcon, 
  CubeIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

export default function StatsPage() {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');

  // Calculate stats
  const totalRevenue = orders
    .filter(o => o.paymentStatus === 'paid')
    .reduce((sum, o) => sum + o.total, 0);
  
  const totalOrders = orders.length;
  const completedOrders = orders.filter(o => o.status === 'delivered').length;
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const cancelledOrders = orders.filter(o => o.status === 'cancelled').length;
  
  const avgOrderValue = totalOrders > 0 ? totalRevenue / orders.filter(o => o.paymentStatus === 'paid').length : 0;
  
  const customers = users.filter(u => u.role === 'customer').length;
  const totalProducts = products.length;
  const lowStockProducts = products.filter(p => p.stock < 20).length;
  
  // Get top selling products (mock calculation based on orders)
  const topProducts = products.slice(0, 5);
  
  // Get orders by status
  const ordersByStatus = {
    pending: orders.filter(o => o.status === 'pending').length,
    confirmed: orders.filter(o => o.status === 'confirmed').length,
    processing: orders.filter(o => o.status === 'processing').length,
    shipped: orders.filter(o => o.status === 'shipped').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length,
  };

  // Orders by payment status
  const ordersByPayment = {
    paid: orders.filter(o => o.paymentStatus === 'paid').length,
    pending: orders.filter(o => o.paymentStatus === 'pending').length,
    failed: orders.filter(o => o.paymentStatus === 'failed').length,
  };

  // Recent activity
  const recentActivity = [
    { type: 'order', message: 'Novo pedido #ARR-2024-003', time: '2 horas atrás' },
    { type: 'payment', message: 'Pagamento confirmado #ARR-2024-002', time: '5 horas atrás' },
    { type: 'customer', message: 'Novo cliente registado', time: '1 dia atrás' },
    { type: 'message', message: 'Nova mensagem de contacto', time: '1 dia atrás' },
  ];

  return (
    <div className="space-y-6">
      {/* Time Range Selector */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Estatísticas</h1>
        <div className="flex gap-2">
          {(['week', 'month', 'year'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                timeRange === range
                  ? 'bg-arreiou-red text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {range === 'week' ? 'Semana' : range === 'month' ? 'Mês' : 'Ano'}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Receita Total</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {totalRevenue.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <CurrencyDollarIcon className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <div className="mt-2 flex items-center text-sm">
            <ArrowTrendingUpIcon className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-green-500 font-medium">+12%</span>
            <span className="text-gray-500 ml-1">vs período anterior</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Pedidos</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{totalOrders}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <ShoppingCartIcon className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-2 flex items-center text-sm">
            <ArrowTrendingUpIcon className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-green-500 font-medium">+8%</span>
            <span className="text-gray-500 ml-1">vs período anterior</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Valor Médio por Pedido</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {avgOrderValue.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}
              </p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <ChartBarIcon className="h-6 w-6 text-purple-600" />
            </div>
          </div>
          <div className="mt-2 flex items-center text-sm">
            <ArrowTrendingDownIcon className="h-4 w-4 text-red-500 mr-1" />
            <span className="text-red-500 font-medium">-3%</span>
            <span className="text-gray-500 ml-1">vs período anterior</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Clientes</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{customers}</p>
            </div>
            <div className="p-3 bg-orange-100 rounded-lg">
              <UsersIcon className="h-6 w-6 text-orange-600" />
            </div>
          </div>
          <div className="mt-2 flex items-center text-sm">
            <ArrowTrendingUpIcon className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-green-500 font-medium">+5%</span>
            <span className="text-gray-500 ml-1">vs período anterior</span>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Orders by Status */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Pedidos por Estado</h3>
          <div className="space-y-3">
            {Object.entries(ordersByStatus).map(([status, count]) => (
              <div key={status} className="flex items-center justify-between">
                <div className="flex items-center">
                  <span className={`w-3 h-3 rounded-full mr-2 ${
                    status === 'pending' ? 'bg-yellow-500' :
                    status === 'confirmed' ? 'bg-blue-500' :
                    status === 'processing' ? 'bg-purple-500' :
                    status === 'shipped' ? 'bg-indigo-500' :
                    status === 'delivered' ? 'bg-green-500' :
                    'bg-red-500'
                  }`}></span>
                  <span className="text-sm text-gray-600 capitalize">{status}</span>
                </div>
                <div className="flex items-center">
                  <div className="w-32 h-2 bg-gray-200 rounded-full mr-3">
                    <div 
                      className={`h-2 rounded-full ${
                        status === 'pending' ? 'bg-yellow-500' :
                        status === 'confirmed' ? 'bg-blue-500' :
                        status === 'processing' ? 'bg-purple-500' :
                        status === 'shipped' ? 'bg-indigo-500' :
                        status === 'delivered' ? 'bg-green-500' :
                        'bg-red-500'
                      }`}
                      style={{ width: `${(count / totalOrders) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-900 w-8 text-right">{count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Status */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Status de Pagamentos</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <span className="w-3 h-3 rounded-full bg-green-500 mr-2"></span>
                <span className="text-sm text-gray-600">Pagos</span>
              </div>
              <div className="flex items-center">
                <div className="w-32 h-2 bg-gray-200 rounded-full mr-3">
                  <div 
                    className="h-2 rounded-full bg-green-500"
                    style={{ width: `${(ordersByPayment.paid / totalOrders) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-900 w-8 text-right">{ordersByPayment.paid}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <span className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></span>
                <span className="text-sm text-gray-600">Pendentes</span>
              </div>
              <div className="flex items-center">
                <div className="w-32 h-2 bg-gray-200 rounded-full mr-3">
                  <div 
                    className="h-2 rounded-full bg-yellow-500"
                    style={{ width: `${(ordersByPayment.pending / totalOrders) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-900 w-8 text-right">{ordersByPayment.pending}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <span className="w-3 h-3 rounded-full bg-red-500 mr-2"></span>
                <span className="text-sm text-gray-600">Falhados</span>
              </div>
              <div className="flex items-center">
                <div className="w-32 h-2 bg-gray-200 rounded-full mr-3">
                  <div 
                    className="h-2 rounded-full bg-red-500"
                    style={{ width: `${(ordersByPayment.failed / totalOrders) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-900 w-8 text-right">{ordersByPayment.failed}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Products & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Produtos Mais Vendidos</h3>
          <div className="space-y-3">
            {topProducts.map((product, index) => (
              <div key={product.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <span className="text-lg font-bold text-gray-400 mr-3">{index + 1}</span>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{product.name}</p>
                    <p className="text-xs text-gray-500">{product.category}</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-arreiou-red">
                  {product.price.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Atividade Recente</h3>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start p-3 border-b border-gray-100 last:border-0">
                <div className={`p-2 rounded-lg mr-3 ${
                  activity.type === 'order' ? 'bg-blue-100' :
                  activity.type === 'payment' ? 'bg-green-100' :
                  activity.type === 'customer' ? 'bg-purple-100' :
                  'bg-orange-100'
                }`}>
                  {activity.type === 'order' && <ShoppingCartIcon className="h-4 w-4 text-blue-600" />}
                  {activity.type === 'payment' && <CurrencyDollarIcon className="h-4 w-4 text-green-600" />}
                  {activity.type === 'customer' && <UsersIcon className="h-4 w-4 text-purple-600" />}
                  {activity.type === 'message' && <ChartBarIcon className="h-4 w-4 text-orange-600" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{activity.message}</p>
                  <p className="text-xs text-gray-400">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
