/* Skrip kecil yang memasang tema sebelum halaman digambar.
 *
 * Tanpa ini, halaman dalam mode gelap akan berkedip terang lebih dulu, karena
 * CSS baru tahu pilihan pembaca setelah komponen Vue berjalan. Skripnya
 * ditulis sekali di sini karena dua tempat memerlukannya: app.vue untuk semua
 * halaman, dan error.vue untuk halaman 404 yang tidak lewat app.vue.
 *
 * Pilihan disimpan di cookie 'tema', dan mode otomatis diselesaikan di sini
 * terhadap setelan sistem. Nilai yang ditulis hanya dua: terang atau gelap.
 *
 * Kelas 'dark' di <html> dipasang bersamaan dengan data-tema karena aturan
 * warna Miyomi memakai pemilih .dark, sedangkan data-tema dipakai bilah
 * peramban dan halaman yang belum sempat memuat CSS. */
const SKRIP_TEMA = `(function(){try{var m=document.cookie.match(/(?:^|; )tema=(otomatis|terang|gelap)/);var v=m?m[1]:'otomatis';if(v==='otomatis'){v=window.matchMedia('(prefers-color-scheme: dark)').matches?'gelap':'terang'}var d=document.documentElement;d.setAttribute('data-tema',v);d.classList.toggle('dark',v==='gelap');var e=document.querySelector('meta[name="theme-color"]');if(e){e.setAttribute('content',v==='terang'?'#FFFDFA':'#020617')}}catch(e){}})();`

export const useTemaAwal = () => {
  useHead({
    script: [{ tagPosition: 'head', innerHTML: SKRIP_TEMA }]
  })
}
