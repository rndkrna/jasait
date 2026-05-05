import ContactForm from '@/components/forms/ContactForm';
import { Mail, MapPin, Phone, Clock } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="section-title mb-4">
            Hubungi <span className="gradient-text">Kami</span>
          </h1>
          <p className="section-subtitle">
            Punya pertanyaan atau ingin mendiskusikan proyek? Jangan ragu untuk
            menghubungi kami.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            {[
              {
                icon: Mail,
                title: 'Email',
                detail: 'Rkurniamanik@student.umrah.ac.id',
                sub: 'Balas dalam 24 jam',
              },
              {
                icon: Phone,
                title: 'Telepon / WhatsApp',
                detail: '+62 853 6018 3199',
                sub: 'Sen - Sab, 09:00 - 18:00',
              },
              {
                icon: MapPin,
                title: 'Lokasi',
                detail: 'Tanjung Pinang',
                sub: 'Indonesia',
              },
              {
                icon: Clock,
                title: 'Jam Kerja',
                detail: 'Senin - Sabtu',
                sub: '09:00 - 18:00 WIB',
              },
            ].map((info) => (
              <div
                key={info.title}
                className="flex items-start gap-4 p-5 bg-card rounded-2xl border border-border hover-card"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <info.icon className="w-5 h-5 text-primary-light" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1">{info.title}</h3>
                  <p className="text-foreground text-sm">{info.detail}</p>
                  <p className="text-muted text-xs mt-1">{info.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-card rounded-2xl border border-border p-8">
              <h2 className="text-xl font-bold mb-6">Kirim Pesan</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
