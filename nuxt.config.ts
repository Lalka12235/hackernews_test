export default defineNuxtConfig({
  modules: [
    '@nuxthub/core',
    '@nuxt/eslint',
  ],
  devtools: { enabled: true },
  future: { compatibilityVersion: 4 },
  hub: { cache: true },
  runtimeConfig: {
    supabaseUrl: process.env.NUXT_SUPABASE_URL || '',
    supabaseAnonKey: process.env.NUXT_SUPABASE_ANON_KEY || '',
  },
  routeRules: {
    '/catalog': {
      headers: { 'cache-control': 'no-cache' },
    },
    '/catalog/**': {
      headers: { 'cache-control': 'no-cache' },
    },
    '/api/catalog': {
      headers: { 'cache-control': 'no-store' },
    },
    '/api/catalog/**': {
      headers: { 'cache-control': 'no-store' },
    },
  },
  vite: {
    build: {
      minify: 'esbuild',
      cssMinify: true,
      rollupOptions: {
        output: {
          entryFileNames: '_nuxt/[name]-[hash].js',
          chunkFileNames: '_nuxt/[name]-[hash].js',
          assetFileNames: '_nuxt/[name]-[hash][extname]',
        },
      },
    },
  },
  postcss: {
    plugins: {
      'postcss-nesting': {},
    },
  },
  eslint: {
    config: {
      stylistic: {
        quotes: 'single',
      },
    },
  },
})
