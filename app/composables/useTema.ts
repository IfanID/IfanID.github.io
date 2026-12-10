export type TemaMode = 'otomatis' | 'terang' | 'gelap'

/* Saklar tema situs.
 *
 * Pilihan disimpan di cookie supaya bertahan antar kunjungan, dan hanya tiga
 * nilainya: terang, gelap, atau otomatis. Mode otomatis mengikuti setelan
 * sistem peramban sampai ke nilainya sendiri, jadi yang ditulis ke <html>
 * selalu 'terang' atau 'gelap': CSS-nya cuma perlu menangani dua keadaan itu.
 *
 * Nilai awal sudah dipasang oleh skrip kecil di <head> (app.vue) sebelum
 * halaman digambar, jadi tidak ada kedip terang saat membuka halaman dalam
 * mode gelap. Komposabel ini yang menangani perubahan sesudahnya.
 *
 * Kelas 'dark' di <html> ikut dipasang karena aturan warna Miyomi memakai
 * pemilih .dark; data-tema tetap ditulis untuk bilah peramban dan sebagai
 * penanda halaman yang belum memuat CSS. */
const ATRIBUT_TEMA = 'data-tema'

export const useTema = () => {
  const mode = useCookie<TemaMode>('tema', {
    default: () => 'otomatis',
    maxAge: 60 * 60 * 24 * 365,
    path: '/',
    sameSite: 'lax'
  })

  /* Setelan sistem hanya diketahui di peramban. Sebelum onMounted nilainya
   * dianggap gelap, sama seperti tampilan bawaan situs. */
  const sistemGelap = ref(true)

  const nilaiTerpakai = computed<'terang' | 'gelap'>(() =>
    mode.value === 'otomatis' ? (sistemGelap.value ? 'gelap' : 'terang') : mode.value
  )

  const terapkan = () => {
    if (!import.meta.client) return
    const akar = document.documentElement
    akar.setAttribute(ATRIBUT_TEMA, nilaiTerpakai.value)
    akar.classList.toggle('dark', nilaiTerpakai.value === 'gelap')

    /* Bilah peramban di Android memakai warna latar halaman, jadi warnanya
     * harus ikut tema, bukan tetap gelap. Dua nilai di sini sama dengan
     * --bg-page pada token Miyomi. */
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', nilaiTerpakai.value === 'terang' ? '#FFFDFA' : '#020617')
  }

  const pilih = (baru: TemaMode) => {
    mode.value = baru
    terapkan()
  }

  onMounted(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    sistemGelap.value = media.matches
    terapkan()

    /* Perubahan setelan sistem ikut berlaku selama mode otomatis dipakai. */
    const ikuti = (peristiwa: MediaQueryListEvent) => {
      sistemGelap.value = peristiwa.matches
      terapkan()
    }
    media.addEventListener('change', ikuti)
    onBeforeUnmount(() => media.removeEventListener('change', ikuti))
  })

  return { mode, nilaiTerpakai, pilih }
}
