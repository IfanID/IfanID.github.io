import type { Teks } from '~/data/proyek'

/* Isi halaman aplikasi Rout Nook dan kebijakan privasinya, dua bahasa.
 *
 * Teksnya disimpan di sini, bukan di berkas i18n, karena isinya menempel pada
 * proyeknya: satu bagian beserta terjemahannya terbaca berurutan, sama seperti
 * daftar proyek di app/data/proyek.ts. Berkas i18n sendiri hanya memuat teks
 * antarmuka.
 *
 * Halaman aplikasi Rout Nook yang dinilai peninjau izin Google, jadi bagian
 * izin Drive ditulis utuh dan tidak diringkas jadi satu baris. */

/** Satu bagian halaman kebijakan privasi. Bentuk isinya berbeda-beda: ada
 * yang cuma satu paragraf, ada yang berbutir, dan ada yang membuka tiap
 * butirnya dengan nama izin. */
export interface BagianPrivasi {
  /** Dipakai sebagai id judul dan aria-labelledby bagian ini. */
  kunci: string
  judul: Teks
  /** Paragraf pembuka, dipakai kalau bagian ini bukan daftar. */
  pengantar?: Teks
  /** Butir daftar biasa. */
  butir?: Teks[]
  /** Butir yang dibuka dengan nama izin, mis. drive.file. */
  izin?: { kode: string; teks: Teks }[]
  /** Kalimat yang diakhiri alamat surel kontak. */
  surel?: Teks
}

export const nookHalaman = {
  deskripsi: {
    id: 'Rout Nook, pembaca manga, webtoon, dan komik untuk Android, dengan cadangan ke Google Drive milik pengguna sendiri.',
    en: "Rout Nook, a manga, webtoon, and comic reader for Android, with backup to the user's own Google Drive."
  },
  ringkas: {
    id: 'Pembaca manga, webtoon, dan komik untuk Android, turunan dari Mihon (lisensi Apache 2.0), dengan sebagian fitur diadaptasi dari Komikku dan TachiyomiSY.',
    en: 'A manga, webtoon, and comic reader for Android, forked from Mihon (Apache 2.0 licence), with some features adapted from Komikku and TachiyomiSY.'
  },
  tentang: {
    id: 'Rout Nook membaca manga, webtoon, dan komik dari source yang dipasang sendiri, dengan Feed yang memantau banyak source sekaligus dan pencarian tersimpan yang menyimpan query beserta filternya. Pustakanya bisa dicadangkan ke Google Drive milik pengguna sendiri, dan aplikasinya butuh Android 12 atau lebih baru.',
    en: 'Rout Nook reads manga, webtoon, and comics from sources you install yourself, with a Feed that follows many sources at once and saved searches that keep their query and filters. Its library can be backed up to your own Google Drive, and the app needs Android 12 or newer.'
  },
  belumRilis: {
    id: 'Aplikasi ini belum dirilis, jadi belum ada unduhan publik.',
    en: 'The app is not released yet, so there is no public download.'
  },
  tangkapanAlt: {
    id: 'Layar pustaka Rout Nook dengan rak sampul manga yang tersimpan.',
    en: 'The Rout Nook library screen with shelves of saved manga covers.'
  },
  fiturJudul: { id: 'Fitur', en: 'Features' },
  fiturKhasJudul: { id: 'Fitur khas Rout', en: "Rout's own features" },
  fiturKhas: [
    {
      id: 'Cadangan ke Google Drive — mengunggah cadangan ke folder Rout Nook di Drive dan memulihkannya dari sana.',
      en: 'Google Drive backup — uploads the backup to the Rout Nook folder in Drive and restores it from there.'
    },
    {
      id: 'Penanda bacaan antar-sumber — saat membaca komik dari sumber lain yang judulnya ada di Pustaka, bab berikutnya ditandai ikon sumber Pustaka dan halaman terakhir Anda. Posisi halaman disalin ke semua salinan judul itu, sedangkan status terbaca dan riwayat tetap di Pustaka, jadi Lanjut selalu memulihkan bab dan halaman yang sama. Bab di sumber lain tidak ikut tercentang terbaca, dan progresnya hanya tampil lewat penanda. Tombol Baca normal melepas tautan itu untuk entri tersebut.',
      en: 'Cross-source reading marker — when you read a comic from another source whose title is in your library, the next chapter is marked with the library source icon and your last saved page. Page position is copied to every copy of that title, while reading status and history stay on the library entry, so Continue always resumes the same chapter and page. Chapters in other sources are not ticked as read, and their progress shows only through the marker. A Normal read button unlinks that entry.'
    },
    {
      id: 'Info bab baru dari sumber lain — bab yang ditemukan lebih baru di sumber lain tampil sebagai baris di atas daftar bab, dan bisa langsung diketuk untuk dibuka. Rinciannya ada di bagian di bawah.',
      en: "Newer chapters from other sources — a chapter found to be newer on another source appears as a row above the chapter list, tappable to open it directly. The details are in the section below."
    },
    {
      id: 'Badge sumber di luar Pustaka — judul di layar buka sumber dan pencarian yang sudah ada di Pustaka ditandai ikon sumber penyimpannya; judul yang masuk entri gabungan cukup memakai ikon gabungan.',
      en: 'Source badges outside the library — titles on the source browse and search screens that are already in your library are marked with the storing source icon; titles in a merged entry use just the merged icon.'
    }
  ] as Teks[],
  fiturPortKomikkuJudul: {
    id: 'Fitur dari Komikku / TachiyomiSY',
    en: 'Features from Komikku / TachiyomiSY'
  },
  fiturPortKomikku: [
    {
      id: 'Feed multi-sumber — memantau update dari banyak source sekaligus, global maupun per source, dengan urutan yang bisa diatur.',
      en: 'Multi-source feed — follows updates from many sources at once, globally or per source, in an order you set.'
    },
    {
      id: 'Pencarian tersimpan per source — menyimpan query dan filter per source, lalu membukanya lagi lewat chip di halaman source.',
      en: 'Saved searches per source — keep the query and filters for a source, and reopen them from a chip on the source page.'
    },
    {
      id: 'Deteksi webtoon otomatis — mengenali tipe manga dari source yang dipakai.',
      en: 'Automatic webtoon detection — reads the manga type from the source in use.'
    },
    {
      id: 'Tema kustom — pemilih warna dan gaya skema sendiri.',
      en: 'Custom themes — a colour picker and a scheme style of your own.'
    }
  ] as Teks[],
  fiturMihonJudul: { id: 'Fitur dari Mihon / Tachiyomi', en: 'Features from Mihon / Tachiyomi' },
  fiturMihon: [
    {
      id: 'Pelacak — MangaBaka, MyAnimeList, AniList, Kitsu, MangaUpdates, Shikimori, Bangumi, dan Hikka.',
      en: 'Trackers — MangaBaka, MyAnimeList, AniList, Kitsu, MangaUpdates, Shikimori, Bangumi, and Hikka.'
    },
    {
      id: 'Kategori — menata pustaka.',
      en: 'Categories — organise the library.'
    },
    {
      id: 'Tema — terang dan gelap.',
      en: 'Themes — light and dark.'
    },
    {
      id: 'Mode pembaca — mode tampilan, arah baca, dan setelan lanjutan yang bisa diatur.',
      en: 'Reader — configurable display mode, reading direction, and advanced settings.'
    },
    {
      id: 'Pembaruan pustaka — terjadwal.',
      en: 'Library updates — run on a schedule.'
    },
    {
      id: 'Cadangan lokal — tersimpan di perangkat.',
      en: 'Local backups — kept on the device.'
    }
  ] as Teks[],

  /* Bagian khusus fitur info bab baru. Daftar fitur di atas sengaja hanya
   * menyebut sekilas supaya tidak mengulang isi; detail alurnya ditulis di sini. */
  infoBabJudul: {
    id: 'Info bab baru dari sumber lain',
    en: 'Newer chapters from other sources'
  },
  infoBabIsi: {
    id: 'Rout Nook bisa mencari judul yang sedang dibuka di sumber lain yang terpasang, lalu menampilkan bab terbaru dari sana sebagai baris tersendiri tepat di atas daftar bab. Pencariannya hanya membaca daftar bab judul itu di sumber lain: tidak ada halaman yang diunduh dan tidak ada yang ditulis ke Pustaka.',
    en: "Rout Nook can look up the title you are reading on your other installed sources, then show the newest chapter found there as its own row just above the chapter list. The lookup only reads that title's chapter list on the other source: no pages are downloaded and nothing is written to the library."
  },
  infoBabLangkahJudul: { id: 'Cara memakainya', en: 'How to use it' },
  infoBabLangkah: [
    {
      id: 'Buka judul dari Pustaka dan lihat tepat di atas daftar bab. Kalau judul yang sama di sumber lain punya bab yang nomornya lebih tinggi, muncul baris seperti "Bab 45 tersedia di <nama sumber>".',
      en: 'Open a title from your library and look just above the chapter list. If the same title on another source has a chapter with a higher number, a row appears, such as "Chapter 45 is available on <source name>".'
    },
    {
      id: 'Ketuk barisnya untuk membuka bab itu langsung di pembaca, dari sumber tempat bab itu ditemukan. Kalau babnya sudah tamat dibaca, sisi kanan baris diberi tanda centang. Kalau baru sebagian, tertulis halaman terakhir yang terbaca, misalnya "Halaman: 12".',
      en: 'Tap the row to open that chapter straight in the reader, from the source where it was found. If the chapter has been read to the end, a check mark appears on the right of the row. If it is only partly read, the last page read is shown, for example "Page: 12".'
    },
    {
      id: 'Menarik layar untuk menyegarkan detail judul memaksa pemeriksaan ulang tanpa memakai hasil lama. Hasil lama tetap ditampilkan selagi pemeriksaan baru berjalan.',
      en: 'Pulling the title page to refresh forces a fresh lookup without the old result. The previous result stays visible while the new lookup runs.'
    },
    {
      id: 'Membuka detail judul ikut menyegarkan daftar bab sumber judul itu sendiri di latar selama fitur ini menyala, jadi bab baru dari sumber sendiri langsung muncul tanpa tarik-refresh. Baris sumber lain hanya tampil bila nomornya benar-benar lebih tinggi daripada bab terbaru sumber sendiri. Tarik-refresh manual tetap memperbarui penulis, genre, dan deskripsi sekaligus memeriksa ulang sumber lain.',
      en: "Opening a title also refreshes that title's own source chapter list in the background while the feature is on, so new chapters from its own source appear without pulling to refresh. A row for another source only appears if its number is truly higher than the newest chapter on the title's own source. Pulling to refresh still updates author, genres, and description, and re-checks the other sources."
    },
    {
      id: 'Saat pemeriksaan berjalan lebih dari sekitar setengah detik, di ujung kanan baris jumlah bab muncul indikator ringkas "Memeriksa bab baru…" dengan spinner kecil; hasil cache atau pemeriksaan cepat tidak sempat menampilkannya. Baris hasil di atas daftar bab muncul dan menyusut dengan animasi mulus, jadi daftar bab tidak meloncat.',
      en: 'When the lookup runs for more than about half a second, a compact "Checking new chapters…" indicator with a small spinner appears at the right end of the chapter-count row; a cached or fast result never gets to show it. The result row above the chapter list expands and collapses with a smooth animation, so the chapter list does not jump.'
    }
  ] as Teks[],
  infoBabContoh: {
    id: 'Contoh: entri judul di Pustaka baru sampai Bab 40, sedangkan sumber lain sudah punya Bab 45. Di layar detail judul itu muncul "Bab 45 tersedia di <nama sumber>". Setelah Bab 45 dibaca dari baris tersebut, riwayatnya tercatat di Riwayat atas nama entri Pustaka itu, bukan sebagai entri terpisah. Begitu entri Pustaka juga punya Bab 45, tanda sudah dibaca diserap ke bab Pustaka dan baris info itu hilang sendiri.',
    en: 'Example: a library entry only reaches Chapter 40, while another source already has Chapter 45. On that title page a row reads "Chapter 45 is available on <source name>". After you read Chapter 45 from that row, History records it under that library entry, not as a separate entry. Once the library entry also has Chapter 45, the read mark is absorbed into the library chapter and the info row disappears on its own.'
  },
  infoBabCatatanJudul: { id: 'Yang perlu diketahui', en: 'Things to know' },
  infoBabCatatan: [
    {
      id: 'Riwayat dan tanda terbaca mengikuti entri Pustaka: bacaan dari baris itu tercatat atas nama entri Pustaka, dan begitu bab bernomor sama menyusul di entri Pustaka, tanda sudah dibaca diserap ke bab Pustaka itu.',
      en: 'History and the read mark follow the library entry: reading from that row is recorded under the library entry, and once the same-numbered chapter arrives on the library entry, the read mark is absorbed into that library chapter.'
    },
    {
      id: 'Hasil pemeriksaan disimpan selama 12 jam supaya membuka detail judul lagi tidak menunggu. Baris yang sudah tampil diperiksa ulang setelah 5 menit, dan hasil kosong diperiksa ulang setelah 2 menit supaya bab baru tidak lama tertahan. Bila semua sumber gagal diakses, baris lama tetap ditampilkan.',
      en: 'The lookup result is kept for 12 hours so reopening the title page does not wait again. A row already shown is re-checked after 5 minutes, and an empty result is re-checked after 2 minutes so a new chapter is not held back long. If every source fails to load, the previous row stays on screen.'
    },
    {
      id: 'Barisnya hilang sendiri begitu entri Pustaka punya bab bernomor sama atau lebih tinggi. Sumber milik entri itu sendiri tidak ikut diperiksa.',
      en: "The row disappears on its own once the library entry has the same-numbered chapter or higher. The entry's own source is not checked."
    },
    {
      id: 'Mode "Baca normal" untuk entri itu juga menyembunyikan baris ini, karena babnya tidak dialihkan ke entri Pustaka.',
      en: "The entry's \"Normal read\" mode hides this row too, because its chapters are not redirected to the library entry."
    },
    {
      id: 'Bisa dimatikan atau dibatasi di Pengaturan > Pustaka, grup "Info bab baru dari sumber lain": switch "Periksa sumber lain" dan pilihan "Sumber yang diperiksa". Bila daftar sumbernya dibiarkan kosong, semua sumber terpasang yang diperiksa.',
      en: 'You can turn it off or limit it in Settings > Library, under "New chapters from other sources": the "Check other sources" switch and the "Sources to check" list. If the source list is left empty, every installed source is checked.'
    }
  ] as Teks[],

  cadanganJudul: {
    id: 'Cadangan ke Google Drive',
    en: 'Google Drive backup'
  },
  cadanganIsi: {
    id: 'Selain menyimpan berkas cadangan di perangkat, pustaka bisa dicadangkan ke Google Drive milik pengguna sendiri. Cadangan ditulis ke Drive lewat izin yang diberikan pengguna, tanpa server pengembang di tengahnya.',
    en: "Besides keeping a backup file on the device, the library can be backed up to the user's own Google Drive. Backups are written to Drive through the permission the user grants, with no developer server in between."
  },
  fakta: [
    {
      label: { id: 'Izin Google', en: 'Google permissions' },
      nilai: {
        id: 'drive.file, userinfo.email, dan userinfo.profile',
        en: 'drive.file, userinfo.email, and userinfo.profile'
      }
    },
    {
      label: { id: 'Berkas yang terlihat', en: 'Files the app can see' },
      nilai: {
        id: 'Hanya berkas dan folder yang dibuat Rout Nook sendiri, yaitu folder Rout Nook di Drive pengguna.',
        en: "Only files and folders Rout Nook created itself, that is the Rout Nook folder in the user's Drive."
      }
    },
    {
      label: { id: 'Cadangan yang disimpan', en: 'Backups kept' },
      nilai: {
        id: 'Lima cadangan terbaru. Cadangan yang lebih lama dihapus otomatis oleh aplikasi.',
        en: 'The five most recent. Older backups are deleted by the app.'
      }
    },
    {
      label: { id: 'Letak token', en: 'Where the token lives' },
      nilai: {
        id: 'Cache Google Play Services di perangkat. Pengembang tidak mengoperasikan server dan tidak menerima salinan data pengguna.',
        en: 'The Google Play Services cache on the device. The developer runs no server and receives no copy of user data.'
      }
    }
  ] as { label: Teks; nilai: Teks }[],
  tautanJudul: { id: 'Tautan', en: 'Links' },
  tautanPrivasi: {
    id: 'Kebijakan privasi Rout Nook',
    en: 'Rout Nook privacy policy'
  },
  tautanMihon: {
    id: 'Mihon, basis kode aplikasi ini',
    en: 'Mihon, the code base this app is built on'
  }
}

export const nookPrivasiHalaman = {
  judul: {
    id: 'Kebijakan Privasi Rout Nook',
    en: 'Rout Nook Privacy Policy'
  },
  deskripsi: {
    id: 'Cara Rout Nook memakai data Google: izin drive.file, userinfo.email, dan userinfo.profile, tempat cadangan disimpan, dan cara menghapusnya.',
    en: 'How Rout Nook uses Google data: the drive.file, userinfo.email, and userinfo.profile permissions, where backups are kept, and how to delete them.'
  },
  berlaku: {
    id: 'Berlaku untuk aplikasi Rout Nook untuk Android. Terakhir diperbarui 20 Desember 2026.',
    en: 'Applies to the Rout Nook app for Android. Last updated 20 December 2026.'
  },
  bagian: [
    {
      kunci: 'google-data',
      judul: {
        id: 'Data Google yang diakses',
        en: 'Google data the app accesses'
      },
      pengantar: {
        id: 'Saat pengguna menyambungkan akun Google di layar Pengaturan, Rout Nook meminta tiga izin:',
        en: 'When the user connects a Google account on the Settings screen, Rout Nook asks for three permissions:'
      },
      izin: [
        {
          kode: 'drive.file',
          teks: {
            id: 'membuat, membaca, mengunggah, mengunduh, dan menghapus berkas yang dibuat aplikasi ini sendiri. Izin ini tidak membuka berkas lain di Drive pengguna.',
            en: "create, read, upload, download, and delete the files this app creates itself. This permission does not open other files in the user's Drive."
          }
        },
        {
          kode: 'userinfo.email',
          teks: {
            id: 'membaca alamat email akun yang dipilih, untuk ditampilkan di layar Pengaturan.',
            en: 'read the email address of the chosen account, to show it on the Settings screen.'
          }
        },
        {
          kode: 'userinfo.profile',
          teks: {
            id: 'membaca nama dan foto profil akun yang dipilih, untuk ditampilkan di layar Pengaturan.',
            en: 'read the name and profile photo of the chosen account, to show them on the Settings screen.'
          }
        }
      ]
    },
    {
      kunci: 'data-use',
      judul: { id: 'Cara data dipakai', en: 'How the data is used' },
      butir: [
        {
          id: 'Cadangan pustaka diunggah ke folder Rout Nook di Drive pengguna. Lima cadangan terbaru disimpan, dan yang lebih lama dihapus oleh aplikasi.',
          en: "Library backups are uploaded to the Rout Nook folder in the user's Drive. The five most recent are kept, and older ones are deleted by the app."
        },
        {
          id: 'Email, nama, dan foto profil hanya dipakai untuk menandai akun mana yang sedang tersambung. Foto diambil dari server Google saat ditampilkan.',
          en: "The email, name, and profile photo are used only to show which account is connected. The photo is loaded from Google's servers for display."
        },
        {
          id: 'Tidak ada server pengembang. Rout Nook hanya memanggil Google API dari perangkat, dan pengembang tidak menerima salinan data pengguna.',
          en: 'There is no developer server. Rout Nook calls Google APIs from the device only, and the developer receives no copy of user data.'
        }
      ]
    },
    {
      kunci: 'storage',
      judul: { id: 'Tempat data disimpan', en: 'Where the data is stored' },
      pengantar: {
        id: 'Token akses dipegang cache Google Play Services di perangkat dan hanya dipakai aplikasi untuk memanggil Google API. Berkas cadangan berada di Drive pengguna sendiri. Pengembang tidak menyimpan salinan cadangan maupun data profil.',
        en: "The access token is held in the Google Play Services cache on the device and is used only by the app to call Google APIs. Backup files stay in the user's own Drive. The developer keeps no copy of backups or profile data."
      }
    },
    {
      kunci: 'sharing',
      judul: { id: 'Pembagian data', en: 'Data sharing' },
      pengantar: {
        id: 'Rout Nook tidak menjual, menyewakan, atau membagikan data pengguna ke pihak ketiga, dan tidak memakainya untuk iklan. Data Google hanya dipakai untuk fitur yang terlihat di aplikasi, sesuai Google API Services User Data Policy.',
        en: 'Rout Nook does not sell, rent, or share user data with third parties, and does not use it for advertising. Google data is used only for the features visible in the app, in line with the Google API Services User Data Policy.'
      }
    },
    {
      kunci: 'deletion',
      judul: { id: 'Cara menghapus data', en: 'Deleting your data' },
      butir: [
        {
          id: 'Putuskan akun di layar Pengaturan untuk menghapus token dari perangkat.',
          en: 'Disconnect the account on the Settings screen to remove the token from the device.'
        },
        {
          id: 'Hapus folder Rout Nook di Drive untuk menghapus seluruh cadangan.',
          en: 'Delete the Rout Nook folder in Drive to remove every backup.'
        },
        {
          id: 'Cabut izin Rout Nook di halaman akun Google untuk membatalkan pemberian akses.',
          en: "Remove Rout Nook's access on the Google account page to revoke the grant."
        }
      ]
    },
    {
      kunci: 'outside-google',
      judul: { id: 'Data di luar Google', en: 'Data outside Google' },
      pengantar: {
        id: 'Pustaka, riwayat baca, dan pengaturan tersimpan di penyimpanan aplikasi pada perangkat. Rout Nook tidak punya akun pengguna dan tidak mengoperasikan layanan daring.',
        en: "The library, reading history, and settings are stored in the app's storage on the device. Rout Nook has no user account and runs no online service."
      }
    },
    {
      kunci: 'contact',
      judul: { id: 'Kontak', en: 'Contact' },
      surel: {
        id: 'Pertanyaan soal privasi bisa dikirim ke',
        en: 'Privacy questions can be sent to'
      }
    }
  ] as BagianPrivasi[]
}
