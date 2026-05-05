import Link from 'next/link';
import { ArrowRight, ExternalLink, Layers } from 'lucide-react';
import { createServerSupabaseClient, isSupabaseConfigured } from '@/lib/supabase-server';
import type { Portfolio } from '@/types';

export default async function PortfolioSection() {
  let portfolios: Portfolio[] | null = null;

  if (isSupabaseConfigured()) {
    try {
      const supabase = await createServerSupabaseClient();
      const { data } = await supabase
        .from('portfolios')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(3);
      portfolios = data as Portfolio[];
    } catch {
      portfolios = null;
    }
  }

  const fallback = [
    {
      id: '1',
      title: 'E-Commerce Fashion Store',
      description: 'Platform e-commerce fashion dengan fitur AR try-on dan rekomendasi AI.',
      tech_stack: ['Next.js', 'TypeScript', 'Supabase'],
      project_url: '#',
      image_url: null,
      created_at: new Date().toISOString(),
    },
    {
      id: '2',
      title: 'Sistem Manajemen RS',
      description: 'Aplikasi web manajemen rumah sakit lengkap: antrian, rekam medis, billing.',
      tech_stack: ['React', 'Node.js', 'PostgreSQL'],
      project_url: '#',
      image_url: null,
      created_at: new Date().toISOString(),
    },
    {
      id: '3',
      title: 'Aplikasi Delivery Food',
      description: 'Aplikasi delivery makanan dengan real-time tracking dan payment gateway.',
      tech_stack: ['React Native', 'Firebase', 'Google Maps'],
      project_url: '#',
      image_url: null,
      created_at: new Date().toISOString(),
    },
  ];

  const items = (portfolios as Portfolio[])?.length ? portfolios as Portfolio[] : fallback;

  const gradients = [
    'from-purple-600/20 via-blue-600/20 to-cyan-600/20',
    'from-amber-600/20 via-orange-600/20 to-red-600/20',
    'from-emerald-600/20 via-teal-600/20 to-cyan-600/20',
  ];

  return (
    <section className="relative py-24 sm:py-32 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            <Layers className="w-4 h-4" />
            Portofolio
          </div>
          <h2 className="section-title mb-4">
            Proyek <span className="gradient-text">Terbaru</span> Kami
          </h2>
          <p className="section-subtitle">
            Hasil karya terbaik kami yang telah membantu bisnis klien berkembang
            di era digital.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <div
              key={item.id}
              className="group bg-card rounded-2xl border border-border overflow-hidden hover-card"
            >
              {/* Image placeholder */}
              <div
                className={`h-48 bg-gradient-to-br ${gradients[index % gradients.length]} flex items-center justify-center relative overflow-hidden`}
              >
                {item.image_url ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-6xl font-black text-white/10 select-none">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                )}
                {item.project_url && (
                  <a
                    href={item.project_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-4 right-4 w-9 h-9 rounded-lg glass flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-primary/20"
                    aria-label="Kunjungi proyek"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-bold mb-2 group-hover:text-primary-light transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed mb-4 line-clamp-2">
                  {item.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {item.tech_stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-border/50 text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-12">
          <Link href="/portfolio" className="btn-secondary">
            Lihat Semua Proyek
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
