import { createClient } from '@supabase/supabase-js'

// Estas variáveis buscam os dados do seu arquivo .env que criaremos a seguir
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)