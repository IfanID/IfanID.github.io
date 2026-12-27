# rout-web — situs IfanID

Situs pribadi [ifanid.github.io](https://ifanid.github.io/): daftar aplikasi, repo ekstensi,
panduan, blog, dan halaman privasi Rout Nook. Situs statis, dibangun dengan Nuxt 4 dan
diterbitkan otomatis ke GitHub Pages setiap push ke `main`.

## Pengembangan

Butuh Node 24 atau lebih baru.

```bash
npm install
npm run dev        # server pengembangan di http://localhost:3000
```

## Build dan terbit

```bash
npm run generate   # HTML statis di .output/public
npm run preview    # pratinjau hasil build
```

Workflow `.github/workflows/deploy.yml` menjalankan `npm ci` dan `npm run generate`, lalu
menerbitkan folder `dist` ke GitHub Pages. Karena CI yang selalu membangun ulang dari kode
sumber, hasil build lokal (`.output/`, `dist/`) tidak ikut ter-deploy.

## Bahasa dan tema

Situs dua bahasa lewat `@nuxtjs/i18n`: bahasa Indonesia di alamat aslinya, bahasa Inggris
berawalan `/en/`. Teks antarmuka ada di `i18n/locales/`, sedangkan isi tiap proyek ada di
`app/data/`. Saklar bahasa dan tema menyimpan pilihan pembaca di cookie, bukan menebaknya dari
peramban. Rincian arsitektur, peta URL, dan aturan penyuntingan ada di `AGENTS.md`.

## Pembaruan

- Halaman daftar aplikasi dan ekstensi punya cari, saring, urut, dan tampilan grid/baris.
- Setiap halaman tersedia dalam dua bahasa: Indonesia dan Inggris (`/en/`).
- Ikon Rout Ext di halaman ekstensi diperbarui.
- Halaman Rout Nook mencantumkan badge sumber, penanda bacaan antar-sumber, bagian khusus
  "Info bab baru dari sumber lain" dengan alur, contoh, riwayat, cache, dan setelannya, serta
  fitur hasil port Komikku/TachiyomiSY yang dilipat seperti blok Mihon.
