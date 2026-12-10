export type Tampilan = 'grid' | 'baris'

/* Pilihan tampilan grid atau baris halaman daftar.
 *
 * Nilainya disimpan di localStorage supaya pilihan pembaca bertahan saat
 * berpindah halaman, mengikuti perilaku Miyomi. Membacanya baru di onMounted
 * supaya halaman yang digambar di server dan peramban tidak berbeda. */
export const useTampilan = () => {
  const tampilan = ref<Tampilan>('grid')

  onMounted(() => {
    const tersimpan = localStorage.getItem('rout_tampilan')
    if (tersimpan === 'grid' || tersimpan === 'baris') tampilan.value = tersimpan
  })

  watch(tampilan, (nilai) => {
    if (import.meta.client) localStorage.setItem('rout_tampilan', nilai)
  })

  return { tampilan }
}
