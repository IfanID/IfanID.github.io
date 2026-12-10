/* Daftar proyek dipisahkan dari markup supaya halaman lain bisa memakainya
 * tanpa menyalin, dan supaya menambah satu proyek tidak menyentuh tampilan.
 *
 * Semua nilai di sini diambil dari repo GitHub IfanID, bukan dikarang:
 * keterangan dari deskripsi atau README repo, bahasa dari data bahasa
 * GitHub. Proyek privat (Rout DLD, RoutAir, ViuSub) tidak masuk karena
 * tidak punya alamat publik untuk ditautkan.
 *
 * Ikon diambil dari berkas ikon di repo masing-masing lalu diseragamkan
 * jadi 128x128 di public/ikon. Rout Ext tidak punya ikon tunggal, jadi
 * ikonnya kolase dari empat sumber yang disebut README-nya.
 *
 * Dua repo ekstensi menunjuk repo publiknya di GitHub (rout-watch-ext dan
 * rout-ext), bukan repo kode sumbernya. */

export interface Proyek {
  nama: string
  /** Jenis proyek, ditampilkan bersama bahasa di satu baris kecil. */
  jenis: string
  bahasa: string
  keterangan: string
  alamat: string
  /** Ikon 128x128 di public/ikon. */
  ikon: string
}

export const daftarProyek: Proyek[] = [
  {
    nama: 'Rout',
    jenis: 'Aplikasi Android',
    bahasa: 'Kotlin',
    keterangan:
      'Jadwal tayang, arsip, dan pengingat episode Running Man.',
    alamat: 'https://github.com/IfanID/rout',
    ikon: '/ikon/rout.png'
  },
  {
    nama: 'Rout Gram',
    jenis: 'Aplikasi Android',
    bahasa: 'Java',
    keterangan: 'Klien Telegram pihak ketiga, turunan dari Nekogram.',
    alamat: 'https://github.com/IfanID/rout-gram',
    ikon: '/ikon/rout-gram.png'
  },
  {
    nama: 'Rout DM',
    jenis: 'Aplikasi Android',
    bahasa: 'Kotlin',
    keterangan:
      'Pengelola unduhan untuk media Rout Gram, turunan dari AB Download Manager.',
    alamat: 'https://github.com/IfanID/rout-dm',
    ikon: '/ikon/rout-dm.png'
  },
  {
    nama: 'Rout Navi',
    jenis: 'Aplikasi Android',
    bahasa: 'Kotlin',
    keterangan:
      'Penjelajah berkas dengan pemutar video dan editor subtitle, turunan dari Prism File Explorer.',
    alamat: 'https://github.com/IfanID/rout-navi',
    ikon: '/ikon/rout-navi.png'
  },
  {
    nama: 'Rout Watch',
    jenis: 'Repo ekstensi Cloudstream',
    bahasa: '',
    keterangan: 'Sumber streaming subtitle Indonesia untuk Cloudstream.',
    alamat: 'https://github.com/IfanID/rout-watch-ext',
    ikon: '/ikon/rout-watch-ext.png'
  },
  {
    nama: 'Rout Ext',
    jenis: 'Repo ekstensi Komikku/Mihon',
    bahasa: '',
    keterangan: 'Sumber komik Indonesia untuk Komikku dan Mihon.',
    alamat: 'https://github.com/IfanID/rout-ext',
    ikon: '/ikon/rout-ext.png'
  }
]
