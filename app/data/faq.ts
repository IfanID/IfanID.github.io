import type { Teks } from '~/data/proyek'

/* Tanya jawab halaman /faq/, dua bahasa.
 *
 * Jawabannya tidak dikarang: sumbernya adalah fakta yang sudah dipakai di
 * halaman lain, seperti daftar aplikasi, alamat repo ekstensi, izin Google
 * Rout Nook, dan status rilisnya. Karena itu menambah satu proyek atau
 * mengubah alamat repo bisa menuntut jawaban di sini ikut disunting.
 *
 * Tiap butir boleh punya satu tautan lanjutan, dipakai kalau jawabannya
 * sebaiknya dibaca utuh di halamannya sendiri. */

export interface TanyaJawab {
  tanya: Teks
  jawab: Teks
  /** Halaman tujuan lanjutan, kalau jawaban ini punya penjelasan sendiri. */
  tautan?: { ke: string; teks: Teks }
}

export const daftarTanyaJawab: TanyaJawab[] = [
  {
    tanya: {
      id: 'Apa itu Rout?',
      en: 'What is Rout?'
    },
    jawab: {
      id: 'Rout adalah rangkaian proyek Ifan (IfanID): aplikasi Android dan repo ekstensi, dikerjakan dari Indonesia. Aplikasi Rout berjalan sendiri di perangkat, sedangkan repo ekstensi menambah sumber ke aplikasi seperti Rout Cloud, Komikku, atau Mihon.',
      en: 'Rout is a set of projects by Ifan (IfanID): Android apps and extension repos, made from Indonesia. Rout apps run on their own on the device, while extension repos add sources to apps such as Rout Cloud, Komikku, or Mihon.'
    },
    tautan: { ke: '/about/', teks: { id: 'Tentang Rout', en: 'About Rout' } }
  },
  {
    tanya: {
      id: 'Aplikasi apa saja yang termasuk Rout?',
      en: 'Which apps are part of Rout?'
    },
    jawab: {
      id: 'Tujuh aplikasi: Rout Nook, Rout, Rout Cloud, Rout Air, Rout Gram, Rout Harbor, dan Rout Navi. Masing-masing punya halaman penjelasan yang memuat jenis, bahasa, dasar kodenya, dan tautan repo.',
      en: 'Seven apps: Rout Nook, Rout, Rout Cloud, Rout Air, Rout Gram, Rout Harbor, and Rout Navi. Each has a page with its type, language, code base, and repo link.'
    },
    tautan: { ke: '/software/', teks: { id: 'Daftar aplikasi', en: 'App list' } }
  },
  {
    tanya: {
      id: 'Bagaimana memasang repo ekstensi Rout Cloud?',
      en: 'How do I install the Rout Cloud extension repo?'
    },
    jawab: {
      id: 'Buka halaman Rout Watch, lalu pakai tombol Pasang otomatis dari ponsel yang sudah terpasang Rout Cloud, atau salin URL-nya dan tempel di layar Pengaturan, bagian Ekstensi, menu Tambah repository.',
      en: 'Open the Rout Watch page, then use Auto install from a phone that already has Rout Cloud, or copy the URL and paste it in Settings, under Extensions, in the Add repository field.'
    },
    tautan: { ke: '/extensions/rout-watch/', teks: { id: 'Halaman Rout Watch', en: 'Rout Watch page' } }
  },
  {
    tanya: {
      id: 'Bagaimana memasang repo ekstensi Komikku atau Mihon?',
      en: 'How do I install the Komikku or Mihon extension repo?'
    },
    jawab: {
      id: 'Buka halaman Rout Ext, lalu pakai tombol Pasang otomatis dari ponsel yang sudah terpasang Komikku atau Mihon, atau salin URL-nya dan tempel di bagian Ekstensi, menu Tambah repo.',
      en: 'Open the Rout Ext page, then use Auto install from a phone that already has Komikku or Mihon, or copy the URL and paste it under Extensions, in the Add repo field.'
    },
    tautan: { ke: '/extensions/rout-ext/', teks: { id: 'Halaman Rout Ext', en: 'Rout Ext page' } }
  },
  {
    tanya: {
      id: 'Apakah Rout Nook sudah bisa diunduh?',
      en: 'Can Rout Nook be downloaded yet?'
    },
    jawab: {
      id: 'Belum. Rout Nook masih dikerjakan dan belum dirilis publik, jadi belum ada unduhan. Halaman aplikasinya ditulis lebih lengkap supaya pemakaian data Google-nya terbaca peninjau izin.',
      en: 'Not yet. Rout Nook is still in development and has not been released publicly, so there is no download. Its app page is written in more detail so reviewers can see how it uses Google data.'
    },
    tautan: { ke: '/software/rout-nook/', teks: { id: 'Halaman Rout Nook', en: 'Rout Nook page' } }
  },
  {
    tanya: {
      id: 'Apakah kode Rout terbuka?',
      en: 'Is the Rout code open?'
    },
    jawab: {
      id: 'Sebagian. Repo Rout, Rout Gram, Rout Harbor, Rout Navi, Rout Watch, dan Rout Ext terbuka di GitHub. Rout Nook belum dibuka ke publik.',
      en: 'Partly. The Rout, Rout Gram, Rout Harbor, Rout Navi, Rout Watch, and Rout Ext repos are open on GitHub. Rout Nook is not public yet.'
    },
    tautan: { ke: '/extensions/', teks: { id: 'Daftar ekstensi', en: 'Extension list' } }
  },
  {
    tanya: {
      id: 'Apakah Rout mengumpulkan data?',
      en: 'Does Rout collect data?'
    },
    jawab: {
      id: 'Tidak. Situs ini tidak memasang pelacak atau analitik, dan Rout Nook hanya menulis cadangan ke Google Drive pengguna sendiri lewat izin yang diberikan pengguna, tanpa server pengembang.',
      en: 'No. This site runs no trackers or analytics, and Rout Nook only writes backups to the user own Google Drive through the permission the user grants, with no developer server.'
    },
    tautan: { ke: '/software/rout-nook/privacy/', teks: { id: 'Kebijakan privasi Rout Nook', en: 'Rout Nook privacy policy' } }
  },
  {
    tanya: {
      id: 'Apakah ada kanal donasi?',
      en: 'Is there a way to donate?'
    },
    jawab: {
      id: 'Ada. Kanal dukungan resmi proyek Rout adalah Trakteer, dan alamatnya ada di halaman dukung.',
      en: 'Yes. The official support channel for the Rout projects is Trakteer, and its address is on the support page.'
    },
    tautan: { ke: '/donate/', teks: { id: 'Halaman dukung', en: 'Support page' } }
  },
  {
    tanya: {
      id: 'Bagaimana cara ikut berkontribusi?',
      en: 'How can I contribute?'
    },
    jawab: {
      id: 'Ada dua jalan: memberi kabar lewat surel atau GitHub, atau mengirim usulan panduan. Halaman kontribusi menjelaskan langkahnya.',
      en: 'There are two ways: get in touch by email or GitHub, or submit a guide suggestion. The contribute page explains the steps.'
    },
    tautan: { ke: '/contribute/', teks: { id: 'Halaman kontribusi', en: 'Contribute page' } }
  }
]
