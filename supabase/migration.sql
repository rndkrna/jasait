-- ============================================
-- Supabase Migration: Jasa IT Website
-- ============================================

-- 1. Profiles Table (extends Supabase Auth users)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'client' CHECK (role IN ('admin', 'client')),
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Services Table
CREATE TABLE IF NOT EXISTS services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  price BIGINT NOT NULL DEFAULT 0,
  price_max BIGINT,
  category TEXT NOT NULL DEFAULT 'other' CHECK (category IN ('website', 'mobile', 'ui_ux', 'consulting', 'other')),
  image_url TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Orders Table
CREATE TABLE IF NOT EXISTS orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  client_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  service_id UUID NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'cancelled')),
  notes TEXT,
  total_price BIGINT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Portfolios Table
CREATE TABLE IF NOT EXISTS portfolios (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT,
  tech_stack TEXT[] DEFAULT '{}',
  project_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Testimonials Table
CREATE TABLE IF NOT EXISTS testimonials (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  client_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  rating INT NOT NULL DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  comment TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- Row Level Security (RLS)
-- ============================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolios ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can read all profiles, update their own
CREATE POLICY "Profiles are viewable by everyone" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Services: Everyone can read active services, admins can CRUD
CREATE POLICY "Active services are viewable by everyone" ON services FOR SELECT USING (true);
CREATE POLICY "Admins can insert services" ON services FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Admins can update services" ON services FOR UPDATE USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Admins can delete services" ON services FOR DELETE USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Orders: Clients see own orders, admins see all
CREATE POLICY "Clients can view own orders" ON orders FOR SELECT USING (
  auth.uid() = client_id OR
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Clients can create orders" ON orders FOR INSERT WITH CHECK (auth.uid() = client_id);
CREATE POLICY "Admins can update orders" ON orders FOR UPDATE USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Portfolios: Everyone can read, admins can CRUD
CREATE POLICY "Portfolios are viewable by everyone" ON portfolios FOR SELECT USING (true);
CREATE POLICY "Admins can manage portfolios" ON portfolios FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Testimonials: Everyone can read, clients can create for their orders
CREATE POLICY "Testimonials are viewable by everyone" ON testimonials FOR SELECT USING (true);
CREATE POLICY "Clients can create testimonials" ON testimonials FOR INSERT WITH CHECK (auth.uid() = client_id);

-- ============================================
-- Trigger: Auto-create profile on signup
-- ============================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'role', 'client')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- Trigger: Auto-update updated_at on orders
-- ============================================

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================
-- Seed Data: Sample Services
-- ============================================

INSERT INTO services (title, description, price, price_max, category, image_url, is_active) VALUES
  ('Landing Page & Web Optimization', 'Landing page yang dioptimasi untuk konversi tinggi dan performa maksimal. Termasuk copywriting, desain responsif, dan integrasi analitik dasar.', 1000000, 1500000, 'website', NULL, true),
  ('Desain UI/UX Profesional', 'Desain antarmuka pengguna yang intuitif, modern, dan menarik menggunakan Figma. Termasuk wireframe dan prototype interaktif.', 200000, 1000000, 'ui_ux', NULL, true),
  ('Pembuatan Website Company Profile', 'Website profesional untuk identitas digital perusahaan Anda dengan desain modern, responsif, dan SEO-friendly. Cocok untuk membangun kredibilitas bisnis.', 1500000, 2500000, 'website', NULL, true),
  ('Pembuatan Website Custom', 'Pembuatan website dengan fitur khusus sesuai kebutuhan bisnis Anda. Mendukung fungsionalitas kompleks, database kustom, dan integrasi pihak ketiga.', 2000000, 5000000, 'website', NULL, true);

-- ============================================
-- Seed Data: Sample Portfolios
-- ============================================

INSERT INTO portfolios (title, description, tech_stack, project_url) VALUES
  ('E-Commerce Fashion Store', 'Platform e-commerce fashion dengan fitur AR try-on, rekomendasi AI, dan sistem pembayaran terintegrasi.', ARRAY['Next.js', 'TypeScript', 'Supabase', 'Stripe'], 'https://example.com'),
  ('Sistem Manajemen Rumah Sakit', 'Aplikasi web manajemen rumah sakit lengkap: antrian pasien, rekam medis, jadwal dokter, dan billing.', ARRAY['React', 'Node.js', 'PostgreSQL', 'Docker'], 'https://example.com'),
  ('Aplikasi Delivery Food', 'Aplikasi delivery makanan dengan real-time tracking, sistem rating, dan integrasi payment gateway.', ARRAY['React Native', 'Firebase', 'Google Maps API', 'Midtrans'], 'https://example.com');
