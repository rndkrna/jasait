import { Suspense } from 'react';
import { ExternalLink, Layers } from 'lucide-react';
import { createServerSupabaseClient, isSupabaseConfigured } from '@/lib/supabase-server';
import type { Portfolio } from '@/types';

async function PortfolioGrid() {
  let portfolios: Portfolio[] | null = null;

  if (isSupabaseConfigured()) {
    try {
      const supabase = await createServerSupabaseClient();
      const { data } = await supabase
        .from('portfolios')
        .select('*')
        .order('created_at', { ascending: false });
      portfolios = data as Portfolio[];
    } catch {
      portfolios = null;
    }
  }

  const fallback: Portfolio[] = [
    {
      id: '1',
      title: 'E-Commerce Fashion Store',
      description: 'Platform e-commerce fashion dengan fitur AR try-on, rekomendasi AI, dan sistem pembayaran terintegrasi.',
      tech_stack: ['Next.js', 'TypeScript', 'Supabase', 'Stripe'],
      project_url: '#',
      image_url: null,
      created_at: new Date().toISOString(),
    },
    {
      id: '2',
      title: 'Sistem Manajemen Rumah Sakit',
      description: 'Aplikasi web manajemen rumah sakit lengkap: antrian pasien, rekam medis, jadwal dokter, dan billing.',
      tech_stack: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
      project_url: '#',
      image_url: null,
      created_at: new Date().toISOString(),
    },
    {
      id: '3',
      title: 'Aplikasi Delivery Food',
      description: 'Aplikasi delivery makanan dengan real-time tracking, sistem rating, dan integrasi payment gateway.',
      tech_stack: ['React Native', 'Firebase', 'Google Maps API'],
      project_url: '#',
      image_url: null,
      created_at: new Date().toISOString(),
    },
  ];

  const items = (portfolios as Portfolio[])?.length ? (portfolios as Portfolio[]) : fallback;

  const gradients = [
    'from-purple-600/30 via-blue-600/20 to-cyan-600/30',
    'from-amber-600/30 via-orange-600/20 to-red-600/30',
    'from-emerald-600/30 via-teal-600/20 to-cyan-600/30',
    'from-pink-600/30 via-rose-600/20 to-red-600/30',
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item, index) => (
        <div
          key={item.id}
          className="group bg-card rounded-2xl border border-border overflow-hidden hover-card"
        >
          <div
            className={`h-52 bg-gradient-to-br ${gradients[index % gradients.length]} flex items-center justify-center relative overflow-hidden`}
          >
            {item.image_url ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={item.image_url}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div className="text-7xl font-black text-white/10 select-none">
                {String(index + 1).padStart(2, '0')}
              </div>
            )}
            {item.project_url && (
              <a
                href={item.project_url}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-4 right-4 w-10 h-10 rounded-xl glass flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-primary/20"
                aria-label="Lihat proyek"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>

          <div className="p-6">
            <h3 className="text-lg font-bold mb-2 group-hover:text-primary-light transition-colors">
              {item.title}
            </h3>
            <p className="text-muted text-sm leading-relaxed mb-4">
              {item.description}
            </p>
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
  );
}

export default function PortfolioPage() {
  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            <Layers className="w-4 h-4" />
            Portofolio
          </div>
          <h1 className="section-title mb-4">
            Proyek <span className="gradient-text">Kami</span>
          </h1>
          <p className="section-subtitle">
            Lihat koleksi proyek terbaik yang telah kami selesaikan untuk
            klien-klien kami.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-card rounded-2xl border border-border overflow-hidden">
                  <div className="h-52 shimmer" />
                  <div className="p-6">
                    <div className="h-5 w-3/4 shimmer rounded mb-3" />
                    <div className="h-4 w-full shimmer rounded mb-2" />
                    <div className="h-4 w-2/3 shimmer rounded" />
                  </div>
                </div>
              ))}
            </div>
          }
        >
          <PortfolioGrid />
        </Suspense>
      </div>
    </div>
  );
}
