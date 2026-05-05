import { createBrowserClient } from '@supabase/ssr';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export function isSupabaseConfigured(): boolean {
  return supabaseUrl.startsWith('http') && supabaseAnonKey.length > 0;
}

export function createClient() {
  if (!isSupabaseConfigured()) {
    // Return a mock client that doesn't crash
    return null as any;
  }
  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}
