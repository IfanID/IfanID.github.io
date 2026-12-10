import type { Teks } from '~/data/proyek'

/* Daftar tulisan blog, dua bahasa.
 *
 * Untuk sekarang kosong: belum ada tulisan yang ditulis, dan halaman /blog/
 * memakai panjang daftar ini untuk memilih antara daftar kartu dan keadaan
 * kosong. Menambah tulisan berarti menambah satu entri di sini beserta
 * halamannya di /blog/<slug>/.
 *
 * Halaman /blog/<slug>/ belum dibuat karena belum ada tulisan yang bisa
 * dibuka: rute dinamis tanpa isi hanya akan menampilkan halaman kosong. */
export interface Tulisan {
  nama: Teks
  /** Potongan URL halaman tulisan: /blog/<slug>/. */
  slug: string
  ringkas: Teks
  /** Tanggal terbit, ditulis apa adanya agar tidak bergantung zona waktu. */
  tanggal: string
  kategori: Teks
}

export const daftarTulisan: Tulisan[] = []
