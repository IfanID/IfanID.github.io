/* Keadaan laci menu di layar sempit.
 *
 * Laci Miyomi dibuka tab "Menu" di bilah bawah dan tombol menu di kepala.
 * Dua tombol itu berada di dua komponen berbeda, jadi keadaannya disimpan
 * sekali lewat useState supaya keduanya membuka laci yang sama. */
export const useLaci = () => {
  const terbuka = useState('laci-menu-terbuka', () => false)

  return {
    terbuka,
    buka: () => {
      terbuka.value = true
    },
    tutup: () => {
      terbuka.value = false
    },
    alih: () => {
      terbuka.value = !terbuka.value
    }
  }
}
