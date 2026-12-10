import type { Teks } from '~/data/proyek'

/* Daftar panduan. Untuk sekarang kosong: isinya menyusul, dan halaman
 * /guides/ memakai panjang daftar ini untuk memilih antara kartu panduan dan
 * keadaan kosong. Menambah panduan berarti menambah satu entri di sini
 * beserta halaman /guides/<slug>/ yang membacanya. */
export interface Panduan {
  nama: Teks
  /** Potongan URL halaman panduan: /guides/<slug>/. */
  slug: string
  ringkas: Teks
}

export const daftarPanduan: Panduan[] = []
