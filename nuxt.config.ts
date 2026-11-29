// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/ui',
    '@nuxt/content',
  ],
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  app: {
    // '/' locally; the Pages workflow sets NUXT_APP_BASE_URL=/wiki/ for the project site.
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
  },
  compatibilityDate: '2026-11-29',
})
