'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase';
import { formatCurrency, formatDate } from '@/lib/utils';
import {
  ORDER_STATUS_LABELS,
  ORDER_STATUS_COLORS,
} from '@/types';
import type { Order, OrderStatus } from '@/types';
import { ShoppingBag, Filter, ChevronDown, Loader2 } from 'lucide-react';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');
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
    const { data } = await supabase
      .from('orders')
      .select('*, profiles(full_name, email), services(title)')
      .order('created_at', { ascending: false });

    setOrders((data as Order[]) || []);
    setLoading(false);
  }

  async function updateStatus(orderId: string, newStatus: OrderStatus) {
    setUpdatingId(orderId);
    await supabase
      .from('orders')
      .update({ status: newStatus })
      .eq('id', orderId);

    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, status: newStatus } : o
      )
    );
    setUpdatingId(null);
  }

  const filteredOrders =
    filterStatus === 'all'
      ? orders
      : orders.filter((o) => o.status === filterStatus);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Kelola Pesanan</h1>
          <p className="text-muted text-sm mt-1">
            Lihat dan update status semua pesanan masuk.
          </p>
        </div>

        {/* Filter */}
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-muted" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="form-input !w-auto !py-2 text-sm"
            id="filter-status"
          >
            <option value="all">Semua Status</option>
            {Object.entries(ORDER_STATUS_LABELS).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        {loading ? (
          <div className="p-8">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-16 shimmer rounded mb-3" />
            ))}
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="p-12 text-center">
            <ShoppingBag className="w-12 h-12 text-muted/30 mx-auto mb-3" />
            <p className="text-muted">Tidak ada pesanan ditemukan.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Klien</th>
                  <th>Email</th>
                  <th>Layanan</th>
                  <th>Catatan</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Tanggal</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="font-medium whitespace-nowrap">
                      {(order as any).profiles?.full_name || '-'}
                    </td>
                    <td className="text-muted text-sm">
                      {(order as any).profiles?.email || '-'}
                    </td>
                    <td className="whitespace-nowrap">
                      {(order as any).services?.title || '-'}
                    </td>
                    <td className="text-muted text-sm max-w-[200px] truncate">
                      {order.notes || '-'}
                    </td>
                    <td className="font-medium whitespace-nowrap">
                      {formatCurrency(order.total_price)}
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
                    <td className="text-muted text-sm whitespace-nowrap">
                      {formatDate(order.created_at)}
                    </td>
                    <td>
                      <div className="relative">
                        {updatingId === order.id ? (
                          <Loader2 className="w-4 h-4 animate-spin text-primary" />
                        ) : (
                          <select
                            value={order.status}
                            onChange={(e) =>
                              updateStatus(
                                order.id,
                                e.target.value as OrderStatus
                              )
                            }
                            className="form-input !py-1.5 !px-3 !text-xs !w-auto min-w-[130px]"
                          >
                            {Object.entries(ORDER_STATUS_LABELS).map(
                              ([key, label]) => (
                                <option key={key} value={key}>
                                  {label}
                                </option>
                              )
                            )}
                          </select>
                        )}
                      </div>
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
