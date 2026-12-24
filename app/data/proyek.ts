/* Daftar proyek dipisahkan dari markup supaya halaman lain bisa memakainya
 * tanpa menyalin, dan supaya menambah satu proyek tidak menyentuh tampilan.
 *
 * Semua nilai di sini diambil dari repo GitHub IfanID, bukan dikarang: jenis
 * dan keterangan dari deskripsi atau README repo, bahasa dari data bahasa
 * GitHub. Proyek privat (Rout DLD, RoutAir, ViuSub) tidak masuk karena tidak
 * punya alamat publik untuk ditautkan.
 *
 * Karya aplikasi beralamat di /software/<slug>/ dan karya ekstensi di
 * /extensions/<slug>/, sementara daftar bagiannya berdiri di /software/
 * dan /extensions/. Dua aplikasi repo-nya masih privat, yaitu Rout Nook dan
 * Rout, jadi repo-nya null dan tombol kode sumbernya tidak tampil. Isi halaman
 * Rout Nook lebih lengkap dari proyek lain karena halaman itu yang dinilai
 * peninjau izin Google.
 *
 * Semua teks yang menjelaskan proyek disimpan dua bahasa di sini, bukan di
 * berkas bahasa i18n: isinya menempel pada datanya, jadi satu proyek beserta
 * terjemahannya terbaca dalam satu blok. Berkas i18n sendiri hanya memuat
 * teks antarmuka (judul bagian, tombol, label).
 *
 * Ikon diambil dari berkas ikon di repo masing-masing lalu diseragamkan jadi
 * 128x128 di public/ikon. Rout Ext tidak punya ikon tunggal, jadi ikonnya
 * kolase dari empat sumber yang disebut README-nya. Rout Harbor belum punya
 * ikon sendiri, jadi yang dipakai ikon bawaan Mister Download Manager yang
 * masih terbawa di repo fork-nya.
 *
 * Dua repo ekstensi menunjuk repo publiknya di GitHub (rout-watch-ext dan
 * rout-ext), bukan repo kode sumbernya. */

/* Satu potong teks yang tampil dalam dua bahasa. Kode bahasanya mengikuti
 * berkas i18n (id dan en), jadi menambah bahasa berarti menambah satu kolom
 * di sini dan satu berkas di i18n/locales. */
export interface Teks {
  id: string
  en: string
}

/* Cara memasang repo ekstensi. Alamat yang sama disajikan dua cara: disalin
 * sendiri ke pengaturan aplikasi, atau dibuka lewat skema yang langsung
 * menambahkan repo di aplikasi penerimanya. */
export interface Pasang {
  /** Alamat repo yang disalin pengunjung. */
  salin: string
  /** Tautan skema yang membuka aplikasi penerimanya langsung. */
  otomatis: string
  /** Aplikasi yang membaca repo ini. */
  aplikasi: Teks
}

export interface Proyek {
  nama: string
  /** Potongan URL halaman penjelasan: /software/<slug>/ atau /extensions/<slug>/. */
  slug: string
  /** Jenis proyek, ditampilkan bersama bahasa di satu baris kecil. */
  jenis: Teks
  bahasa: string
  keterangan: Teks
  /** Halaman penjelasan di situs ini; ini tujuan tautan dari beranda. */
  halaman: string
  /** Repo GitHub publiknya, null kalau kode sumbernya belum dibuka. */
  repo: string | null
  /** Cara memasang repo ekstensi, kalau proyek ini repo ekstensi. */
  pasang?: Pasang
  /** Proyek hulu yang jadi dasar, null kalau dikerjakan sendiri. */
  dasar: Teks | null
  /** Ikon 128x128 di public/ikon. */
  ikon: string
  /* Bagian situs yang memuat proyek ini. Dipakai halaman daftar untuk memilih
   * isinya dan halaman penjelasan untuk tautan kembali ke daftarnya; nilainya
   * sama dengan kunci di daftarBagian, bukan judul yang tampil. */
  bagian: 'aplikasi' | 'ekstensi'
}

/* Bagian situs yang punya daftar karya sendiri. Satu proyek hanya masuk satu
 * bagian, dan bagian itu menentukan halaman daftarnya. Judulnya tidak
 * dikarang di tampilan: judul halaman daftar sudah memuat teks bagiannya
 * lewat berkas i18n. */
export interface Bagian {
  kunci: Proyek['bagian']
  /** Halaman daftar bagian ini: /software/ atau /extensions/. */
  halaman: string
}

export const daftarBagian: Bagian[] = [
  { kunci: 'aplikasi', halaman: '/software/' },
  { kunci: 'ekstensi', halaman: '/extensions/' }
]

/* Bagian situs di beranda. Satu baris per bagian, dan baris itu yang jadi
 * jalan masuk ke halamannya. Panduan belum punya proyek, jadi ia tetap
 * berdiri sebagai bagian walau tidak dihitung sebagai karya. */
export interface Kartu {
  nama: Teks
  /** Halaman bagian yang dibuka baris ini. */
  halaman: string
  keterangan: Teks
  /* Mark kategori buatan sendiri, bukan ikon milik salah satu proyek: baris
   * ini mewakili jenis bagian, jadi ikonnya tidak boleh condong ke satu
   * proyek saja. Berkasnya SVG 128x128 tanpa latar; latar tile diatur CSS. */
  ikon: string
}

export const daftarKartu: Kartu[] = [
  {
    nama: { id: 'Aplikasi', en: 'Software' },
    halaman: '/software/',
    keterangan: {
      id: 'Aplikasi Android Rout yang berjalan sendiri di perangkat.',
      en: 'Rout Android apps that run on their own on the device.'
    },
    ikon: '/ikon/category-apps.svg'
  },
  {
    nama: { id: 'Ekstensi', en: 'Extensions' },
    halaman: '/extensions/',
    keterangan: {
      id: 'Sumber untuk Cloudstream serta Komikku dan Mihon.',
      en: 'Sources for Cloudstream, Komikku, and Mihon.'
    },
    ikon: '/ikon/category-extensions.svg'
  },
  {
    nama: { id: 'Panduan', en: 'Guides' },
    halaman: '/guides/',
    keterangan: {
      id: 'Cara memasang dan memakai proyek Rout.',
      en: 'How to install and use the Rout projects.'
    },
    ikon: '/ikon/category-guides.svg'
  },
  {
    nama: { id: 'Blog', en: 'Blog' },
    halaman: '/blog/',
    keterangan: {
      id: 'Catatan dan kabar seputar proyek Rout.',
      en: 'Notes and news about the Rout projects.'
    },
    ikon: '/ikon/category-blog.svg'
  }
]

export const daftarProyek: Proyek[] = [
  {
    nama: 'Rout Nook',
    slug: 'rout-nook',
    jenis: { id: 'Aplikasi Android', en: 'Android app' },
    bahasa: 'Kotlin',
    keterangan: {
      id: 'Pembaca manga, webtoon, dan komik dengan cadangan ke Google Drive.',
      en: 'A manga, webtoon, and comic reader with Google Drive backup.'
    },
    halaman: '/software/rout-nook/',
    repo: null,
    dasar: {
      id: 'Mihon (Apache 2.0), dengan sebagian fitur dari Komikku dan TachiyomiSY',
      en: 'Mihon (Apache 2.0), with some features from Komikku and TachiyomiSY'
    },
    ikon: '/ikon/rout-nook.png',
    bagian: 'aplikasi'
  },
  {
    nama: 'Rout',
    slug: 'rout',
    jenis: { id: 'Aplikasi Android', en: 'Android app' },
    bahasa: 'Kotlin',
    keterangan: {
      id: 'Pelacak jadwal tayang dan pemutar episode Running Man, dengan arsip episode, klip SBS, dan pengingat.',
      en: 'A schedule tracker and episode player for Running Man, with an episode archive, SBS clips, and reminders.'
    },
    halaman: '/software/rout/',
    repo: null,
    dasar: null,
    ikon: '/ikon/rout.png',
    bagian: 'aplikasi'
  },
  {
    nama: 'Rout Gram',
    slug: 'rout-gram',
    jenis: { id: 'Aplikasi Android', en: 'Android app' },
    bahasa: 'Java',
    keterangan: {
      id: 'Klien Telegram pihak ketiga, turunan dari Nekogram.',
      en: 'A third-party Telegram client, forked from Nekogram.'
    },
    halaman: '/software/rout-gram/',
    repo: 'https://github.com/IfanID/rout-gram',
    dasar: { id: 'Nekogram', en: 'Nekogram' },
    ikon: '/ikon/rout-gram.png',
    bagian: 'aplikasi'
  },
  {
    nama: 'Rout Harbor',
    slug: 'rout-harbor',
    jenis: { id: 'Aplikasi Android', en: 'Android app' },
    bahasa: 'Rust',
    keterangan: {
      id: 'Pengelola unduhan untuk Android, turunan dari Mister Download Manager.',
      en: 'A download manager for Android, forked from Mister Download Manager.'
    },
    halaman: '/software/rout-harbor/',
    repo: 'https://github.com/IfanID/rout-harbor',
    dasar: { id: 'Mister Download Manager', en: 'Mister Download Manager' },
    ikon: '/ikon/rout-harbor.png',
    bagian: 'aplikasi'
  },
  {
    nama: 'Rout Navi',
    slug: 'rout-navi',
    jenis: { id: 'Aplikasi Android', en: 'Android app' },
    bahasa: 'Kotlin',
    keterangan: {
      id: 'Penjelajah berkas dengan pemutar video, editor subtitle, dan akses root, turunan dari Prism File Explorer.',
      en: 'A file explorer with a video player, a subtitle editor, and root access, forked from Prism File Explorer.'
    },
    halaman: '/software/rout-navi/',
    repo: 'https://github.com/IfanID/rout-navi',
    dasar: { id: 'Prism File Explorer', en: 'Prism File Explorer' },
    ikon: '/ikon/rout-navi.png',
    bagian: 'aplikasi'
  },
  {
    nama: 'Rout Watch',
    slug: 'rout-watch',
    jenis: {
      id: 'Repo ekstensi Cloudstream',
      en: 'Cloudstream extension repo'
    },
    bahasa: '',
    keterangan: {
      id: 'Sumber streaming subtitle Indonesia untuk Cloudstream.',
      en: 'An Indonesian subtitle streaming source for Cloudstream.'
    },
    halaman: '/extensions/rout-watch/',
    repo: 'https://github.com/IfanID/rout-watch-ext',
    pasang: {
      salin: 'https://ifanid.github.io/rout-watch-ext/repo.json',
      otomatis: 'cloudstreamrepo://ifanid.github.io/rout-watch-ext/repo.json',
      aplikasi: { id: 'Cloudstream', en: 'Cloudstream' }
    },
    dasar: null,
    ikon: '/ikon/rout-watch-ext.png',
    bagian: 'ekstensi'
  },
  {
    nama: 'Rout Ext',
    slug: 'rout-ext',
    jenis: {
      id: 'Repo ekstensi Komikku/Mihon',
      en: 'Komikku/Mihon extension repo'
    },
    bahasa: '',
    keterangan: {
      id: 'Sumber komik Indonesia untuk Komikku dan Mihon: BacaKomik, Kiryuu, Komikcast, Komiku, Shinigami, Soul Scans, dan VoraToon.',
      en: 'Indonesian comic sources for Komikku and Mihon: BacaKomik, Kiryuu, Komikcast, Komiku, Shinigami, Soul Scans, and VoraToon.'
    },
    halaman: '/extensions/rout-ext/',
    repo: 'https://github.com/IfanID/rout-ext',
    pasang: {
      salin: 'https://ifanid.github.io/rout-ext/index.json',
      otomatis:
        'mihon://extension-store?url=https%3A%2F%2Fifanid.github.io%2Frout-ext%2Findex.json',
      aplikasi: { id: 'Komikku dan Mihon', en: 'Komikku and Mihon' }
    },
    dasar: null,
    ikon: '/ikon/rout-ext.png',
    bagian: 'ekstensi'
  }
]

/* Satu tempat yang tahu proyek mana masuk bagian mana. Halaman daftar
 * memakainya untuk menulis kartu tiap proyeknya. */
export const proyekBagian = (kunci: Proyek['bagian']): Proyek[] =>
  daftarProyek.filter((proyek) => proyek.bagian === kunci)

/* Halaman penjelasan mencari proyeknya lewat slug dari URL. */
export const proyekSlug = (slug: string): Proyek | undefined =>
  daftarProyek.find((proyek) => proyek.slug === slug)

/* Bagian yang memuat proyek ini. Halaman penjelasan memakainya untuk tautan
 * kembali ke daftar bagiannya. */
export const bagianProyek = (proyek: Proyek): Bagian | undefined =>
  daftarBagian.find((bagian) => bagian.kunci === proyek.bagian)

/* Visibilitas repo GitHub. Publik kalau alamatnya ada dan bisa dibuka, privat
 * kalau kode sumbernya tidak dibuka. Kartu dan halaman penjelasan memakainya
 * untuk memberi keterangan "Repo publik" atau "Repo privat", dan tombol kode
 * sumber hanya muncul kalau reponya publik. */
export type RepoVisibilitas = 'publik' | 'privat'

export const repoVisibilitas = (proyek: Proyek): RepoVisibilitas =>
  proyek.repo ? 'publik' : 'privat'
