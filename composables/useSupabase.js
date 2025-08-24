import { createClient } from "@supabase/supabase-js"

let client

export const useSupabase = () => {
  if (!client) {
    const config = useRuntimeConfig()

    const supabaseUrl = config.public.NUXT_PUBLIC_SUPABASE_URL
    const supabaseKey = config.public.NUXT_PUBLIC_SUPABASE_ANON_KEY

    console.log("🔍 Supabase URL:", supabaseUrl)
    console.log("🔍 Supabase Key:", supabaseKey ? "✅ Loaded" : "❌ MISSING")

    if (!supabaseUrl || !supabaseKey) {
      throw new Error("Supabase URL/Key tidak ditemukan. Cek file .env kamu!")
    }

    client = createClient(supabaseUrl, supabaseKey)
  }
  return client
}
