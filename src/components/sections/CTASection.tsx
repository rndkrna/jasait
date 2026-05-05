import Link from 'next/link';
import { ArrowRight, Rocket } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
      <div className="absolute inset-0 bg-grid opacity-30" />

      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/10 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary-light text-sm font-medium mb-8">
          <Rocket className="w-4 h-4" />
          Mulai Sekarang
        </div>

        <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-6">
          Siap Memulai Proyek
          <br />
          <span className="gradient-text">Digital Anda?</span>
        </h2>

        <p className="text-lg text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
          Konsultasikan kebutuhan Anda secara gratis. Tim kami siap membantu
          mewujudkan solusi teknologi terbaik untuk bisnis Anda.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/contact" className="btn-primary text-base !py-4 !px-8">
            Hubungi Kami Sekarang
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link href="/services" className="btn-secondary text-base !py-4 !px-8">
            Lihat Layanan
          </Link>
        </div>
      </div>
    </section>
  );
}
