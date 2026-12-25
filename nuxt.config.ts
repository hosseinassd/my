// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  css: ['bootstrap/dist/css/bootstrap.rtl.min.css'],
  devtools: { enabled: false },
  // nitro:{
  //   preset:'cloudflare-pages'
  // },
 

  modules: [
    '@vite-pwa/nuxt',
    'vuetify-nuxt-module'
  ],

pwa: {
  devOptions:{
    enabled:false
  },
  registerType: 'autoUpdate',
  workbox: { // به جای generateSW معمولاً از تنظیمات داخل workbox استفاده می‌شود
    navigateFallback:null,
    runtimeCaching: [
      {
        urlPattern: ({ request }) => request.mode === 'navigate',
        handler: 'NetworkFirst',
        options: {
          cacheName: 'pages-cache',
        },
      },
      {
        // این بخش برای استایل‌ها، اسکریپت‌ها و تصاویر است
        urlPattern: ({ request }) => 
          request.destination === 'style' ||
          request.destination === 'script' ||
          request.destination === 'image' ||
          request.destination === 'font',
        handler: 'StaleWhileRevalidate', // اول از کش می‌خواند، در پشت صحنه آپدیت می‌کند
        options: {
          cacheName: 'assets-cache',
          expiration: {
            maxEntries: 100,
            maxAgeSeconds: 60 * 60 * 24 * 30, // ۳۰ روز
          },
        },
      },
    ],
  },

  manifest: {
    name: 'Shadi Home Cake',
    short_name: 'Shadi Cake',
    display: 'standalone',
    start_url: '/',
    theme_color: '#ffffff',
    background_color: '#ffffff',
  },
}
})
