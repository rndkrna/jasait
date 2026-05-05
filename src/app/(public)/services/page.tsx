'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Globe,
  Smartphone,
  Palette,
  MessageSquare,
  ArrowRight,
  Filter,
  Search,
} from 'lucide-react';
import { createClient } from '@/lib/supabase';
import { formatCurrency } from '@/lib/utils';
import { SERVICE_CATEGORIES } from '@/types';
import type { Service, ServiceCategory } from '@/types';

const categoryIcons: Record<string, React.ReactNode> = {
  website: <Globe className="w-6 h-6" />,
  mobile: <Smartphone className="w-6 h-6" />,
  ui_ux: <Palette className="w-6 h-6" />,
  consulting: <MessageSquare className="w-6 h-6" />,
  other: <Globe className="w-6 h-6" />,
};

const categoryGradients: Record<string, string> = {
  website: 'from-blue-500 to-cyan-400',
  mobile: 'from-purple-500 to-pink-400',
  ui_ux: 'from-amber-500 to-orange-400',
  consulting: 'from-emerald-500 to-teal-400',
  other: 'from-gray-500 to-gray-400',
};

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const supabase = createClient();

  useEffect(() => {
    async function fetchServices() {
      setLoading(true);

      if (!supabase) {
        setServices([]);
        setLoading(false);
        return;
      }

      let query = supabase
        .from('services')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: true });

      if (activeCategory !== 'all') {
        query = query.eq('category', activeCategory);
      }

      const { data } = await query;
      setServices((data as Service[]) || []);
      setLoading(false);
    }
    fetchServices();
  }, [activeCategory, supabase]);

  const filteredServices = services.filter((s) =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="section-title mb-4">
            Layanan <span className="gradient-text">Kami</span>
          </h1>
          <p className="section-subtitle">
            Pilih layanan yang sesuai dengan kebutuhan bisnis Anda. Kami
            menyediakan solusi teknologi terbaik dengan harga terjangkau.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input
              type="text"
              placeholder="Cari layanan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="form-input !pl-11"
              id="search-services"
            />
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <Filter className="w-4 h-4 text-muted shrink-0" />
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                activeCategory === 'all'
                  ? 'bg-primary text-white'
                  : 'bg-card border border-border text-muted hover:text-foreground'
              }`}
            >
              Semua
            </button>
            {Object.entries(SERVICE_CATEGORIES).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  activeCategory === key
                    ? 'bg-primary text-white'
                    : 'bg-card border border-border text-muted hover:text-foreground'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="bg-card rounded-2xl border border-border p-8"
              >
                <div className="w-14 h-14 rounded-2xl shimmer mb-6" />
                <div className="h-6 w-3/4 shimmer rounded mb-3" />
                <div className="h-4 w-full shimmer rounded mb-2" />
                <div className="h-4 w-2/3 shimmer rounded mb-6" />
                <div className="h-8 w-1/3 shimmer rounded" />
              </div>
            ))}
          </div>
        )}

        {/* Services Grid */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="group bg-card rounded-2xl border border-border p-8 hover-card"
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${
                    categoryGradients[service.category] ||
                    categoryGradients.other
                  } flex items-center justify-center text-white mb-6 transition-transform group-hover:scale-110`}
                >
                  {categoryIcons[service.category] || categoryIcons.other}
                </div>

                <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary-light text-xs font-medium mb-4">
                  {SERVICE_CATEGORIES[service.category as ServiceCategory]}
                </div>

                <h3 className="text-xl font-bold mb-3 group-hover:text-primary-light transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed mb-6 line-clamp-3">
                  {service.description}
                </p>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs text-muted">Mulai dari</span>
                    <div className="text-lg font-bold text-primary-light">
                      {formatCurrency(service.price)}
                    </div>
                  </div>
                  <Link
                    href="/contact"
                    className="flex items-center gap-1 text-sm font-medium text-white bg-primary px-4 py-2 rounded-lg hover:bg-primary-dark transition-all"
                  >
                    Pesan
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredServices.length === 0 && (
          <div className="text-center py-20">
            <div className="w-16 h-16 rounded-2xl bg-card border border-border flex items-center justify-center mx-auto mb-4">
              <Search className="w-6 h-6 text-muted" />
            </div>
            <h3 className="text-lg font-semibold mb-2">
              Layanan tidak ditemukan
            </h3>
            <p className="text-muted text-sm">
              Coba ubah filter atau kata kunci pencarian Anda.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
