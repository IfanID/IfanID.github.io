// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // Nama repo di GitHub adalah IfanID.github.io, jadi halaman ini dilayani
  // di akar domain: https://ifanid.github.io/
  //
  // BaseURL tetap ditulis walau nilainya '/'. Menyatakannya lebih jelas
  // daripada mengandalkan nilai bawaan. Kalau suatu saat situs pindah ke
  // subfolder lagi, satu-satunya tempat yang perlu diubah ada di sini.
  app: {
    baseURL: '/',

    head: {
      title: 'IfanID',
      htmlAttrs: { lang: 'id' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },

        { name: 'description', content: 'Proyek-proyek Rout oleh Ifan (IfanID): aplikasi Android, ekstensi Cloudstream, dan ekstensi Komikku/Mihon.' },

        // Halaman ini hanya bertema gelap. color-scheme memberi tahu
        // peramban, jadi bilah gulir dan kontrol bawaan tidak muncul putih
        // di tengah halaman yang gelap.
        { name: 'color-scheme', content: 'dark' },
        { name: 'theme-color', content: '#0a1220' }
      ],

      // Ikon SVG untuk peramban yang mendukungnya, .ico sebagai cadangan.
      // Dua-duanya bentuk yang sama, jadi tidak ada yang melihat ikon lama
      // hanya karena perambannya lebih tua.
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'alternate icon', type: 'image/x-icon', href: '/favicon.ico' },

        // Dipakai iOS saat situs disimpan ke layar utama. iOS tidak membaca
        // ikon SVG, jadi berkas ini harus ada sendiri.
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }
      ]
    }
  },

  css: ['~/assets/css/main.css'],

  vite: {
    build: {
      // Minifier bawaan menulis ulang `min-width: 40rem` menjadi sintaks
      // rentang `(width>=40rem)`, yang baru dikenal peramban 2022 ke atas.
      // Dengan esbuild, ejaan min-width dipertahankan sehingga tata letak
      // desktop tetap muncul di peramban lama.
      cssMinify: 'esbuild'
    }
  },

  // Nitro menulis hasilnya ke dist/ dan menambahkan .nojekyll, supaya
  // folder berawalan garis bawah (_nuxt) tidak dibuang Jekyll.
  nitro: {
    preset: 'github_pages'
  }
})
