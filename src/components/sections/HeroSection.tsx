import Link from 'next/link';
import { ArrowRight, Sparkles, Zap, Shield } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0" style={{ background: 'var(--gradient-hero)' }} />
      <div className="absolute inset-0 bg-grid opacity-40" />

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-[120px] animate-float" />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px]"
        style={{ animationDelay: '1.5s', animation: 'float 4s ease-in-out infinite' }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 text-sm">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-muted">Tim Mahasiswa IT Profesional</span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight mb-6">
            Wujudkan Ide
            <br />
            <span className="gradient-text">Digital Anda</span>
            <br />
            Bersama Kami
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-muted max-w-2xl mb-10 leading-relaxed">
            Kami membantu bisnis Anda tumbuh dengan solusi teknologi modern.
            Dari website, aplikasi mobile, hingga desain UI/UX — semua
            dikerjakan dengan standar industri terbaik.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <Link href="/services" className="btn-primary text-base !py-4 !px-8">
              Lihat Layanan Kami
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/contact" className="btn-secondary text-base !py-4 !px-8">
              Konsultasi Gratis
            </Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 sm:gap-12">
            {[
              { icon: Zap, value: '50+', label: 'Proyek Selesai' },
              { icon: Shield, value: '30+', label: 'Klien Puas' },
              { icon: Sparkles, value: '99%', label: 'Kepuasan' },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-primary-light" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-sm text-muted">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
