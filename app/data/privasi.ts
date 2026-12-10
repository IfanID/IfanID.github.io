import type { Teks } from '~/data/proyek'

/* Kebijakan privasi situs ini, dua bahasa.
 *
 * Isinya hanya menyangkut situsnya sendiri: situs ini statis dan tidak
 * memasang pelacak, jadi satu-satunya data yang benar-benar disimpan adalah
 * dua cookie pilihan pembaca (bahasa dan tema). Yang menyangkut aplikasi
 * Rout Nook dan data Google berdiri di halaman terpisah, dan bagian terakhir
 * di sini hanya menautnya. */

export interface BagianSitus {
  /** Dipakai sebagai id judul dan aria-labelledby bagian ini. */
  kunci: string
  judul: Teks
  /** Paragraf pembuka, dipakai kalau bagian ini bukan daftar. */
  pengantar?: Teks
  /** Butir daftar biasa. */
  butir?: Teks[]
  /** Halaman di situs ini yang dibaca lanjut, mis. kebijakan Rout Nook. */
  tautan?: { ke: string; teks: Teks }
}

export const privasiSitus = {
  berlaku: {
    id: 'Berlaku untuk situs ifanid.github.io. Terakhir diperbarui 21 Desember 2026.',
    en: 'Applies to the ifanid.github.io site. Last updated 21 December 2026.'
  },
  bagian: [
    {
      kunci: 'cookies',
      judul: {
        id: 'Cookie yang disimpan',
        en: 'Cookies this site stores'
      },
      pengantar: {
        id: 'Situs ini hanya menyimpan dua cookie, dan keduanya cuma mengingat pilihan pembaca:',
        en: 'This site stores only two cookies, and both merely remember a reader choice:'
      },
      butir: [
        {
          id: 'bahasa menyimpan bahasa yang pernah dipilih, supaya kunjungan berikutnya tidak perlu memilih ulang.',
          en: 'bahasa remembers the language you picked, so the next visit does not ask again.'
        },
        {
          id: 'tema menyimpan mode warna terang, gelap, atau otomatis, supaya halaman tidak berkedip saat dibuka.',
          en: 'tema remembers the light, dark, or automatic colour mode, so the page does not flash when it opens.'
        }
      ]
    },
    {
      kunci: 'tracking',
      judul: { id: 'Pelacakan dan analitik', en: 'Tracking and analytics' },
      pengantar: {
        id: 'Situs ini tidak memasang analitik, tidak memakai iklan, dan tidak menautkan layanan pihak ketiga yang mengumpulkan data pembaca. Tidak ada akun pengguna dan tidak ada formulir yang mengirim data ke server.',
        en: 'This site runs no analytics, no ads, and no third-party services that collect reader data. There are no user accounts, and no form sends data to a server.'
      }
    },
    {
      kunci: 'hosting',
      judul: { id: 'Penyimpanan dan hosting', en: 'Storage and hosting' },
      pengantar: {
        id: 'Situs ini dilayani sebagai berkas statis oleh GitHub Pages. Server yang melayani halaman bisa mencatat permintaan biasa seperti alamat IP dan waktu akses, sesuai kebijakan GitHub, dan itu di luar kendali situs ini.',
        en: 'This site is served as static files by GitHub Pages. The server that delivers the pages may log ordinary requests such as IP address and time of access, under GitHub policy, which is outside the site control.'
      }
    },
    {
      kunci: 'links',
      judul: { id: 'Tautan ke luar', en: 'External links' },
      pengantar: {
        id: 'Tautan ke GitHub dan penyedia lain membawa pembaca ke situs di luar situs ini. Kebijakan privasi situs tujuan yang berlaku di sana, bukan kebijakan ini.',
        en: 'Links to GitHub and other providers take the reader outside this site. The privacy policy of the destination site applies there, not this one.'
      }
    },
    {
      kunci: 'apps',
      judul: { id: 'Privasi aplikasi Rout Nook', en: 'Rout Nook app privacy' },
      pengantar: {
        id: 'Data aplikasi Rout Nook diatur di halaman tersendiri, termasuk izin Google yang dipakai dan cara menghapusnya.',
        en: 'Rout Nook app data is covered on its own page, including the Google permissions it uses and how to remove them.'
      },
      tautan: {
        ke: '/software/rout-nook/privacy/',
        teks: { id: 'Kebijakan privasi Rout Nook', en: 'Rout Nook privacy policy' }
      }
    },
    {
      kunci: 'contact',
      judul: { id: 'Kontak', en: 'Contact' },
      pengantar: {
        id: 'Pertanyaan soal privasi situs ini bisa dikirim ke routbase.app@gmail.com.',
        en: 'Questions about this site privacy can be sent to routbase.app@gmail.com.'
      }
    }
  ] as BagianSitus[]
}
