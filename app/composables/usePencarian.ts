import { daftarProyek, daftarKartu, type Teks } from '~/data/proyek'
import { daftarTanyaJawab } from '~/data/faq'
import { daftarTulisan } from '~/data/blog'
import { ekstensiHalaman } from '~/data/ekstensi'

/* Pencarian satu tempat untuk kotak cari (tombol di kepala) dan halaman
 * /search/. Susunannya mengikuti SearchModal dan SearchPage Miyomi: hasil
 * dipisah per jenis (aplikasi, ekstensi, panduan, blog), lalu halaman
 * pencarian menyaring per jenis.
 *
 * Yang dicari hanya data yang sudah jadi saat dibangun: proyek, bagian situs,
 * halaman informasi, tanya jawab, dan tulisan blog. Tidak ada permintaan
 * jaringan, jadi hasilnya muncul begitu huruf diketik.
 *
 * Pencocokan mencari di kedua bahasa, bukan cuma bahasa yang sedang dibuka:
 * pengunjung yang mengetik "guide" tetap menemukan Panduan, dan sebaliknya. */

export type JenisHasil = 'aplikasi' | 'ekstensi' | 'panduan' | 'tulisan' | 'bagian' | 'halaman' | 'tanya'

export interface Hasil {
  jenis: JenisHasil
  id: string
  nama: Teks
  keterangan: Teks
  /** Halaman yang dibuka kalau hasil ini dipilih. */
  halaman: string
  /** Kegunaan tambahan yang ditampilkan pada kartu hasil. */
  catatan?: Teks
  ikon?: string
}

/* Halaman informasi yang tidak punya daftar sendiri: dibutuhkan supaya
 * pencarian bisa menemukannya, dan supaya labelnya satu tempat saja. */
const halamanInfo: Hasil[] = [
  {
    jenis: 'halaman',
    id: 'about',
    nama: { id: 'Tentang', en: 'About' },
    keterangan: {
      id: 'Siapa yang mengerjakan proyek Rout dan di mana.',
      en: 'Who makes the Rout projects and where.'
    },
    halaman: '/about/'
  },
  {
    jenis: 'halaman',
    id: 'faq',
    nama: { id: 'FAQ', en: 'FAQ' },
    keterangan: {
      id: 'Tanya jawab seputar aplikasi dan ekstensi Rout.',
      en: 'Questions and answers about the Rout apps and extensions.'
    },
    halaman: '/faq/'
  },
  {
    jenis: 'halaman',
    id: 'donate',
    nama: { id: 'Dukung', en: 'Support' },
    keterangan: {
      id: 'Keadaan kanal dukungan proyek Rout.',
      en: 'The state of the Rout projects support channels.'
    },
    halaman: '/donate/'
  },
  {
    jenis: 'halaman',
    id: 'contribute',
    nama: { id: 'Kontribusi', en: 'Contribute' },
    keterangan: {
      id: 'Cara ikut mengerjakan atau mengirim usulan panduan.',
      en: 'How to help or submit a guide suggestion.'
    },
    halaman: '/contribute/'
  },
  {
    jenis: 'halaman',
    id: 'privasi',
    nama: { id: 'Kebijakan privasi', en: 'Privacy policy' },
    keterangan: {
      id: 'Cookie dan data yang benar-benar disimpan situs ini.',
      en: 'The cookies and data this site actually stores.'
    },
    halaman: '/privacy-policy/'
  }
]

const semuaHasil = (): Hasil[] => [
  ...daftarKartu.map((bagian) => ({
    jenis: 'bagian' as const,
    id: bagian.halaman,
    nama: bagian.nama,
    keterangan: bagian.keterangan,
    halaman: bagian.halaman,
    ikon: bagian.ikon
  })),
  ...halamanInfo,
  ...daftarProyek.map((proyek) => ({
    jenis: (proyek.bagian === 'aplikasi' ? 'aplikasi' : 'ekstensi') as JenisHasil,
    id: proyek.slug,
    nama: { id: proyek.nama, en: proyek.nama },
    keterangan: proyek.keterangan,
    catatan: proyek.jenis,
    halaman: proyek.halaman,
    ikon: proyek.ikon
  })),
  ...Object.entries(ekstensiHalaman).flatMap(([slug, halaman]) => {
    const proyek = daftarProyek.find((item) => item.slug === slug)
    if (!proyek) return []
    return halaman.modul.map((modul) => ({
      jenis: 'ekstensi' as const,
      id: `${slug}-${modul.nama}`,
      nama: { id: modul.nama, en: modul.nama },
      keterangan: modul.keterangan,
      halaman: proyek.halaman,
      ikon: proyek.ikon
    }))
  }),
  ...daftarTanyaJawab.map((butir, urutan) => ({
    jenis: 'tanya' as const,
    id: `faq-${urutan}`,
    nama: butir.tanya,
    keterangan: butir.jawab,
    halaman: '/faq/'
  })),
  ...daftarTulisan.map((tulisan) => ({
    jenis: 'tulisan' as const,
    id: tulisan.slug,
    nama: tulisan.nama,
    keterangan: tulisan.ringkas,
    catatan: tulisan.kategori,
    halaman: `/blog/${tulisan.slug}/`
  }))
]

export const usePencarian = () => {
  /* Hasil dibatasi supaya kotak cari tetap ringkas saat kata yang diketik
   * terlalu umum dan mencocokkan hampir semua data. */
  const batas = 12

  const semua = () => semuaHasil()

  const cari = (kata: string, batasKhusus?: number): Hasil[] => {
    const kunci = kata.trim().toLowerCase()
    if (!kunci) return []

    return semuaHasil()
      .filter((hasil) => {
        const bahan = [
          hasil.nama.id,
          hasil.nama.en,
          hasil.keterangan.id,
          hasil.keterangan.en,
          hasil.catatan?.id ?? '',
          hasil.catatan?.en ?? ''
        ]
          .join(' ')
          .toLowerCase()
        return bahan.includes(kunci)
      })
      .slice(0, batasKhusus ?? batas)
  }

  return { cari, semua }
}
