'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Code2, Eye, EyeOff, Loader2, UserPlus } from 'lucide-react';
import { createClient } from '@/lib/supabase';

export default function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const router = useRouter();
  const supabase = createClient();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      setError('Database tidak terkonfigurasi.');
      return;
    }
    setLoading(true);
    setError('');

    if (password !== confirmPassword) {
      setError('Password tidak cocok.');
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('Password harus minimal 6 karakter.');
      setLoading(false);
      return;
    }

    const { error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          role: 'client',
        },
      },
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    setSuccess(true);
    setLoading(false);
    setTimeout(() => {
      router.push('/client');
    }, 2000);
  };

  return (
    <div className="w-full max-w-md mx-auto px-4">
      <div className="bg-card rounded-2xl border border-border p-8">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Code2 className="w-6 h-6 text-white" />
            </div>
          </Link>
          <h1 className="text-2xl font-bold mb-2">Buat Akun Baru</h1>
          <p className="text-muted text-sm">
            Daftar untuk mulai menggunakan layanan kami
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <label htmlFor="register-name" className="form-label">
              Nama Lengkap
            </label>
            <input
              id="register-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Nama lengkap Anda"
              className="form-input"
            />
          </div>

          <div>
            <label htmlFor="register-email" className="form-label">
              Email
            </label>
            <input
              id="register-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@contoh.com"
              className="form-input"
            />
          </div>

          <div>
            <label htmlFor="register-password" className="form-label">
              Password
            </label>
            <div className="relative">
              <input
                id="register-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="form-input !pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-foreground transition-colors"
                aria-label="Toggle password visibility"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="register-confirm" className="form-label">
              Konfirmasi Password
            </label>
            <input
              id="register-confirm"
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Ulangi password"
              className="form-input"
            />
          </div>

          {error && (
            <div className="p-4 rounded-xl bg-danger/10 border border-danger/30 text-danger text-sm">
              {error}
            </div>
          )}

          {success && (
            <div className="p-4 rounded-xl bg-success/10 border border-success/30 text-success text-sm">
              ✓ Akun berhasil dibuat! Mengalihkan ke dashboard...
            </div>
          )}

          <button
            type="submit"
            disabled={loading || success}
            className="btn-primary w-full justify-center !py-4"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Memproses...
              </>
            ) : (
              <>
                <UserPlus className="w-5 h-5" />
                Daftar
              </>
            )}
          </button>
        </form>

        <p className="text-center text-sm text-muted mt-6">
          Sudah punya akun?{' '}
          <Link
            href="/login"
            className="text-primary-light hover:text-accent transition-colors font-medium"
          >
            Masuk di sini
          </Link>
        </p>
      </div>
    </div>
  );
}
