import { createClient } from '@supabase/supabase-js';

// --- IMPORTANT ---
// For authentication to work, you must set the following environment variables:
// SUPABASE_URL: Your Supabase project URL.
// SUPABASE_ANON_KEY: Your Supabase project's Anon Key.
// You can find these in your Supabase project's API settings.

const supabaseUrl = 'https://hswtzcwzdycdubgzefux.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhzd3R6Y3d6ZHljZHViZ3plZnV4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE3MzYzNTgsImV4cCI6MjA3NzMxMjM1OH0.OyQGr42cAmHy2T2YkHBsR3BX4y2FNSlYhJRn1E7QRaM';

// The supabase client is conditionally created.
// If the environment variables are not set, `supabase` will be null, and authentication features will be disabled.
export const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;