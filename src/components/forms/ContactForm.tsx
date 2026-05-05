'use client';

import { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';
import { createClient } from '@/lib/supabase';

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (supabase) {
      await supabase.from('messages').insert({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      });
    }

    setSuccess(true);
    setLoading(false);
    setFormData({ name: '', email: '', subject: '', message: '' });

    setTimeout(() => setSuccess(false), 4000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className="form-label">
            Nama Lengkap
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            placeholder="Masukkan nama Anda"
            className="form-input"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="form-label">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            placeholder="email@contoh.com"
            className="form-input"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="form-label">
          Subjek
        </label>
        <input
          id="contact-subject"
          type="text"
          required
          value={formData.subject}
          onChange={(e) =>
            setFormData({ ...formData, subject: e.target.value })
          }
          placeholder="Topik pesan Anda"
          className="form-input"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="form-label">
          Pesan
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          placeholder="Tuliskan pesan Anda di sini..."
          className="form-input resize-none"
        />
      </div>

      {success && (
        <div className="p-4 rounded-xl bg-success/10 border border-success/30 text-success text-sm">
          ✓ Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full justify-center !py-4"
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Mengirim...
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            Kirim Pesan
          </>
        )}
      </button>
    </form>
  );
}
