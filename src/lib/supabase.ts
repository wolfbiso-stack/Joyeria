import { createClient } from '@supabase/supabase-js';

let supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Basic URL validation to prevent crash
if (!supabaseUrl.startsWith('http')) {
  console.warn('Supabase URL invalid or missing. Check your .env file.');
  supabaseUrl = 'https://placeholder.supabase.co'; // Dummy to avoid crash
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
