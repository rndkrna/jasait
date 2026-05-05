'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Send, Loader2 } from 'lucide-react';
import { createClient } from '@/lib/supabase';
import { SERVICE_CATEGORIES } from '@/types';
import type { Service } from '@/types';

interface OrderFormProps {
  preselectedServiceId?: string;
}

export default function OrderForm({ preselectedServiceId }: OrderFormProps) {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    service_id: preselectedServiceId || '',
    notes: '',
  });

  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    async function fetchServices() {
      if (!supabase) return;
      const { data } = await supabase
        .from('services')
        .select('*')
        .eq('is_active', true)
        .order('title');
      if (data) setServices(data as Service[]);
    }
    fetchServices();
  }, [supabase]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      setError('Database tidak terkonfigurasi.');
      return;
    }
    setLoading(true);
    setError('');

    const {
      data: { session },
    } = await supabase.auth.getSession();
    const user = session?.user;

    if (!user) {
      router.push('/login?redirect=/client/orders');
      return;
    }

    const selectedService = services.find((s) => s.id === formData.service_id);

    const { error: insertError } = await supabase.from('orders').insert({
      client_id: user.id,
      service_id: formData.service_id,
      notes: formData.notes,
      total_price: selectedService?.price || 0,
      status: 'pending',
    });

    if (insertError) {
      setError('Gagal membuat pesanan. Silakan coba lagi.');
      setLoading(false);
      return;
    }

    setSuccess(true);
    setLoading(false);
    setFormData({ service_id: '', notes: '' });
    setTimeout(() => {
      router.push('/client/orders');
    }, 2000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="order-service" className="form-label">
          Pilih Layanan *
        </label>
        <select
          id="order-service"
          required
          value={formData.service_id}
          onChange={(e) =>
            setFormData({ ...formData, service_id: e.target.value })
          }
          className="form-input"
        >
          <option value="">-- Pilih layanan --</option>
          {services.map((service) => (
            <option key={service.id} value={service.id}>
              {service.title} — Rp{' '}
              {service.price.toLocaleString('id-ID')}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="order-notes" className="form-label">
          Deskripsi Kebutuhan *
        </label>
        <textarea
          id="order-notes"
          required
          rows={5}
          value={formData.notes}
          onChange={(e) =>
            setFormData({ ...formData, notes: e.target.value })
          }
          placeholder="Jelaskan kebutuhan proyek Anda secara detail (fitur yang diinginkan, referensi, deadline, dll.)"
          className="form-input resize-none"
        />
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-danger/10 border border-danger/30 text-danger text-sm">
          {error}
        </div>
      )}

      {success && (
        <div className="p-4 rounded-xl bg-success/10 border border-success/30 text-success text-sm">
          ✓ Pesanan berhasil dibuat! Mengalihkan ke halaman pesanan...
        </div>
      )}

      <button
        type="submit"
        disabled={loading || success}
        className="btn-primary w-full justify-center !py-4"
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Memproses...
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            Buat Pesanan
          </>
        )}
      </button>
    </form>
  );
}
