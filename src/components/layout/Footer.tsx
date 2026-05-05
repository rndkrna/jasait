import Link from 'next/link';
import { Code2, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Code2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">
                Tech<span className="gradient-text">Craft</span>
              </span>
            </Link>
            <p className="text-muted text-sm leading-relaxed mb-6">
              Tim mahasiswa IT yang berdedikasi menciptakan solusi digital
              inovatif untuk membantu bisnis Anda tumbuh di era digital.
            </p>
            <div className="flex gap-3">
              {['GitHub', 'LinkedIn', 'Instagram'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-border/50 flex items-center justify-center text-muted hover:text-primary-light hover:bg-primary/10 transition-all text-xs font-bold"
                  aria-label={social}
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-5">
              Navigasi
            </h3>
            <ul className="space-y-3">
              {[
                { href: '/', label: 'Beranda' },
                { href: '/services', label: 'Layanan' },
                { href: '/portfolio', label: 'Portofolio' },
                { href: '/contact', label: 'Kontak' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted text-sm hover:text-primary-light transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-5">
              Layanan
            </h3>
            <ul className="space-y-3">
              {[
                'Pembuatan Website',
                'Aplikasi Mobile',
                'Desain UI/UX',
                'Konsultasi IT',
              ].map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="text-muted text-sm hover:text-primary-light transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-5">
              Hubungi Kami
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-primary-light mt-0.5 shrink-0" />
                <span className="text-muted text-sm">Rkurniamanik@student.umrah.ac.id</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-primary-light mt-0.5 shrink-0" />
                <span className="text-muted text-sm">+62 853 6018 3199</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary-light mt-0.5 shrink-0" />
                <span className="text-muted text-sm">
                  Tanjung Pinang
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted text-sm">
            © {currentYear} TechCraft Studio. Semua hak dilindungi.
          </p>
          <div className="flex gap-6">
            <Link
              href="#"
              className="text-muted text-sm hover:text-primary-light transition-colors"
            >
              Kebijakan Privasi
            </Link>
            <Link
              href="#"
              className="text-muted text-sm hover:text-primary-light transition-colors"
            >
              Syarat & Ketentuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
