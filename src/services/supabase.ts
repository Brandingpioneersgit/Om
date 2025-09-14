import { createClient } from '@supabase/supabase-js'

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-key'

// For demo purposes - in production, proper Supabase credentials would be required
export const supabase = createClient(supabaseUrl, supabaseAnonKey)
