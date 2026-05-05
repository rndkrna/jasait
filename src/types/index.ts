// ============================================
// TypeScript Interfaces - Jasa IT Website
// ============================================

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  role: 'admin' | 'client';
  avatar_url: string | null;
  created_at: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  price: number;
  category: ServiceCategory;
  image_url: string | null;
  is_active: boolean;
  created_at: string;
}

export type ServiceCategory =
  | 'website'
  | 'mobile'
  | 'ui_ux'
  | 'consulting'
  | 'other';

export const SERVICE_CATEGORIES: Record<ServiceCategory, string> = {
  website: 'Website',
  mobile: 'Aplikasi Mobile',
  ui_ux: 'Desain UI/UX',
  consulting: 'Konsultasi IT',
  other: 'Lainnya',
};

export interface Order {
  id: string;
  client_id: string;
  service_id: string;
  status: OrderStatus;
  notes: string | null;
  total_price: number;
  created_at: string;
  updated_at: string;
  // Joined fields
  profiles?: Profile;
  services?: Service;
}

export type OrderStatus =
  | 'pending'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'Menunggu',
  in_progress: 'Dikerjakan',
  completed: 'Selesai',
  cancelled: 'Dibatalkan',
};

export const ORDER_STATUS_COLORS: Record<OrderStatus, string> = {
  pending: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  in_progress: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  completed: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  cancelled: 'bg-red-500/20 text-red-400 border-red-500/30',
};

export interface Portfolio {
  id: string;
  title: string;
  description: string;
  image_url: string | null;
  tech_stack: string[];
  project_url: string | null;
  created_at: string;
}

export interface Testimonial {
  id: string;
  client_id: string;
  order_id: string;
  rating: number;
  comment: string;
  created_at: string;
  // Joined fields
  profiles?: Profile;
}

export interface DashboardStats {
  totalOrders: number;
  totalRevenue: number;
  pendingOrders: number;
  completedOrders: number;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}
