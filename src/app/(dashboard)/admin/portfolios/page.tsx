'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase';
import type { Portfolio } from '@/types';
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Loader2,
  FolderDot,
  Save,
} from 'lucide-react';

export default function AdminPortfoliosPage() {
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  
  // Tech stack is handled as a comma-separated string in the form
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tech_stack: '',
    project_url: '',
    image_url: '',
  });

  const supabase = createClient();

  useEffect(() => {
    fetchPortfolios();
  }, []);

  async function fetchPortfolios() {
    setLoading(true);
    if (!supabase) {
      setLoading(false);
      return;
    }
    const { data } = await supabase
      .from('portfolios')
      .select('*')
      .order('created_at', { ascending: false });
    setPortfolios((data as Portfolio[]) || []);
    setLoading(false);
  }

  function resetForm() {
    setFormData({
      title: '',
      description: '',
      tech_stack: '',
      project_url: '',
      image_url: '',
    });
    setEditingId(null);
    setShowForm(false);
  }

  function startEdit(portfolio: Portfolio) {
    setFormData({
      title: portfolio.title,
      description: portfolio.description,
      tech_stack: portfolio.tech_stack?.join(', ') || '',
      project_url: portfolio.project_url || '',
      image_url: portfolio.image_url || '',
    });
    setEditingId(portfolio.id);
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setSaving(true);

    const stackArray = formData.tech_stack
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const payload = {
      title: formData.title,
      description: formData.description,
      tech_stack: stackArray,
      project_url: formData.project_url || null,
      image_url: formData.image_url || null,
    };

    if (editingId) {
      await supabase.from('portfolios').update(payload).eq('id', editingId);
    } else {
      await supabase.from('portfolios').insert(payload);
    }

    await fetchPortfolios();
    resetForm();
    setSaving(false);
  }

  async function handleDelete(id: string) {
    if (!confirm('Yakin ingin menghapus portofolio ini?')) return;
    if (!supabase) return;
    await supabase.from('portfolios').delete().eq('id', id);
    setPortfolios((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Kelola Portofolio</h1>
          <p className="text-muted text-sm mt-1">
            Tambah, edit, atau hapus proyek portofolio Anda.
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
          Tambah Portofolio
        </button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="bg-card rounded-2xl border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold">
              {editingId ? 'Edit Portofolio' : 'Tambah Portofolio Baru'}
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
                <label htmlFor="portfolio-title" className="form-label">
                  Nama Proyek
                </label>
                <input
                  id="portfolio-title"
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="form-input"
                  placeholder="Contoh: Website E-Commerce"
                />
              </div>
              <div>
                <label htmlFor="portfolio-url" className="form-label">
                  URL Proyek (Opsional)
                </label>
                <input
                  id="portfolio-url"
                  type="url"
                  value={formData.project_url}
                  onChange={(e) =>
                    setFormData({ ...formData, project_url: e.target.value })
                  }
                  className="form-input"
                  placeholder="https://..."
                />
              </div>
            </div>

            <div>
              <label htmlFor="portfolio-desc" className="form-label">
                Deskripsi Proyek
              </label>
              <textarea
                id="portfolio-desc"
                required
                rows={3}
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="form-input resize-none"
                placeholder="Deskripsi singkat mengenai proyek ini..."
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="portfolio-stack" className="form-label">
                  Teknologi (Pisahkan dengan koma)
                </label>
                <input
                  id="portfolio-stack"
                  type="text"
                  value={formData.tech_stack}
                  onChange={(e) =>
                    setFormData({ ...formData, tech_stack: e.target.value })
                  }
                  className="form-input"
                  placeholder="React, Node.js, Tailwind..."
                />
              </div>
              <div>
                <label htmlFor="portfolio-image" className="form-label">
                  URL Gambar (Opsional)
                </label>
                <input
                  id="portfolio-image"
                  type="url"
                  value={formData.image_url}
                  onChange={(e) =>
                    setFormData({ ...formData, image_url: e.target.value })
                  }
                  className="form-input"
                  placeholder="https://..."
                />
              </div>
            </div>

            <div className="flex gap-3 justify-end pt-4 border-t border-border mt-6">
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
                    {editingId ? 'Simpan Perubahan' : 'Tambah Portofolio'}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Portfolios List */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        {loading ? (
          <div className="p-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 shimmer rounded mb-3" />
            ))}
          </div>
        ) : portfolios.length === 0 ? (
          <div className="p-12 text-center">
            <FolderDot className="w-12 h-12 text-muted/30 mx-auto mb-3" />
            <p className="text-muted">Belum ada portofolio.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Proyek</th>
                  <th>Teknologi</th>
                  <th>URL</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {portfolios.map((portfolio) => (
                  <tr key={portfolio.id}>
                    <td>
                      <div>
                        <div className="font-medium">{portfolio.title}</div>
                        <div className="text-muted text-xs mt-1 max-w-[300px] truncate">
                          {portfolio.description}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="flex flex-wrap gap-1">
                        {portfolio.tech_stack && portfolio.tech_stack.length > 0 ? (
                          portfolio.tech_stack.map((tech, i) => (
                            <span key={i} className="px-2 py-0.5 text-[10px] font-medium rounded bg-border text-muted-foreground">
                              {tech}
                            </span>
                          ))
                        ) : (
                          <span className="text-muted text-xs">-</span>
                        )}
                      </div>
                    </td>
                    <td>
                      {portfolio.project_url ? (
                        <a 
                          href={portfolio.project_url} 
                          target="_blank" 
                          rel="noreferrer"
                          className="text-primary-light hover:underline text-sm"
                        >
                          Kunjungi
                        </a>
                      ) : (
                        <span className="text-muted text-sm">-</span>
                      )}
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => startEdit(portfolio)}
                          className="p-2 rounded-lg text-muted hover:text-primary-light hover:bg-primary/10 transition-all"
                          aria-label="Edit portofolio"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(portfolio.id)}
                          className="p-2 rounded-lg text-muted hover:text-danger hover:bg-danger/10 transition-all"
                          aria-label="Hapus portofolio"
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
