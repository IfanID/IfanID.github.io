# Aturan Proyek rout-web

Aturan global di `/home/ifan/.config/opencode/AGENTS.md` tetap berlaku.
Berkas ini hanya menambah hal khas proyek ini.

## Situs

- Repo `IfanID/IfanID.github.io`, terbit di https://ifanid.github.io/ lewat
  GitHub Actions setiap push ke `main`.
- Bukan fork dari kode pihak lain, jadi marker ROT tidak dipakai di proyek ini.
- Mesin ini tidak punya peramban, jadi hasil diperiksa pada halaman live,
  bukan lewat klik di layar.
- Tampilan, susunan, dan komposisi situs **mengikuti kode sumber Miyomi**
  (`Inspirasi/Miyomi`, React) apa adanya; yang diganti cuma isinya menjadi
  konten Rout. Jangan mengarang tampilan sendiri selama komposisi Miyomi
  masih bisa dipakai.
- Palet Miyomi dipakai apa adanya (biru), bukan warna cyan yang dulu dipakai
  Rout. Tema musiman Miyomi (`christmas`, `sakura`, `supporter-card-bump`)
  dibiarkan ada di `main.css` tetapi tidak dipakai.
- Fitur Miyomi yang butuh server dibuang, karena situs ini statis: rating
  komunitas, tangkapan layar dinamis, meta rilis GitHub, panel masukan,
  dan formulir Kontribusi. Yang menggantikannya ditulis jujur, bukan dikarang.
- Stack: Nuxt 4 + Tailwind v4 lewat `@tailwindcss/vite` (plugin di `vite.plugins`
  `nuxt.config.ts`). Kosakata kelas Miyomi (`.mi-*`, `.v5-*`, `.app-shots`)
  disalin apa adanya ke `app/assets/css/`, bukan ditulis ulang.
- Arah tampilan (jarak, ukuran huruf, bentuk kartu, keadaan halaman) ditulis di
  `DESIGN.md`. Baca berkas itu sebelum mengubah tampilan; yang diatur di sana
  hanya kerapian di dalam komposisi Miyomi.

## Nama URL memakai bahasa Inggris

- Potongan URL selalu bahasa Inggris. Teks yang tampil, komentar kode, dan
  dokumen tetap bahasa Indonesia. Alasannya: URL lebih awet daripada judul
  halaman, dan bahasa Inggris lebih mudah dibaca alat luar.
- Bagian halaman yang bisa diloncat memakai nama Inggris di `id`, misalnya
  `hero-heading` dan `features`. Halaman tidak memakai loncatan bagian
  (`#anchor`) supaya alamatnya tetap bersih.

## Dua bahasa

- Situs ini dua bahasa lewat `@nuxtjs/i18n` dengan strategi
  `prefix_except_default`: bahasa Indonesia di alamat aslinya, bahasa Inggris
  berawalan `/en/`. Tiap halaman punya pasangan, jadi `halamanInggris` di
  `nuxt.config.ts` diturunkan dari `halamanIndonesia`.
- Teks antarmuka (judul bagian, tombol, label) ada di `i18n/locales/id.json`
  dan `en.json`. Teks yang menjelaskan proyek ikut datanya di
  `app/data/proyek.ts`, isi halaman Rout Nook di `app/data/rout-nook.ts`,
  halaman tiap repo ekstensi di `app/data/ekstensi.ts`, daftar panduan di
  `app/data/panduan.ts`, tanya jawab di `app/data/faq.ts`, tulisan blog di
  `app/data/blog.ts`, dan kebijakan privasi situs di `app/data/privasi.ts`,
  sebagai objek `Teks { id, en }` yang diambil lewat `useTeks()`.
- Tautan antarhalaman memakai `NuxtLinkLocale`, bukan `NuxtLink` biasa, supaya
  tetap di bahasa yang sedang dibaca.
- `app/app.vue` menulis `lang` di elemen `<html>` mengikuti bahasa aktif;
  `htmlAttrs.lang` tidak diisi di `nuxt.config.ts`.
- Bahasa tidak ditebak dari bahasa peramban (`detectBrowserLanguage: false`).
  Pilihan pembaca disimpan di cookie `bahasa` oleh
  `app/components/PemilihBahasa.vue`, dan hanya dipakai untuk mengantar
  pengunjung dari akar situs `/` ke bahasa yang pernah dipilih.
- Saklar tema di kepala memakai pola yang sama: pilihan disimpan di cookie
  `tema` (`otomatis`, `terang`, `gelap`; bawaan `otomatis`) oleh
  `app/composables/useTema.ts`, dan nilainya ditulis sebagai `data-tema` di
  `<html>`. Mode `otomatis` diselesaikan terhadap setelan sistem. Skrip kecil
  di `app/composables/useTemaAwal.ts` memasang nilainya sebelum halaman
  digambar supaya tidak ada kedip terang, jadi `data-tema="gelap"` di HTML
  statis hanya nilai awal. Skrip itu juga memasang kelas `dark` Miyomi di
  `<html>`, karena aturan warna hasil salinan Miyomi memakai pemilih `.dark`;
  `useHead` di `app/app.vue` dan `app/error.vue` hanya menulis `data-tema`.
  Warna tema terang ditulis sebagai penimpa token di `app/assets/css/main.css`,
  bukan sebagai aturan kedua.
- Tanda `@` di dalam teks pesan JSON harus ditulis `{'@'}`: tanda itu sendiri
  dibaca vue-i18n sebagai awal pesan bertaut, dan berkasnya gagal dikompilasi
  kalau dibiarkan apa adanya.
- Alamat versi Inggris ditulis eksplisit di `nitro.prerender.routes` dan
  `public/sitemap.xml`: modul i18n hanya menambah rute prerender otomatis untuk
  strategi `prefix`.

## Peta URL

| Alamat | Isi |
| :--- | :--- |
| `/` | Beranda: kepala tengah, kotak cari, dan daftar empat bagian situs. Tanpa daftar proyek |
| `/about` | Tentang |
| `/software/` | Daftar karya aplikasi, dengan cari, saring bahasa, urut, dan tampilan grid/baris |
| `/software/<slug>/` | Halaman penjelasan karya aplikasi |
| `/software/rout-nook/` | Halaman Rout Nook, dengan fakta izin Google |
| `/software/rout-nook/privacy/` | Kebijakan privasi Rout Nook |
| `/extensions/` | Daftar karya ekstensi, satu grid dengan saring aplikasi penerima |
| `/extensions/<slug>/` | Halaman repo ekstensi, dengan blok pasang |
| `/guides/` | Daftar panduan, masih kosong |
| `/blog/` | Daftar tulisan blog, masih kosong |
| `/faq/` | Tanya jawab, accordion sembilan butir |
| `/donate/` | Kanal dukungan resmi lewat Trakteer |
| `/contribute/` | Tiga jalan ikut serta: GitHub, surel, usulan panduan |
| `/submit-guide/` | Cara mengirim usulan panduan, tanpa formulir |
| `/search/` | Pencarian tetap: kotak cari, empat kartu bagian, dan enam kata kerap dicari |
| `/unauthorized/` | Halaman status akses yang tidak diizinkan |
| `/privacy-policy/` | Kebijakan privasi situs ini, terpisah dari privasi Rout Nook |
| `/404.html` | Halaman tidak ditemukan, dibangun dari `app/error.vue` |
| `/en/...` | Salinan bahasa Inggris tiap halaman di atas |

- Rangka halaman ditulis `app/app.vue`: kepala (`app/components/Kepala.vue`),
  badan, bilah bawah tetap (`app/components/NavBawah.vue`), kaki
  (`app/components/Kaki.vue`), dan kotak cari melayang
  (`app/components/KotakCari.vue`). Halaman galat `app/error.vue` menulis
  rangkanya sendiri karena tidak lewat `app.vue`, termasuk kotak cari.
- Kepala meniru Navbar Miyomi: merek, menu pilihan di layar lebar, laci menu
  turun dari bawah di layar sempit, tombol cari, saklar tema
  (`app/components/PemilihTema.vue`), tombol ganti bahasa
  (`app/components/PemilihBahasa.vue`) dengan tautan ber-`lang`, dan pintasan
  GitHub. Navigasi HP memakai bilah bawah tetap (`app/components/NavBawah.vue`)
  plus laci menu, sama seperti Miyomi. Tombol masukan dan kanal komunitas ala
  Miyomi yang butuh server tidak dipakai.
- Kotak cari melayang dibuka tombol di kepala, kotak cari besar di beranda
  (`id="hero-search-input"`), dan pintasan Ctrl K atau Cmd K. Isinya dari data
  yang sudah jadi saat dibangun lewat `app/composables/usePencarian.ts`; tidak
  ada permintaan jaringan, jadi halaman tetap statis.
- Daftar bagian situs di beranda disimpan di `daftarKartu`
  (`app/data/proyek.ts`): Aplikasi, Ekstensi, Panduan, Blog. Tiap baris membuka
  halaman bagiannya dari atas, tanpa loncatan bagian (`#anchor`).
- Beranda tidak memuat daftar proyek: jalan masuknya adalah daftar bagian,
  dan tiap baris daftar menuju halaman penjelasan proyeknya lebih dulu.
- Halaman daftar (`app/pages/software/index.vue`, `app/pages/extensions/index.vue`)
  menulis sendiri bilah alat (cari, saring, urut, tombol tampilan) dan grid
  kartunya lewat `app/components/KartuAplikasi.vue` /
  `app/components/KartuEkstensi.vue`; saring dan urut dikerjakan di peramban
  atas data yang sudah jadi. Bilah alatnya dua baris: cari + tombol tampilan,
  lalu dua pilihan saring. Daftar aplikasi menyaring bahasa dan urutan, daftar
  ekstensi menyaring aplikasi penerima dan urutan; saringan jenis tidak dipakai
  karena isinya tidak menyaring apa pun. Bagian bilah itu dibagi sebagai
  `ChipSaring.vue`, `PemilihSaring.vue`, dan `TombolTampilan.vue`.
  Komponen lama `DaftarProyek.vue`, `KartuKarya.vue`, dan `KepalaHalaman.vue`
  sudah dihapus.
- Semua kartu daftar memakai satu anatomi (logo, nama, baris meta, keterangan,
  kaki kartu) dan kaki yang seragam di `.kartu-kaki` (`daftar.css`). Baris meta
  memuat bahasa atau aplikasi penerima lalu status repo; jenis tidak diulang
  karena semua karya di satu bagian berjenis sama. Judul halaman memakai
  `app/components/JudulHalaman.vue` dan daftar kosong memakai
  `app/components/KeadaanKosong.vue`.
- `app/components/HalamanProyek.vue` menulis halaman penjelasan aplikasi,
  sedangkan `app/components/HalamanEkstensi.vue` menulis halaman repo ekstensi
  beserta `app/components/BlokPasang.vue` (gaya `rinci.css`, kelas `.v5-*`).
  Tombol kembali memakai `app/components/TombolKembali.vue` dan lencana kecil
  memakai `app/components/LencanaTanda.vue` (hanya untuk status repo, bukan
  jenis atau bahasa). Menambah proyek cukup di `app/data/proyek.ts`.
- Isi halaman aplikasi di luar kepala ditulis dari README repo masing-masing,
  bukan dikarang: kartu "Tentang aplikasi" (`tentang`) menjelaskan aplikasinya
  dan kartu "Fitur" (`fitur`, kelompok berjudul) memuat butirnya. Keduanya
  opsional, dan halaman tidak menyisakan kartu kosong bila isiannya tidak ada;
  Rout Gram hanya punya `tentang` karena README-nya tidak memuat daftar fitur.
- Halaman informasi tanpa daftar sendiri memakai gaya Miyomi `info.css`
  (kelas `.mi-*`): Tanya jawab dari `app/data/faq.ts`, Blog dari
  `app/data/blog.ts`, dan kebijakan privasi situs dari `app/data/privasi.ts`.
  Halaman Dukung, Kontribusi, dan Usulan panduan tidak punya data sendiri:
  isinya pendek dan ditulis di halamannya. Satu-satunya tautan pembayaran yang
  dipasang ada di halaman Dukung, yaitu kanal dukungan resmi Trakteer
  (`https://trakteer.id/rout/gift`); halaman Kontribusi dan Usulan panduan
  tidak memasang tautan pembayaran, dan tidak ada kotak isian yang dikarang.
- Isi tiap halaman repo ekstensi (ringkasan, penjelasan repo, daftar modul,
  cara memasang, tautan kode sumber) ada di `app/data/ekstensi.ts`, dan daftar
  panduan di `app/data/panduan.ts` (untuk sekarang kosong). Alamat repo yang
  disalin pengunjung dan tautan skema pemasangannya tetap di
  `app/data/proyek.ts` supaya tidak ada dua tempat yang menyimpan alamat yang
  sama.
- `/software/rout-nook/` punya halaman sendiri (gaya `v5-detail`, dengan fakta
  izin Google dan strip tangkapan layar `.app-shots`) karena itulah halaman
  aplikasi yang dinilai peninjau Google. Isi teksnya ada di
  `app/data/rout-nook.ts`, terpisah dari halaman ringkas proyek lain. Satu
  tangkapan layar disimpan di `public/tangkapan/perpustakaan.webp` dan dibuka
  di tab baru; tidak ada tangkapan dinamis karena tidak ada server.
- Halaman 404 ditulis di `app/error.vue` dan dibangun statis lewat
  `experimental.prerenderErrorPages`; sitemap tidak memuatnya karena tidak
  pernah punya berkas sendiri.

## Verifikasi statis

- Hasil diperiksa tiga lapis, karena mesin ini tidak punya peramban:
  `npm run generate` (menghasilkan HTML statis di `.output/public`), pemeriksa
  statis atas hasil itu (halaman lengkap, tepat satu `h1`, `lang` dan
  `data-tema` di `<html>`, `theme-color`, gambar ber-`alt`, tautan dalam yang
  menunjuk berkas nyata, tanpa alamat lama, sitemap lengkap), lalu cek HTTP
  halaman live di https://ifanid.github.io/.
- Kosakata kelas Miyomi disalin apa adanya ke `app/assets/css/`: `main.css`
  (token dan tema), `info.css` (halaman informasi), `rinci.css` (halaman
  penjelasan dan `.app-shots`), `daftar.css` (daftar kartu), dan `tutorial.css`.
  Kelas lama `.karya__*` dan `.beranda__*` sudah tidak dipakai.

## URL lama sudah dihapus

- Alamat lama `/rout-nook/`, `/rout-nook/privacy/`, seluruh cabang
  `/projects/` (`/projects/`, `/projects/<slug>/`,
  `/projects/rout-nook/privacy/`, `/projects/rout-watch/`,
  `/projects/rout-ext/`, beserta versi `/en/`-nya) sudah dihapus tanpa
  pengalihan, setelah alamatnya diganti di Google Play Console dan pada
  tautan kebijakan privasi. Jangan dihidupkan lagi; kalau perlu mengantar
  alamat lama, pakai pengalihan di sisi GitHub Pages, bukan halaman Nuxt.

## Git: selalu amend, jangan commit baru

- Setiap perubahan digabung ke commit terakhir dengan `git commit --amend`,
  bukan commit baru. Riwayat `main` sengaja dijaga tetap satu commit.
- Karena commit itu sudah pernah dipush, push sesudah amend memakai
  `git push --force-with-lease origin main`. Push biasa akan ditolak GitHub.
- Pengecualian: kalau pengguna menyuruh membuat commit baru secara eksplisit,
  yang dibuat adalah commit baru seperti yang diminta (push biasa, tanpa
  force). Perintah itu yang menang atas aturan amend di atas.
- Persetujuan pengguna sebelum `git commit`, `git commit --amend`, dan push
  tetap wajib, sama seperti aturan global.
