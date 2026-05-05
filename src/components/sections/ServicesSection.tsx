import Link from 'next/link';
import { ArrowRight, Globe, Smartphone, Palette, MessageSquare } from 'lucide-react';
import { createServerSupabaseClient, isSupabaseConfigured } from '@/lib/supabase-server';
import { formatCurrency } from '@/lib/utils';
import type { Service } from '@/types';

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

export default async function ServicesSection() {
  let services: Service[] | null = null;

  if (isSupabaseConfigured()) {
    try {
      const supabase = await createServerSupabaseClient();
      const { data } = await supabase
        .from('services')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: true })
        .limit(3);
      services = data as Service[];
    } catch {
      services = null;
    }
  }

  return (
    <section className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary-light text-sm font-medium mb-6">
            <Globe className="w-4 h-4" />
            Layanan Kami
          </div>
          <h2 className="section-title mb-4">
            Solusi <span className="gradient-text">Digital</span> Lengkap
          </h2>
          <p className="section-subtitle">
            Dari konsep hingga peluncuran, kami menyediakan layanan IT
            komprehensif untuk memenuhi kebutuhan bisnis Anda.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(services as Service[])?.map((service, index) => (
            <div
              key={service.id}
              className="group relative bg-card rounded-2xl border border-border p-8 hover-card"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${
                  categoryGradients[service.category] || categoryGradients.other
                } flex items-center justify-center text-white mb-6 transition-transform group-hover:scale-110`}
              >
                {categoryIcons[service.category] || categoryIcons.other}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold mb-3 group-hover:text-primary-light transition-colors">
                {service.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed mb-6 line-clamp-3">
                {service.description}
              </p>

              {/* Price & CTA */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs text-muted">Mulai dari</span>
                  <div className="text-lg font-bold text-primary-light">
                    {formatCurrency(service.price)}
                  </div>
                </div>
                <Link
                  href={`/services`}
                  className="flex items-center gap-1 text-sm font-medium text-primary-light hover:text-accent transition-colors"
                >
                  Detail
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )) || (
            // Fallback cards when no data
            <>
              {[
                {
                  icon: <Globe className="w-6 h-6" />,
                  title: 'Pembuatan Website',
                  desc: 'Website profesional dengan desain modern dan responsif.',
                  price: 'Rp 3.500.000',
                  gradient: 'from-blue-500 to-cyan-400',
                },
                {
                  icon: <Smartphone className="w-6 h-6" />,
                  title: 'Aplikasi Mobile',
                  desc: 'Aplikasi mobile cross-platform untuk Android & iOS.',
                  price: 'Rp 15.000.000',
                  gradient: 'from-purple-500 to-pink-400',
                },
                {
                  icon: <Palette className="w-6 h-6" />,
                  title: 'Desain UI/UX',
                  desc: 'Desain antarmuka intuitif dengan prototype interaktif.',
                  price: 'Rp 5.000.000',
                  gradient: 'from-amber-500 to-orange-400',
                },
              ].map((s, i) => (
                <div
                  key={i}
                  className="group relative bg-card rounded-2xl border border-border p-8 hover-card"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.gradient} flex items-center justify-center text-white mb-6 transition-transform group-hover:scale-110`}
                  >
                    {s.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary-light transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed mb-6">
                    {s.desc}
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-muted">Mulai dari</span>
                      <div className="text-lg font-bold text-primary-light">
                        {s.price}
                      </div>
                    </div>
                    <Link
                      href="/services"
                      className="flex items-center gap-1 text-sm font-medium text-primary-light hover:text-accent transition-colors"
                    >
                      Detail
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {/* View All */}
        <div className="text-center mt-12">
          <Link href="/services" className="btn-secondary">
            Lihat Semua Layanan
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
