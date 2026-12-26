import type { Teks } from '~/data/proyek'

/* Isi halaman tiap repo ekstensi, dua bahasa.
 *
 * Teksnya disimpan di sini, bukan di berkas i18n, karena isinya menempel pada
 * repo ekstensinya: satu halaman beserta terjemahannya terbaca berurutan, sama
 * seperti daftar proyek di app/data/proyek.ts. Daftar modul dan alamat
 * situsnya diambil dari manifest repo yang sedang tayang
 * (rout-watch-ext/plugins.json dan rout-ext/index.json), bukan dikarang.
 *
 * Halaman ekstensi berdiri di /extensions/<slug>/, dan rutenya mengarah ke
 * sini lewat slug. Nama, jenis, dan tautan pasangnya tetap datang dari
 * app/data/proyek.ts supaya tidak ada dua tempat yang menyimpan alamat repo
 * yang sama. */

export interface ModulEkstensi {
  nama: string
  keterangan: Teks
}

export interface HalamanEkstensi {
  ringkas: Teks
  /** Penjelasan repo-nya: isi, cara berkas dihasilkan, dan catatan penting. */
  tentang: Teks
  modulJudul: Teks
  modul: ModulEkstensi[]
  pasangJudul: Teks
  /** Satu kalimat cara memasang, menyesuaikan aplikasi penerimanya. */
  pasangIsi: Teks
  tautanJudul: Teks
  /** Repo kode sumber ekstensinya, terpisah dari repo yang ditempel. */
  sumber: string
  tautanSumber: Teks
}

export const ekstensiHalaman: Record<string, HalamanEkstensi> = {
  'rout-watch': {
    ringkas: {
      id: 'Empat sumber streaming subtitle Indonesia yang dipasang lewat satu repo Cloudstream.',
      en: 'Four Indonesian-subtitle streaming sources installed through one Cloudstream repo.'
    },
    tentang: {
      id: 'Repo ini adalah repo publik ekstensi Cloudstream, tempat berkas yang dibaca Cloudstream dikumpulkan: repo.json, plugins.json, dan berkas .cs3 tiap modul. Semuanya dihasilkan oleh tools/publish-repo.sh dari repo kode sumber, jadi isi repo ini jangan disunting manual — perubahan ditulis di repo sumber, lalu repo ini diterbitkan ulang.',
      en: 'This is a public Cloudstream extension repo, where the files Cloudstream reads are collected: repo.json, plugins.json, and a .cs3 file per module. All of them are produced by tools/publish-repo.sh from the source repo, so nothing here should be edited by hand — changes go into the source repo, then this repo is published again.'
    },
    modulJudul: { id: 'Modul', en: 'Modules' },
    modul: [
      {
        nama: 'Anichin',
        keterangan: {
          id: 'Donghua dari anichin.moe, dengan pencarian, daftar series, dan detail episode.',
          en: 'Donghua from anichin.moe, with search, series lists, and episode details.'
        }
      },
      {
        nama: 'Idlix',
        keterangan: {
          id: 'Film dan series dari idlixmovie.com, dengan episode per musim dan rekomendasi. Resolusi dibatasi 720p sampai akun Idlix tersambung.',
          en: 'Films and series from idlixmovie.com, with episodes per season and recommendations. Resolution is capped at 720p until an Idlix account is connected.'
        }
      },
      {
        nama: 'Kazefuri',
        keterangan: {
          id: 'Donghua dari sv4.kazefuri.cloud, dengan empat sumber mirror.',
          en: 'Donghua from sv4.kazefuri.cloud, with four mirror sources.'
        }
      },
      {
        nama: 'Oppadrama',
        keterangan: {
          id: 'Drama Korea, film, dan variety show dari oppa.biz, dengan episode per judul dan tautan unduhan.',
          en: 'Korean dramas, films, and variety shows from oppa.biz, with episodes per title and download links.'
        }
      }
    ],
    pasangJudul: { id: 'Cara memasang', en: 'How to install' },
    pasangIsi: {
      id: 'Pakai tombol Pasang otomatis dari ponsel yang sudah terpasang Cloudstream, atau salin alamatnya lalu tempel di layar Pengaturan, bagian Ekstensi, menu Tambah repository.',
      en: 'Use Auto install from a phone that already has Cloudstream, or copy the address and paste it in Settings, under Extensions, in the Add repository field.'
    },
    tautanJudul: { id: 'Tautan', en: 'Links' },
    sumber: 'https://github.com/IfanID/rout-watch-ext-source',
    tautanSumber: {
      id: 'Kode sumber ekstensi Rout Watch',
      en: 'Rout Watch extension source code'
    }
  },

  'rout-ext': {
    ringkas: {
      id: 'Tujuh sumber komik Indonesia yang dipasang lewat satu repo ekstensi Komikku dan Mihon.',
      en: 'Seven Indonesian comic sources installed through one Komikku and Mihon extension repo.'
    },
    tentang: {
      id: 'Repo ini mengumpulkan APK ekstensi beserta daftar isinya dalam index.json, ditambah ikon dan berkas pendukung untuk Komikku dan Mihon. Kiryuu dan Komikcast bertanda ContentWarning.MIXED, jadi keduanya hanya tampil bila opsi menampilkan sumber NSFW diaktifkan di pengaturan aplikasi. Semua berkas dihasilkan oleh task publishRepo dari repo kode sumber, jadi jangan disunting manual.',
      en: 'This repo collects the extension APKs with their list in index.json, plus icons and supporting files for Komikku and Mihon. Kiryuu and Komikcast are tagged ContentWarning.MIXED, so they only appear when the option to show NSFW sources is on in the app settings. Every file is produced by the publishRepo task from the source repo and is not edited by hand.'
    },
    modulJudul: { id: 'Modul', en: 'Modules' },
    modul: [
      {
        nama: 'BacaKomik',
        keterangan: {
          id: 'Sumber komik dari bacakomik.my.',
          en: 'Comic source from bacakomik.my.'
        }
      },
      {
        nama: 'Kiryuu',
        keterangan: {
          id: 'Sumber komik dari v7.kiryuu.to. Hanya tampil setelah sumber NSFW diaktifkan.',
          en: 'Comic source from v7.kiryuu.to. Shown only after NSFW sources are enabled.'
        }
      },
      {
        nama: 'Komikcast',
        keterangan: {
          id: 'Sumber komik dari v2.komikcast.ac. Hanya tampil setelah sumber NSFW diaktifkan.',
          en: 'Comic source from v2.komikcast.ac. Shown only after NSFW sources are enabled.'
        }
      },
      {
        nama: 'Komiku',
        keterangan: {
          id: 'Sumber komik dari komiku.org.',
          en: 'Comic source from komiku.org.'
        }
      },
      {
        nama: 'Shinigami',
        keterangan: {
          id: 'Sumber komik dari s1.shinigami.mx.',
          en: 'Comic source from s1.shinigami.mx.'
        }
      },
      {
        nama: 'Soul Scans',
        keterangan: {
          id: 'Sumber komik dari s2.soulscans.fit.',
          en: 'Comic source from s2.soulscans.fit.'
        }
      },
      {
        nama: 'VoraToon',
        keterangan: {
          id: 'Sumber komik dari voratoon.co.',
          en: 'Comic source from voratoon.co.'
        }
      }
    ],
    pasangJudul: { id: 'Cara memasang', en: 'How to install' },
    pasangIsi: {
      id: 'Pakai tombol Pasang otomatis dari ponsel yang sudah terpasang Komikku atau Mihon, atau salin alamatnya lalu tempel di bagian Ekstensi, menu Tambah repo.',
      en: 'Use Auto install from a phone that already has Komikku or Mihon, or copy the address and paste it under Extensions, in the Add repo field.'
    },
    tautanJudul: { id: 'Tautan', en: 'Links' },
    sumber: 'https://github.com/IfanID/rout-ext-source',
    tautanSumber: {
      id: 'Kode sumber ekstensi Rout Ext',
      en: 'Rout Ext extension source code'
    }
  }
}
