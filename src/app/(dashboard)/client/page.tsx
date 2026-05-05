'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ShoppingBag,
  Clock,
  CheckCircle2,
  ArrowUpRight,
  Plus,
} from 'lucide-react';
import { createClient } from '@/lib/supabase';
import { formatCurrency, formatDate } from '@/lib/utils';
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '@/types';
import type { Order } from '@/types';

export default function ClientDashboardPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchOrders() {
      if (!supabase) {
        setLoading(false);
        return;
      }
      const {
        data: { session },
      } = await supabase.auth.getSession();
      const user = session?.user;

      if (user) {
        const { data } = await supabase
          .from('orders')
          .select('*, services(title)')
          .eq('client_id', user.id)
          .order('created_at', { ascending: false });

        setOrders((data as Order[]) || []);
      }
      setLoading(false);
    }
    fetchOrders();
  }, [supabase]);

  const pending = orders.filter((o) => o.status === 'pending').length;
  const inProgress = orders.filter((o) => o.status === 'in_progress').length;
  const completed = orders.filter((o) => o.status === 'completed').length;

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-card rounded-2xl border border-border p-6">
              <div className="h-4 w-24 shimmer rounded mb-4" />
              <div className="h-8 w-12 shimmer rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Dashboard Saya</h1>
          <p className="text-muted text-sm mt-1">
            Pantau status pesanan dan buat pesanan baru.
          </p>
        </div>
        <Link href="/client/orders" className="btn-primary">
          <Plus className="w-5 h-5" />
          Buat Pesanan
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          {
            label: 'Menunggu',
            value: pending,
            icon: Clock,
            color: 'text-warning',
            bg: 'bg-warning/10',
          },
          {
            label: 'Dikerjakan',
            value: inProgress,
            icon: ShoppingBag,
            color: 'text-primary-light',
            bg: 'bg-primary/10',
          },
          {
            label: 'Selesai',
            value: completed,
            icon: CheckCircle2,
            color: 'text-success',
            bg: 'bg-success/10',
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-card rounded-2xl border border-border p-6 hover-card"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted">{stat.label}</span>
              <div
                className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}
              >
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
            </div>
            <div className="text-3xl font-bold">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-card rounded-2xl border border-border">
        <div className="p-6 border-b border-border flex items-center justify-between">
          <h2 className="text-lg font-bold">Pesanan Terbaru</h2>
          <Link
            href="/client/orders"
            className="flex items-center gap-1 text-sm text-primary-light hover:text-accent transition-colors"
          >
            Lihat Semua
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="p-12 text-center">
            <ShoppingBag className="w-12 h-12 text-muted/30 mx-auto mb-3" />
            <p className="text-muted mb-4">Anda belum memiliki pesanan.</p>
            <Link href="/client/orders" className="btn-primary">
              <Plus className="w-4 h-4" />
              Buat Pesanan Pertama
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Layanan</th>
                  <th>Status</th>
                  <th>Total</th>
                  <th>Tanggal</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 5).map((order) => (
                  <tr key={order.id}>
                    <td className="font-medium">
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
