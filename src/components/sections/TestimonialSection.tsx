import { Star, Quote } from 'lucide-react';
import { createServerSupabaseClient, isSupabaseConfigured } from '@/lib/supabase-server';
import { getInitials } from '@/lib/utils';
import type { Testimonial } from '@/types';

export default async function TestimonialSection() {
  let testimonials: any[] | null = null;

  if (isSupabaseConfigured()) {
    try {
      const supabase = await createServerSupabaseClient();
      const { data } = await supabase
        .from('testimonials')
        .select('*, profiles(full_name, avatar_url)')
        .order('created_at', { ascending: false })
        .limit(3);
      testimonials = data;
    } catch {
      testimonials = null;
    }
  }

  const fallback: any[] = [
    {
      id: '1',
      client_id: '1',
      order_id: '1',
      rating: 5,
      comment:
        'Tim TechCraft sangat profesional! Website yang mereka buat untuk bisnis kami meningkatkan konversi sebesar 40%. Sangat merekomendasikan!',
      created_at: new Date().toISOString(),
      profiles: { full_name: 'Ahmad Ridwan', avatar_url: null },
    },
    {
      id: '2',
      client_id: '2',
      order_id: '2',
      rating: 5,
      comment:
        'Desain UI/UX yang diberikan sangat intuitif dan modern. Proses kerjanya sangat terorganisir dan tepat waktu.',
      created_at: new Date().toISOString(),
      profiles: { full_name: 'Sarah Putri', avatar_url: null },
    },
    {
      id: '3',
      client_id: '3',
      order_id: '3',
      rating: 4,
      comment:
        'Aplikasi mobile yang dibuat berjalan sangat smooth. Tim responsive terhadap revisi dan sangat kooperatif.',
      created_at: new Date().toISOString(),
      profiles: { full_name: 'Budi Santoso', avatar_url: null },
    },
  ];

  const items = (testimonials as typeof fallback)?.length
    ? (testimonials as typeof fallback)
    : fallback;

  return (
    <section className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-warning/10 text-warning text-sm font-medium mb-6">
            <Star className="w-4 h-4" />
            Testimonial
          </div>
          <h2 className="section-title mb-4">
            Apa Kata <span className="gradient-text">Klien</span> Kami
          </h2>
          <p className="section-subtitle">
            Kepuasan klien adalah prioritas utama kami. Berikut testimoni dari
            beberapa klien yang telah bekerja sama dengan kami.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <div
              key={item.id}
              className="group bg-card rounded-2xl border border-border p-8 hover-card relative"
            >
              {/* Quote icon */}
              <Quote className="w-10 h-10 text-primary/20 mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < item.rating
                        ? 'text-warning fill-warning'
                        : 'text-border'
                    }`}
                  />
                ))}
              </div>

              {/* Comment */}
              <p className="text-foreground/80 text-sm leading-relaxed mb-6">
                &ldquo;{item.comment}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-sm font-bold">
                  {getInitials(item.profiles?.full_name || 'U')}
                </div>
                <div>
                  <div className="font-semibold text-sm">
                    {item.profiles?.full_name || 'Anonim'}
                  </div>
                  <div className="text-xs text-muted">Klien</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
