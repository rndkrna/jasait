'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase';
import { formatCurrency, formatDate } from '@/lib/utils';
import {
  ORDER_STATUS_LABELS,
  ORDER_STATUS_COLORS,
} from '@/types';
import type { Order } from '@/types';
import { ShoppingBag, Plus, X } from 'lucide-react';
import OrderForm from '@/components/forms/OrderForm';

export default function ClientOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    setLoading(true);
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

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Pesanan Saya</h1>
          <p className="text-muted text-sm mt-1">
            Kelola dan pantau semua pesanan Anda.
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-primary"
        >
          {showForm ? (
            <>
              <X className="w-5 h-5" />
              Tutup Form
            </>
          ) : (
            <>
              <Plus className="w-5 h-5" />
              Buat Pesanan
            </>
          )}
        </button>
      </div>

      {/* Order Form */}
      {showForm && (
        <div className="bg-card rounded-2xl border border-border p-6">
          <h2 className="text-lg font-bold mb-6">Buat Pesanan Baru</h2>
          <OrderForm />
        </div>
      )}

      {/* Orders List */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        {loading ? (
          <div className="p-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 shimmer rounded mb-3" />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="p-12 text-center">
            <ShoppingBag className="w-12 h-12 text-muted/30 mx-auto mb-3" />
            <p className="text-muted mb-4">Anda belum memiliki pesanan.</p>
            <button
              onClick={() => setShowForm(true)}
              className="btn-primary"
            >
              <Plus className="w-4 h-4" />
              Buat Pesanan Pertama
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Layanan</th>
                  <th>Catatan</th>
                  <th>Status</th>
                  <th>Total</th>
                  <th>Tanggal</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td className="font-medium whitespace-nowrap">
                      {(order as any).services?.title || '-'}
                    </td>
                    <td className="text-muted text-sm max-w-[250px] truncate">
                      {order.notes || '-'}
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
                    <td className="font-medium whitespace-nowrap">
                      {formatCurrency(order.total_price)}
                    </td>
                    <td className="text-muted text-sm whitespace-nowrap">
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
