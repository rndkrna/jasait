'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ShoppingBag,
  DollarSign,
  Clock,
  CheckCircle2,
  ArrowUpRight,
  TrendingUp,
} from 'lucide-react';
import { createClient } from '@/lib/supabase';
import { formatCurrency, formatDate } from '@/lib/utils';
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '@/types';
import type { Order, DashboardStats } from '@/types';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    completedOrders: 0,
  });
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchData() {
      if (!supabase) {
        setLoading(false);
        return;
      }
      // Fetch all orders
      const { data: orders } = await supabase
        .from('orders')
        .select('*, profiles(full_name, email), services(title)')
        .order('created_at', { ascending: false });

      if (orders) {
        const allOrders = orders as Order[];
        setStats({
          totalOrders: allOrders.length,
          totalRevenue: allOrders
            .filter((o) => o.status === 'completed')
            .reduce((sum, o) => sum + o.total_price, 0),
          pendingOrders: allOrders.filter((o) => o.status === 'pending').length,
          completedOrders: allOrders.filter((o) => o.status === 'completed')
            .length,
        });
        setRecentOrders(allOrders.slice(0, 5));
      }
      setLoading(false);
    }
    fetchData();
  }, [supabase]);

  const statCards = [
    {
      label: 'Total Pesanan',
      value: stats.totalOrders,
      icon: ShoppingBag,
      color: 'text-primary-light',
      bg: 'bg-primary/10',
    },
    {
      label: 'Total Revenue',
      value: formatCurrency(stats.totalRevenue),
      icon: DollarSign,
      color: 'text-success',
      bg: 'bg-success/10',
    },
    {
      label: 'Menunggu',
      value: stats.pendingOrders,
      icon: Clock,
      color: 'text-warning',
      bg: 'bg-warning/10',
    },
    {
      label: 'Selesai',
      value: stats.completedOrders,
      icon: CheckCircle2,
      color: 'text-accent',
      bg: 'bg-accent/10',
    },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="bg-card rounded-2xl border border-border p-6"
            >
              <div className="h-4 w-24 shimmer rounded mb-4" />
              <div className="h-8 w-20 shimmer rounded" />
            </div>
          ))}
        </div>
        <div className="bg-card rounded-2xl border border-border p-6">
          <div className="h-6 w-48 shimmer rounded mb-6" />
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 shimmer rounded mb-3" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Dashboard Admin</h1>
        <p className="text-muted text-sm mt-1">
          Kelola pesanan, layanan, dan pantau statistik bisnis Anda.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="bg-card rounded-2xl border border-border p-6 hover-card"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted">{card.label}</span>
              <div
                className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center`}
              >
                <card.icon className={`w-5 h-5 ${card.color}`} />
              </div>
            </div>
            <div className="text-2xl font-bold">{card.value}</div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-card rounded-2xl border border-border">
        <div className="p-6 border-b border-border flex items-center justify-between">
          <h2 className="text-lg font-bold">Pesanan Terbaru</h2>
          <Link
            href="/admin/orders"
            className="flex items-center gap-1 text-sm text-primary-light hover:text-accent transition-colors"
          >
            Lihat Semua
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <div className="p-12 text-center">
            <ShoppingBag className="w-12 h-12 text-muted/30 mx-auto mb-3" />
            <p className="text-muted">Belum ada pesanan.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Klien</th>
                  <th>Layanan</th>
                  <th>Status</th>
                  <th>Total</th>
                  <th>Tanggal</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="font-medium">
                      {(order as any).profiles?.full_name || '-'}
                    </td>
                    <td className="text-muted">
                      {(order as any).services?.title || '-'}
                    </td>
                    <td>
                      <span
                        className={`status-badge ${
                          ORDER_STATUS_COLORS[
                            order.status as keyof typeof ORDER_STATUS_COLORS
                          ]
                        }`}
                      >
                        {
                          ORDER_STATUS_LABELS[
                            order.status as keyof typeof ORDER_STATUS_LABELS
                          ]
                        }
                      </span>
                    </td>
                    <td className="font-medium">
                      {formatCurrency(order.total_price)}
                    </td>
                    <td className="text-muted text-sm">
                      {formatDate(order.created_at)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
