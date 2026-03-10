// Enhanced TypeScript Types for Arreiou E-commerce

// Categories
export type Category = 
  | 'Bebidas' 
  | 'Cesta Básica' 
  | 'Lacticínios' 
  | 'Padaria' 
  | 'Congelados' 
  | 'Higiene'
  | 'Frutas e Legumes'
  | 'Carnes e Peixes'
  | 'Snacks e Doces'
  | 'Casa e Bazar'
  | 'Farmácia'
  | 'Pet Shop'
  | 'Tecnologias';

// Product interface
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number; // For discounts
  category: Category;
  image: string;
  images?: string[]; // Multiple images
  description: string;
  shortDescription?: string;
  stock: number;
  featured?: boolean;
  discount?: number; // Percentage
  sku?: string;
  brand?: string;
  weight?: string;
  unit?: string;
  tags?: string[];
  rating?: number;
  reviewCount?: number;
  isActive?: boolean;
  createdAt?: string;
}

// Cart Item
export interface CartItem extends Product {
  quantity: number;
}

// User types
export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  address?: string;
  role: 'customer' | 'admin';
  avatar?: string;
  createdAt: string;
  lastLogin?: string;
}

// Order types
export type OrderStatus = 
  | 'pending' 
  | 'confirmed' 
  | 'processing' 
  | 'shipped' 
  | 'delivered' 
  | 'cancelled';

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
  total: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  userAddress: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  status: OrderStatus;
  paymentMethod: 'cash' | 'card' | 'transfer';
  paymentStatus: 'pending' | 'paid' | 'failed';
  notes?: string;
  createdAt: string;
  updatedAt: string;
  estimatedDelivery?: string;
  deliveredAt?: string;
}

// Contact/Support Message
export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'replied' | 'closed';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  repliedAt?: string;
  repliedBy?: string;
}

// Admin Stats
export interface AdminStats {
  totalOrders: number;
  totalRevenue: number;
  totalCustomers: number;
  totalProducts: number;
  pendingOrders: number;
  lowStockProducts: number;
  recentOrders: Order[];
  topProducts: Product[];
}

// Search and Filter
export interface SearchFilters {
  category?: Category;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  onSale?: boolean;
  sortBy?: 'name' | 'price-asc' | 'price-desc' | 'newest' | 'popular';
}

// Banner/Hero
export interface Banner {
  id: string;
  title: string;
  subtitle?: string;
  image: string;
  link?: string;
  isActive: boolean;
  order: number;
}

// Review
export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
  isVerified: boolean;
}
