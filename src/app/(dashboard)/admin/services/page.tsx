'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase';
import { formatCurrency } from '@/lib/utils';
import { SERVICE_CATEGORIES } from '@/types';
import type { Service, ServiceCategory } from '@/types';
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Loader2,
  Settings,
  Save,
} from 'lucide-react';

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    category: 'website' as ServiceCategory,
    is_active: true,
  });

  const supabase = createClient();

  useEffect(() => {
    fetchServices();
  }, []);

  async function fetchServices() {
    setLoading(true);
    if (!supabase) {
      setLoading(false);
      return;
    }
    const { data } = await supabase
      .from('services')
      .select('*')
      .order('created_at', { ascending: true });
    setServices((data as Service[]) || []);
    setLoading(false);
  }

  function resetForm() {
    setFormData({
      title: '',
      description: '',
      price: '',
      category: 'website',
      is_active: true,
    });
    setEditingId(null);
    setShowForm(false);
  }

  function startEdit(service: Service) {
    setFormData({
      title: service.title,
      description: service.description,
      price: String(service.price),
      category: service.category,
      is_active: service.is_active,
    });
    setEditingId(service.id);
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setSaving(true);

    const payload = {
      title: formData.title,
      description: formData.description,
      price: parseInt(formData.price) || 0,
      category: formData.category,
      is_active: formData.is_active,
    };

    if (editingId) {
      await supabase.from('services').update(payload).eq('id', editingId);
    } else {
      await supabase.from('services').insert(payload);
    }

    await fetchServices();
    resetForm();
    setSaving(false);
  }

  async function handleDelete(id: string) {
    if (!confirm('Yakin ingin menghapus layanan ini?')) return;
    if (!supabase) return;
    await supabase.from('services').delete().eq('id', id);
    setServices((prev) => prev.filter((s) => s.id !== id));
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Kelola Layanan</h1>
          <p className="text-muted text-sm mt-1">
            Tambah, edit, atau hapus layanan yang ditawarkan.
          </p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="btn-primary"
        >
          <Plus className="w-5 h-5" />
          Tambah Layanan
        </button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="bg-card rounded-2xl border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold">
              {editingId ? 'Edit Layanan' : 'Tambah Layanan Baru'}
            </h2>
            <button
              onClick={resetForm}
              className="text-muted hover:text-foreground"
              aria-label="Tutup form"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="service-title" className="form-label">
                  Nama Layanan
                </label>
                <input
                  id="service-title"
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="form-input"
                  placeholder="Contoh: Pembuatan Website"
                />
              </div>
              <div>
                <label htmlFor="service-category" className="form-label">
                  Kategori
                </label>
                <select
                  id="service-category"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      category: e.target.value as ServiceCategory,
                    })
                  }
                  className="form-input"
                >
                  {Object.entries(SERVICE_CATEGORIES).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="service-desc" className="form-label">
                Deskripsi
              </label>
              <textarea
                id="service-desc"
                required
                rows={3}
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="form-input resize-none"
                placeholder="Deskripsi lengkap layanan..."
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="service-price" className="form-label">
                  Harga (Rp)
                </label>
                <input
                  id="service-price"
                  type="number"
                  required
                  min="0"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                  className="form-input"
                  placeholder="3500000"
                />
              </div>
              <div className="flex items-end">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.is_active}
                    onChange={(e) =>
                      setFormData({ ...formData, is_active: e.target.checked })
                    }
                    className="w-5 h-5 rounded border-border text-primary focus:ring-primary"
                  />
                  <span className="text-sm font-medium">Aktif</span>
                </label>
              </div>
            </div>

            <div className="flex gap-3 justify-end">
              <button
                type="button"
                onClick={resetForm}
                className="btn-secondary !py-2.5"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="btn-primary !py-2.5"
              >
                {saving ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Menyimpan...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    {editingId ? 'Simpan Perubahan' : 'Tambah Layanan'}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Services List */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        {loading ? (
          <div className="p-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 shimmer rounded mb-3" />
            ))}
          </div>
        ) : services.length === 0 ? (
          <div className="p-12 text-center">
            <Settings className="w-12 h-12 text-muted/30 mx-auto mb-3" />
            <p className="text-muted">Belum ada layanan.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Layanan</th>
                  <th>Kategori</th>
                  <th>Harga</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {services.map((service) => (
                  <tr key={service.id}>
                    <td>
                      <div>
                        <div className="font-medium">{service.title}</div>
                        <div className="text-muted text-xs mt-1 max-w-[300px] truncate">
                          {service.description}
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary-light">
                        {SERVICE_CATEGORIES[service.category]}
                      </span>
                    </td>
                    <td className="font-medium whitespace-nowrap">
                      {formatCurrency(service.price)}
                    </td>
                    <td>
                      <span
                        className={`status-badge ${
                          service.is_active
                            ? 'bg-success/20 text-success border-success/30'
                            : 'bg-muted/20 text-muted border-muted/30'
                        }`}
                      >
                        {service.is_active ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => startEdit(service)}
                          className="p-2 rounded-lg text-muted hover:text-primary-light hover:bg-primary/10 transition-all"
                          aria-label="Edit layanan"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(service.id)}
                          className="p-2 rounded-lg text-muted hover:text-danger hover:bg-danger/10 transition-all"
                          aria-label="Hapus layanan"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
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
