import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (import.meta as any).env.VITE_SUPABASE_URL;
const supabaseAnonKey = (import.meta as any).env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl) {
  throw new Error('VITE_SUPABASE_URL no está definida. Asegúrate de que Supabase esté integrado correctamente y que la variable de entorno esté configurada.');
}
if (!supabaseAnonKey) {
  throw new Error('VITE_SUPABASE_ANON_KEY no está definida. Asegúrate de que Supabase esté integrado correctamente y que la variable de entorno esté configurada.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);