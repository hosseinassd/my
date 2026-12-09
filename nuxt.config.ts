// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  css:['bootstrap/dist/css/bootstrap.rtl.min.css'],
  devtools: { enabled: true },
  app:{
    baseURL:''
  },
  modules: [
    '@vite-pwa/nuxt' // اضافه کردن ماژول اینجا
  ],

  pwa: {
    registerType: 'autoUpdate', // به صورت خودکار نسخه جدید را وقتی پیدا کرد جایگزین می‌کند
    manifest: {
      name: 'My Awesome App', // نام اپلیکیشن شما
      short_name: 'MyApp',     // نامی که زیر آیکون در گوشی می‌بینید
      description: 'My Nuxt PWA App',
      theme_color: '#ffffff',  // رنگ نوار بالای گوشی
      icons: [
        {
          src: 'images.png', // حتماً باید این فایل‌ها در پوشه public باشند
          sizes: '512*512',
          type: 'image/png'
        },
        {
          src: 'images.png',
          sizes: '512*512',
          type: 'image/png'
        }
      ]
    },
    workbox: {
      // این بخش خیلی مهم است: تنظیمات کش کردن
      globPatterns: ['**/*.{js,css,html,png,svg,ico}'], // چه چیزهایی کش شوند؟
      
      runtimeCaching: [
        {
          // اینجا مشخص می‌کنیم که درخواست‌های API (دیتابیس) کش نشوند!
          urlPattern: /^https:\/\/your-supabase-url\.supabase\.co\/.*/i,
          handler: 'NetworkOnly', // حتماً از شبکه استفاده کن، از کش استفاده نکن
          options: {
            statuses: [0] // اگر اینترنت نبود، خطا بده (نه اینکه اطلاعات قدیمی نشان بده)
          }
        }
      ]
    }
  }

})


