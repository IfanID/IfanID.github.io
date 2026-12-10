/* Keadaan terbuka atau tertutupnya kotak cari. Dipakai bersama oleh kotak
 * cari yang berdiri di app.vue, tombol di kepala, kotak besar di beranda, dan
 * pintasan papan tombol.
 *
 * Nilainya disimpan lewat useState supaya satu keadaan dipakai semua
 * pemanggil, bukan satu ref per komponen. Halaman ini statis, jadi tidak ada
 * yang perlu dibersihkan antar permintaan. */
export const useKotakCari = () => {
  const terbuka = useState('kotak-cari-terbuka', () => false)

  return {
    terbuka,
    buka: () => {
      terbuka.value = true
    },
    tutup: () => {
      terbuka.value = false
    }
  }
}
