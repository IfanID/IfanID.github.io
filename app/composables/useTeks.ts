import type { Teks } from '~/data/proyek'

/* Mengambil potongan teks sesuai bahasa yang sedang dibuka. Dipakai untuk
 * isi yang menjelaskan proyek, yang tinggal menempel di app/data/proyek.ts.
 *
 * Hasilnya ikut berubah begitu pembaca menukar bahasa lewat tombol di kepala,
 * tanpa memuat ulang halaman, karena bahasa yang dibaca adalah nilai yang
 * reaktif. */
export const useTeks = () => {
  const { locale } = useI18n()

  return (nilai: Teks) => nilai[locale.value === 'en' ? 'en' : 'id']
}
