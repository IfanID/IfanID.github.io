// https://nuxt.com/docs/api/configuration/nuxt-config

import tailwindcss from '@tailwindcss/vite'

// Alamat halaman penjelasan tiap proyek diambil dari daftar proyek, bukan
// ditulis ulang di sini: menambah satu proyek tetap cukup di satu berkas.
import { daftarProyek } from './app/data/proyek'

// Tiap halaman isinya satu bahasa, jadi semuanya punya pasangan: halaman
// Indonesia di alamat aslinya, halaman Inggris berawalan /en. Halaman
// penjelasan proyek datang dari datanya, jadi menambah satu proyek tidak
// menyentuh daftar ini. Halaman 404 tidak masuk daftar: alamatnya tidak
// pernah punya berkas pasangan, dan halamannya dipakai kedua bahasa.
const halamanIndonesia = [
  '/about/',
  '/software/',
  '/extensions/',
  '/guides/',
  '/blog/',
  '/faq/',
  '/donate/',
  '/contribute/',
  '/submit-guide/',
  '/search/',
  '/unauthorized/',
  '/privacy-policy/',
  ...daftarProyek.map((proyek) => proyek.halaman),
  '/software/rout-nook/privacy/'
]

const halamanInggris = halamanIndonesia.map((alamat) => `/en${alamat}`)

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@nuxtjs/i18n'],

  // Situs ini dua bahasa dengan alamat yang berbeda: halaman Indonesia di
  // alamat aslinya, halaman Inggris berawalan /en. Tiap bahasa punya alamat
  // sendiri supaya mesin pencari bisa membedakan keduanya, dan supaya berkas
  // terjemahannya bisa diperiksa satu per satu.
  i18n: {
    baseUrl: 'https://ifanid.github.io',
    defaultLocale: 'id',
    strategy: 'prefix_except_default',

    // Alamat halaman diakhiri garis miring, sama seperti berkas hasil build
    // (software/index.html) dan entri sitemap. Tanpa ini tautan internal
    // ditulis tanpa garis miring, sehingga setiap ketukan dari luar mampir
    // lewat pengalihan GitHub Pages dulu.
    trailingSlash: true,

    // Bahasa dipilih lewat tombol di kepala, bukan ditebak dari bahasa
    // peramban: pengunjung berbahasa Inggris tidak lebih penting daripada
    // pembaca Indonesia. Pilihan yang sudah dibuat disimpan di cookie oleh
    // PemilihBahasa.vue, dan hanya dipakai untuk mengarahkan kunjungan ke
    // akar situs.
    detectBrowserLanguage: false,

    locales: [
      { code: 'id', language: 'id', name: 'Indonesia', file: 'id.json' },
      { code: 'en', language: 'en', name: 'English', file: 'en.json' }
    ]
  },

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

      // Atribut lang diisi halaman yang terbuka lewat app.vue, mengikuti
      // bahasa yang sedang dipakai, jadi tidak ditulis tetap di sini.

      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },

        { name: 'description', content: 'Proyek-proyek Rout oleh Ifan (IfanID): aplikasi Android, ekstensi Cloudstream, dan ekstensi Komikku/Mihon.' },

        // Situs mendukung tema terang dan gelap, jadi peramban diberi tahu
        // keduanya: bilah gulir dan kontrol bawaan lalu ikut tema, bukan
        // tetap putih di tengah halaman gelap. theme-color ditulis gelap
        // sebagai nilai awal; skrip tema menimpanya sesuai pilihan pembaca.
        { name: 'color-scheme', content: 'dark light' },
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

  // Gaya diambil apa adanya dari sistem visual Miyomi: token :root/.dark,
  // kelas bantu Tailwind, gaya halaman info, halaman rinci, dan kartu daftar.
  css: [
    '~/assets/css/main.css',
    '~/assets/css/info.css',
    '~/assets/css/rinci.css',
    '~/assets/css/daftar.css',
    '~/assets/css/tutorial.css'
  ],

  experimental: {
    // Halaman galat ikut dibangun sebagai berkas statis. GitHub Pages selalu
    // menyajikan 404.html untuk alamat yang tidak ada berkasnya, jadi isinya
    // disiapkan saat membangun, bukan baru digambar di peramban.
    prerenderErrorPages: true
  },

  vite: {
    // Tailwind v4 masuk lewat plugin Vite-nya, bukan lewat modul Nuxt: token
    // dan kelas bantu Miyomi ada di dalam berkas CSS yang diimpor langsung.
    plugins: [tailwindcss()],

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
    preset: 'github_pages',

    // Alamat tiap halaman ditulis eksplisit di sini, bukan diserahkan ke
    // crawler, supaya satu halaman tidak bisa hilang hanya karena tautannya
    // tidak terbaca saat membangun. Dua halaman daftar ditulis langsung, dan
    // halaman penjelasan proyek datang dari datanya.
    prerender: {
      routes: ['/', ...halamanIndonesia, '/en/', ...halamanInggris]
    }
  }
})
