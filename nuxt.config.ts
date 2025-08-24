import { defineNuxtConfig } from 'nuxt/config'
import * as dotenv from 'dotenv'
dotenv.config()
export default defineNuxtConfig({
  css: ["@/assets/css/tailwind.css"],
     runtimeConfig: {
    public: {
      NUXT_PUBLIC_SUPABASE_URL: process.env.NUXT_PUBLIC_SUPABASE_URL,
      NUXT_PUBLIC_SUPABASE_KEY: process.env.NUXT_PUBLIC_SUPABASE_KEY,
    }
  },
  app: {
    head: {
      title: "ERP",
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "description", content: "Aplikasi ERP modern 2025" }
      ],
      link: [
        { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" }
      ]
    }
  }
})
