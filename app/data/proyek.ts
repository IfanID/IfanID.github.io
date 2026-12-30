/* Daftar proyek dipisahkan dari markup supaya halaman lain bisa memakainya
 * tanpa menyalin, dan supaya menambah satu proyek tidak menyentuh tampilan.
 *
 * Semua nilai di sini diambil dari repo GitHub IfanID, bukan dikarang: jenis
 * dan keterangan dari deskripsi atau README repo, bahasa dari data bahasa
 * GitHub. Proyek yang tidak ditampilkan (Rout DLD dan ViuSub) tidak masuk.
 *
 * Karya aplikasi beralamat di /software/<slug>/ dan karya ekstensi di
 * /extensions/<slug>/, sementara daftar bagiannya berdiri di /software/
 * dan /extensions/. Empat aplikasi repo-nya masih privat, yaitu Rout Nook,
 * Rout, Rout Cloud, dan Rout Air, jadi repo-nya null dan tombol kode
 * sumbernya tidak tampil. Isi halaman Rout Nook lebih lengkap dari proyek lain
 * karena halaman itu yang dinilai peninjau izin Google.
 *
 * Semua teks yang menjelaskan proyek disimpan dua bahasa di sini, bukan di
 * berkas bahasa i18n: isinya menempel pada datanya, jadi satu proyek beserta
 * terjemahannya terbaca dalam satu blok. Berkas i18n sendiri hanya memuat
 * teks antarmuka (judul bagian, tombol, label).
 *
 * Ikon diambil dari berkas ikon di repo masing-masing lalu diseragamkan jadi
 * 128x128 di public/ikon. Rout Ext tidak punya ikon tunggal, jadi ikonnya
 * kolase dari empat sumber yang disebut README-nya. Rout Harbor belum punya
 * ikon sendiri, jadi yang dipakai ikon bawaan Mister Download Manager yang
 * masih terbawa di repo fork-nya. Rout Cloud juga masih memakai ikon launcher
 * bawaan CloudStream yang terbawa di repo fork-nya, sedangkan Rout Air memakai
 * logo di docs/logo.svg yang disalin jadi 128x128.
 *
 * Dua repo ekstensi menunjuk repo publiknya di GitHub (rout-watch-ext dan
 * rout-ext), bukan repo kode sumbernya. */

/* Satu potong teks yang tampil dalam dua bahasa. Kode bahasanya mengikuti
 * berkas i18n (id dan en), jadi menambah bahasa berarti menambah satu kolom
 * di sini dan satu berkas di i18n/locales. */
export interface Teks {
  id: string
  en: string
}

/* Cara memasang repo ekstensi. Alamat yang sama disajikan dua cara: disalin
 * sendiri ke pengaturan aplikasi, atau dibuka lewat skema yang langsung
 * menambahkan repo di aplikasi penerimanya. */
export interface Pasang {
  /** Alamat repo yang disalin pengunjung. */
  salin: string
  /** Tautan skema yang membuka aplikasi penerimanya langsung. */
  otomatis: string
  /** Aplikasi yang membaca repo ini. */
  aplikasi: Teks
}

/* Satu versi APK yang bisa diunduh langsung dari situs. Tautannya memakai
 * /releases/latest/download/ supaya selalu menunjuk rilis terbaru, jadi tidak
 * ada versi yang perlu diperbarui saat rilis baru terbit. Nama berkasnya
 * dibaca dari tautan itu sendiri, bukan diketik ulang di sini.
 *
 * Isi tiap kolom diambil dari tabel versi di README repo: mesin pemutar yang
 * ikut dikemas dan cakupan formatnya. Ukuran berkas mengikuti aset rilis
 * terbaru, jadi ditulis kira-kira dengan tanda ±. */
export interface UnduhVersi {
  /** Nama versi, mengikuti tabel versi di README repo. */
  nama: string
  /** Alamat berkas APK-nya. */
  url: string
  /** Mesin pemutar yang dikemas di versi ini. */
  mesin: string
  /** Ukuran berkas pada rilis terbaru, kira-kira. */
  ukuran: string
  /** Cakupan format yang bisa diputar. */
  format: Teks
  /* Versi utama yang dipakai kalau pembaca tidak punya alasan memilih yang
   * lain. Ditandai di tampilan supaya pilihan pertama tidak perlu ditebak. */
  utama?: boolean
}

/* Kumpulan unduhan satu proyek. Tiap versi menjadi satu kartu berkolom, jadi
 * pembaca bisa membandingkan mesin dan format sebelum mengunduh. */
export interface Unduhan {
  versi: UnduhVersi[]
  /** Satu kalimat tentang memasang versi lain, ditulis di bawah kartu. */
  catatan: Teks
}

/* Kelompok fitur yang ditulis di halaman rinci. Butirnya diambil dari README
 * repo, bukan dikarang, dan sengaja pendek supaya terbaca di layar sempit. */
export interface Fitur {
  /** Judul kelompok, mis. "Berkas dan folder". */
  judul: Teks
  /** Butir fitur di dalam kelompok itu. */
  butir: Teks[]
}

export interface Proyek {
  nama: string
  /** Potongan URL halaman penjelasan: /software/<slug>/ atau /extensions/<slug>/. */
  slug: string
  /** Jenis proyek, ditampilkan bersama bahasa di satu baris kecil. */
  jenis: Teks
  bahasa: string
  keterangan: Teks
  /** Halaman penjelasan di situs ini; ini tujuan tautan dari beranda. */
  halaman: string
  /** Repo GitHub publiknya, null kalau kode sumbernya belum dibuka. */
  repo: string | null
  /* Berkas APK untuk diunduh langsung, kalau proyeknya sudah punya rilis
   * berisi APK. Halaman rinci menampilkan tautan unduh lebih dulu, lalu repo
   * sebagai jalan kedua; tanpa isian ini yang tampil hanya tombol repo. */
  unduh?: Unduhan
  /* Penjelasan panjang aplikasi untuk kartu "Tentang aplikasi". Ringkasan
   * pendek di kepala tidak cukup menampung isi README, jadi teks panjangnya
   * ditaruh di sini dan hanya ditulis untuk proyek yang sudah punya bahan. */
  tentang?: Teks
  /** Kelompok fitur, ditulis di kartu "Fitur" setelah Tentang. */
  fitur?: Fitur[]
  /** Cara memasang repo ekstensi, kalau proyek ini repo ekstensi. */
  pasang?: Pasang
  /** Proyek hulu yang jadi dasar, null kalau dikerjakan sendiri. */
  dasar: Teks | null
  /** Ikon 128x128 di public/ikon. */
  ikon: string
  /* Bagian situs yang memuat proyek ini. Dipakai halaman daftar untuk memilih
   * isinya dan halaman penjelasan untuk tautan kembali ke daftarnya; nilainya
   * sama dengan kunci di daftarBagian, bukan judul yang tampil. */
  bagian: 'aplikasi' | 'ekstensi'
}

/* Bagian situs yang punya daftar karya sendiri. Satu proyek hanya masuk satu
 * bagian, dan bagian itu menentukan halaman daftarnya. Judulnya tidak
 * dikarang di tampilan: judul halaman daftar sudah memuat teks bagiannya
 * lewat berkas i18n. */
export interface Bagian {
  kunci: Proyek['bagian']
  /** Halaman daftar bagian ini: /software/ atau /extensions/. */
  halaman: string
}

export const daftarBagian: Bagian[] = [
  { kunci: 'aplikasi', halaman: '/software/' },
  { kunci: 'ekstensi', halaman: '/extensions/' }
]

/* Bagian situs di beranda. Satu baris per bagian, dan baris itu yang jadi
 * jalan masuk ke halamannya. Panduan belum punya proyek, jadi ia tetap
 * berdiri sebagai bagian walau tidak dihitung sebagai karya. */
export interface Kartu {
  nama: Teks
  /** Halaman bagian yang dibuka baris ini. */
  halaman: string
  keterangan: Teks
  /* Mark kategori buatan sendiri, bukan ikon milik salah satu proyek: baris
   * ini mewakili jenis bagian, jadi ikonnya tidak boleh condong ke satu
   * proyek saja. Berkasnya SVG 128x128 tanpa latar; latar tile diatur CSS. */
  ikon: string
}

export const daftarKartu: Kartu[] = [
  {
    nama: { id: 'Aplikasi', en: 'Software' },
    halaman: '/software/',
    keterangan: {
      id: 'Aplikasi Android Rout yang berjalan sendiri di perangkat.',
      en: 'Rout Android apps that run on their own on the device.'
    },
    ikon: '/ikon/category-apps.svg'
  },
  {
    nama: { id: 'Ekstensi', en: 'Extensions' },
    halaman: '/extensions/',
    keterangan: {
      id: 'Sumber untuk Rout Cloud serta Komikku dan Mihon.',
      en: 'Sources for Rout Cloud, Komikku, and Mihon.'
    },
    ikon: '/ikon/category-extensions.svg'
  },
  {
    nama: { id: 'Panduan', en: 'Guides' },
    halaman: '/guides/',
    keterangan: {
      id: 'Cara memasang dan memakai proyek Rout.',
      en: 'How to install and use the Rout projects.'
    },
    ikon: '/ikon/category-guides.svg'
  },
  {
    nama: { id: 'Blog', en: 'Blog' },
    halaman: '/blog/',
    keterangan: {
      id: 'Catatan dan kabar seputar proyek Rout.',
      en: 'Notes and news about the Rout projects.'
    },
    ikon: '/ikon/category-blog.svg'
  }
]

export const daftarProyek: Proyek[] = [
  {
    nama: 'Rout Nook',
    slug: 'rout-nook',
    jenis: { id: 'Aplikasi Android', en: 'Android app' },
    bahasa: 'Kotlin',
    keterangan: {
      id: 'Pembaca manga, webtoon, dan komik dengan cadangan ke Google Drive.',
      en: 'A manga, webtoon, and comic reader with Google Drive backup.'
    },
    halaman: '/software/rout-nook/',
    repo: null,
    dasar: {
      id: 'Mihon (Apache 2.0), dengan sebagian fitur dari Komikku dan TachiyomiSY',
      en: 'Mihon (Apache 2.0), with some features from Komikku and TachiyomiSY'
    },
    ikon: '/ikon/rout-nook.png',
    bagian: 'aplikasi'
  },
  {
    nama: 'Rout',
    slug: 'rout',
    jenis: { id: 'Aplikasi Android', en: 'Android app' },
    bahasa: 'Kotlin',
    keterangan: {
      id: 'Pelacak jadwal tayang dan pemutar episode Running Man, dengan arsip episode, klip SBS, dan pengingat.',
      en: 'A schedule tracker and episode player for Running Man, with an episode archive, SBS clips, and reminders.'
    },
    halaman: '/software/rout/',
    repo: null,
    tentang: {
      id: 'Aplikasi Android untuk melacak jadwal tayang dan menonton episode Running Man. Pemutar episode, arsip, klip, dan pengingat berdiri di satu aplikasi tanpa bergantung pada peramban.',
      en: 'An Android app for tracking the broadcast schedule and watching Running Man episodes. The episode player, archive, clips, and reminders all live in one app without relying on a browser.'
    },
    fitur: [
      {
        judul: { id: 'Jadwal dan pengingat', en: 'Schedule and reminders' },
        butir: [
          {
            id: 'Jadwal SBS dihitung ke waktu Korea, lalu alarm mengingatkan saat episodenya tayang.',
            en: 'The SBS schedule is converted to Korean time, and an alarm reminds you when the episode airs.'
          }
        ]
      },
      {
        judul: { id: 'Arsip episode', en: 'Episode archive' },
        butir: [
          {
            id: 'Daftar episode lengkap di abyss, dengan pencarian dan penanda episode terakhir yang ditonton.',
            en: 'The full episode list in abyss, with search and a marker for the last episode watched.'
          },
          {
            id: 'Episode diputar di dalam aplikasi, bukan di dalam peramban.',
            en: 'Episodes play inside the app, not inside a browser.'
          }
        ]
      },
      {
        judul: { id: 'Episode Viu', en: 'Viu episodes' },
        butir: [
          {
            id: 'Daftar episode Viu, termasuk episode berbayar yang dibuka dengan akun Viu.',
            en: 'The Viu episode list, including paid episodes unlocked with a Viu account.'
          }
        ]
      },
      {
        judul: { id: 'Klip dan info acara', en: 'Clips and show info' },
        butir: [
          {
            id: 'Klip terbaru, terlama, dan terpopuler, dengan pemutar klip berbagi milik SBS.',
            en: 'The newest, oldest, and most popular clips, with a player for SBS share clips.'
          },
          {
            id: 'Ringkasan resmi acara, anggota, dan riwayat karier.',
            en: 'The official show summary, its cast, and their career history.'
          }
        ]
      },
      {
        judul: { id: 'Pemutar', en: 'Player' },
        butir: [
          {
            id: 'Satu mesin Media3 ExoPlayer melayani dua sumber: abyss berbentuk MP4 hasil bongkar halaman pemutarnya, dan Viu berbentuk HLS dari jawaban /playback/distribute.',
            en: 'One Media3 ExoPlayer engine serves both sources: abyss as MP4 taken apart from its playback page, and Viu as HLS from the /playback/distribute response.'
          },
          {
            id: 'Kendali putar, mutu, kecepatan, orientasi, dan subtitle seragam di kedua sumber.',
            en: 'Playback controls, quality, speed, orientation, and subtitles are the same on both sources.'
          },
          {
            id: 'Subtitle digambar sendiri di Compose supaya ketebalan tepinya bisa diatur; untuk Viu, bahasa Indonesia dipilih lebih dulu.',
            en: 'Subtitles are drawn by the app in Compose so their edge thickness can be set; for Viu, Indonesian is picked first.'
          },
          {
            id: 'Episode Viu berbayar dibuka dengan token akun yang dipinjam sebentar dari cookie sesi WebView. Bila alirannya tidak bisa dibaca, pemutar mundur ke halaman Viu.',
            en: 'Paid Viu episodes open with an account token borrowed briefly from the WebView session cookie. If the stream cannot be read, the player falls back to the Viu page.'
          }
        ]
      },
      {
        judul: { id: 'Riwayat dan tempat terakhir', en: 'History and last position' },
        butir: [
          {
            id: 'Riwayat aktivitas aplikasi lewat lonceng di header.',
            en: 'App activity history through the bell in the header.'
          },
          {
            id: 'Membuka aplikasi lagi mengembalikan ke halaman dan posisi gulir terakhir, bila diinginkan.',
            en: 'Opening the app again returns to the last page and scroll position, if you want it to.'
          }
        ]
      }
    ],
    dasar: null,
    ikon: '/ikon/rout.png',
    bagian: 'aplikasi'
  },
  {
    nama: 'Rout Gram',
    slug: 'rout-gram',
    jenis: { id: 'Aplikasi Android', en: 'Android app' },
    bahasa: 'Java',
    keterangan: {
      id: 'Klien Telegram pihak ketiga, turunan dari Nekogram.',
      en: 'A third-party Telegram client, forked from Nekogram.'
    },
    halaman: '/software/rout-gram/',
    repo: 'https://github.com/IfanID/rout-gram',
    tentang: {
      id: 'Klien Telegram pihak ketiga untuk Android, turunan dari Nekogram. Aplikasinya memakai API dan protokol MTProto resmi Telegram, dan repo ini memuat kode aplikasi beserta panduan kompilasi serta pengaturan lokalisasinya. Paket rilisnya com.rout.gram dan paket debug-nya com.rout.gram.dev, jadi Rout Gram bisa dipasang berdampingan dengan Telegram biasa.',
      en: "A third-party Telegram client for Android, forked from Nekogram. The app uses Telegram's official API and MTProto protocol, and this repo holds the app code together with its build guide and localisation setup. The release package is com.rout.gram and the debug package is com.rout.gram.dev, so Rout Gram can be installed next to regular Telegram."
    },
    fitur: [
      {
        judul: { id: 'Handoff ke Rout-Harbor', en: 'Handoff to Rout-Harbor' },
        butir: [
          {
            id: 'Berkas Telegram diserahkan lewat content:// supaya Rout-Harbor bisa mengunduhnya, tanpa memunculkan progress unduhan kedua di chat.',
            en: 'Telegram files are handed over through content:// so Rout-Harbor can download them, without a second download progress showing in chat.'
          },
          {
            id: 'Byte dialirkan sesuai posisi baca, prefetch dibatasi satu chunk di depan, dan permintaan chunk yang macet dipulihkan otomatis tanpa pause lalu resume.',
            en: 'Bytes flow according to the read position, prefetch is limited to one chunk ahead, and stalled chunk requests recover automatically without pause and resume.'
          },
          {
            id: 'Log handoff ditulis ke Documents/Rout/.log/RoutGram/routgram-handoff.log dan berkas lama digeser menjadi .old.log.',
            en: 'The handoff log is written to Documents/Rout/.log/RoutGram/routgram-handoff.log and older files are rotated to .old.log.'
          }
        ]
      }
    ],
    dasar: { id: 'Nekogram', en: 'Nekogram' },
    ikon: '/ikon/rout-gram.png',
    bagian: 'aplikasi'
  },
  {
    nama: 'Rout Harbor',
    slug: 'rout-harbor',
    jenis: { id: 'Aplikasi Android', en: 'Android app' },
    bahasa: 'Rust',
    keterangan: {
      id: 'Pengelola unduhan untuk Android, turunan dari Mister Download Manager.',
      en: 'A download manager for Android, forked from Mister Download Manager.'
    },
    halaman: '/software/rout-harbor/',
    repo: 'https://github.com/IfanID/rout-harbor',
    tentang: {
      id: 'Pengelola unduhan untuk Android, turunan dari Mister Download Manager yang ditulis dengan Rust. Mesin unduhnya sama dengan versi komputer, dengan antarmuka yang disusun untuk jari dan unduhan yang berjalan di latar belakang.',
      en: 'A download manager for Android, forked from Mister Download Manager, which is written in Rust. It uses the same download engine as the desktop version, with an interface laid out for a finger and downloads that run in the background.'
    },
    fitur: [
      {
        judul: { id: 'Unduhan', en: 'Downloads' },
        butir: [
          {
            id: 'Mempercepat unduhan dengan mengambil beberapa bagian berkas sekaligus sampai byte terakhir.',
            en: 'Speeds downloads up by fetching several parts of the file at once, until the last byte.'
          },
          {
            id: 'Lanjut setelah crash, restart, atau koneksi putus, dan mencoba lagi sendiri saat jaringan atau server bermasalah.',
            en: 'Resumes after a crash, a restart, or a dropped connection, and tries again by itself when the network or a busy server makes it fail.'
          },
          {
            id: 'Folder tujuan bisa berada di kartu SD atau USB drive, dan izinnya dipertahankan setelah aplikasi dimulai ulang.',
            en: 'The destination can be a folder on an SD card or a USB drive, and the permission is kept after the app restarts.'
          }
        ]
      },
      {
        judul: { id: 'Video dan torrent', en: 'Videos and torrents' },
        butir: [
          {
            id: 'Pilih mutu dan bahasa suara sebelum mengunduh, atau simpan subtitlenya saja dengan satu klik.',
            en: "Pick the quality and sound language before downloading, or save just the subtitles in one click."
          },
          {
            id: 'Magnet link dan berkas .torrent, dengan isi torrent ditampilkan per folder.',
            en: 'Magnet links and .torrent files, with the torrent contents shown by folder.'
          },
          {
            id: 'Di folder kartu SD atau USB, unduhan video, torrent, serta pindah dan ganti nama berkas belum didukung.',
            en: 'In a folder on an SD card or USB drive, video downloads, torrents, and moving or renaming a file are not supported yet.'
          }
        ]
      },
      {
        judul: { id: 'Peramban bawaan', en: 'Built-in browser' },
        butir: [
          {
            id: 'Tab dan tab privat, dengan penyaring iklan dan pelacak yang menyala sejak awal dan bisa dimatikan per situs.',
            en: 'Tabs and private tabs, with an ad and tracker blocker that is on from the start and can be turned off per site.'
          },
          {
            id: 'Unduhan dan video yang ditemukan di peramban langsung masuk ke daftar unduhan.',
            en: 'Downloads and videos found in the browser go straight to the download list.'
          }
        ]
      },
      {
        judul: { id: 'Antrean dan jadwal', en: 'Queues and schedule' },
        butir: [
          {
            id: 'Antrean terjadwal tetap berjalan walau aplikasinya ditutup.',
            en: 'A scheduled queue starts even while the app is closed.'
          },
          {
            id: 'Unduhan berjalan di latar belakang, dengan notifikasi kemajuan dan tombol berhenti semua.',
            en: 'Downloads go on in the background, with a progress notification and a stop-all button.'
          }
        ]
      },
      {
        judul: { id: 'Kirim ke', en: 'Send to' },
        butir: [
          {
            id: 'Mengirim unduhan ke komputer yang sudah dipasangkan, atau menerima kiriman darinya.',
            en: 'Sends a download to a paired computer, or takes one from it.'
          }
        ]
      },
      {
        judul: { id: 'Tampilan dan bahasa', en: 'Look and language' },
        butir: [
          {
            id: 'Tampilan terang atau gelap mengikuti setelan ponsel, dan seluruh layar terbaca TalkBack.',
            en: "The light or dark look follows the phone's setting, and TalkBack reads every screen."
          },
          {
            id: 'Antarmuka tersedia dalam 87 bahasa.',
            en: 'The interface comes in 87 languages.'
          }
        ]
      },
      {
        judul: { id: 'Persyaratan', en: 'Requirements' },
        butir: [
          {
            id: 'Android 8.0 atau lebih baru.',
            en: 'Android 8.0 or newer.'
          }
        ]
      }
    ],
    dasar: { id: 'Mister Download Manager', en: 'Mister Download Manager' },
    ikon: '/ikon/rout-harbor.png',
    bagian: 'aplikasi'
  },
  {
    nama: 'Rout Navi',
    slug: 'rout-navi',
    jenis: { id: 'Aplikasi Android', en: 'Android app' },
    bahasa: 'Kotlin',
    keterangan: {
      id: 'Penjelajah berkas dengan pemutar video, editor subtitle, dan akses root, turunan dari Prism File Explorer.',
      en: 'A file explorer with a video player, a subtitle editor, and root access, forked from Prism File Explorer.'
    },
    halaman: '/software/rout-navi/',
    repo: 'https://github.com/IfanID/rout-navi',
    unduh: {
      versi: [
        {
          nama: 'VLC',
          url: 'https://github.com/IfanID/rout-navi/releases/latest/download/RoutNavi-vlc-release.apk',
          mesin: 'Media3 ExoPlayer + libVLC',
          ukuran: '± 77 MB',
          format: {
            id: 'MP4, MKV, WebM, MP3, FLAC, ditambah RMVB, WMV, AVI, FLV, AC3, DTS',
            en: 'MP4, MKV, WebM, MP3, FLAC, plus RMVB, WMV, AVI, FLV, AC3, DTS'
          }
        },
        {
          nama: 'Media3',
          url: 'https://github.com/IfanID/rout-navi/releases/latest/download/RoutNavi-release.apk',
          mesin: 'Media3 ExoPlayer',
          ukuran: '± 24 MB',
          format: {
            id: 'MP4, MKV, WebM, MP3, FLAC',
            en: 'MP4, MKV, WebM, MP3, FLAC'
          },
          utama: true
        }
      ],
      catatan: {
        id: 'Hanya satu versi bisa terpasang — memasang versi lain menggantikannya, dan data aplikasi tetap.',
        en: 'Only one version can be installed — installing the other replaces it and keeps app data.'
      }
    },
    tentang: {
      id: 'Penjelajah berkas Android dengan antarmuka Jetpack Compose, turunan dari Prism File Explorer. Selain mengelola berkas dan folder, Rout Navi membuka sendiri berkas video, audio, gambar, PDF, arsip, dan teks, dengan pemutar video dua mesin serta akses area sistem lewat layanan root.',
      en: 'An Android file explorer with a Jetpack Compose interface, forked from Prism File Explorer. Besides managing files and folders, Rout Navi opens video, audio, images, PDF, archives, and text files itself, with a two-engine video player and access to system areas through a root service.'
    },
    fitur: [
      {
        judul: { id: 'Berkas dan folder', en: 'Files and folders' },
        butir: [
          {
            id: 'Buat, salin, pindah, ganti nama, dan hapus berkas maupun folder.',
            en: 'Create, copy, move, rename, and delete files and folders.'
          },
          {
            id: 'Multi-tab, breadcrumb, pencarian, serta urutan menurut nama, ukuran, tanggal, atau tipe.',
            en: 'Multiple tabs, breadcrumb, search, and sorting by name, size, date, or type.'
          },
          {
            id: 'Tampilan grid atau daftar, lengkap dengan properti berkas.',
            en: 'Grid or list view, with full file properties.'
          },
          {
            id: 'Pilihan lintas folder dan lintas tab, jadi berkas dari beberapa lokasi bisa diproses sekaligus.',
            en: 'Selection across folders and tabs, so files from several locations can be handled at once.'
          }
        ]
      },
      {
        judul: { id: 'Pemutar video', en: 'Video player' },
        butir: [
          {
            id: 'Dua mesin dari satu kode sumber: Media3 ExoPlayer, atau Media3 dengan libVLC sebagai cadangan.',
            en: 'Two engines from one code base: Media3 ExoPlayer, or Media3 with libVLC as a fallback.'
          },
          {
            id: 'HUD bergaya VLC: baris seek dengan pratinjau waktu, panel track audio dan subtitle, serta pemilih kecepatan.',
            en: 'A VLC-style HUD: seek bar with time preview, audio and subtitle track panels, and a speed picker.'
          },
          {
            id: 'Gestur geser untuk volume dan kecerahan, geser ke samping untuk seek, ketuk dua kali di tepi, cubit untuk zoom, dan tahan layar untuk 2x.',
            en: 'Swipe for volume and brightness, horizontal swipe to seek, double tap at the edges, pinch to zoom, and hold for 2x.'
          },
          {
            id: 'Mode skala best fit, fit screen, fill, dan original size.',
            en: 'Best fit, fit screen, fill, and original size scaling modes.'
          }
        ]
      },
      {
        judul: { id: 'Subtitle', en: 'Subtitles' },
        butir: [
          {
            id: 'Editor subtitle dengan penyorotan sintaks untuk srt, vtt, ass, ssa, sub, sbv, smi, ttml, lrc, dan mpl2.',
            en: 'Subtitle editor with syntax highlighting for srt, vtt, ass, ssa, sub, sbv, smi, ttml, lrc, and mpl2.'
          },
          {
            id: 'Subtitle di sebelah berkas video dimuat otomatis, dan subtitle eksternal bisa dipilih dari penyimpanan.',
            en: 'Subtitles next to the video file load automatically, and external subtitles can be picked from storage.'
          }
        ]
      },
      {
        judul: { id: 'Arsip', en: 'Archives' },
        butir: [
          {
            id: 'Ekstrak ke folder saat ini, ke folder khusus arsip, atau ke tujuan pilihan.',
            en: 'Extract into the current folder, into a dedicated archive folder, or to a chosen destination.'
          },
          {
            id: 'Buka isi ZIP, 7Z, TAR, dan RAR tanpa ekstrak; formatnya dideteksi dari isi berkas, bukan dari ekstensinya.',
            en: 'Browse ZIP, 7Z, TAR, and RAR contents without extracting; formats are detected from file contents, not extensions.'
          },
          {
            id: 'Kompres ke ZIP, 7Z, atau TAR, dengan dialog sandi untuk arsip terenkripsi.',
            en: 'Compress to ZIP, 7Z, or TAR, with a password dialog for encrypted archives.'
          }
        ]
      },
      {
        judul: { id: 'Akses root', en: 'Root access' },
        butir: [
          {
            id: 'Layanan root berbasis libsu sehingga isi /data/data terbaca lengkap.',
            en: 'A libsu-based root service so the contents of /data/data can be read in full.'
          },
          {
            id: 'Daftar isi root dinamis, metadata symlink dibaca lewat lstat, dan ada fallback ke shell root.',
            en: 'Dynamic root listings, symlink metadata read through lstat, and a fallback to the root shell.'
          }
        ]
      },
      {
        judul: { id: 'Penampil lain', en: 'Other viewers' },
        butir: [
          {
            id: 'Gambar (JPEG, PNG, GIF, WebP), audio (MP3, WAV, FLAC, OGG), dan dokumen PDF.',
            en: 'Images (JPEG, PNG, GIF, WebP), audio (MP3, WAV, FLAC, OGG), and PDF documents.'
          },
          {
            id: 'Editor teks dengan penyorotan sintaks untuk kode, konfigurasi, skrip shell, dan kunci SSH.',
            en: 'Text editor with syntax highlighting for code, configuration, shell scripts, and SSH keys.'
          }
        ]
      },
      {
        judul: { id: 'Tampilan dan bahasa', en: 'Look and language' },
        butir: [
          {
            id: 'Antarmuka Jetpack Compose dengan Material Design 3, tema terang dan gelap otomatis.',
            en: 'A Jetpack Compose interface with Material Design 3, and automatic light and dark themes.'
          },
          {
            id: 'Bahasa antarmuka: Inggris, Indonesia, Korea, dan Mandarin.',
            en: 'Interface languages: English, Indonesian, Korean, and Mandarin.'
          }
        ]
      },
      {
        judul: { id: 'Persyaratan', en: 'Requirements' },
        butir: [
          {
            id: 'Android 12 (API 31) atau lebih baru, arsitektur arm64-v8a.',
            en: 'Android 12 (API 31) or newer, arm64-v8a.'
          },
          {
            id: 'Izin akses penyimpanan untuk mengelola seluruh berkas, dan bisa dicabut kapan saja.',
            en: 'Storage access permission to manage all files, revocable at any time.'
          },
          {
            id: 'Root hanya diperlukan untuk menjelajah area sistem.',
            en: 'Root is only needed to browse system areas.'
          }
        ]
      }
    ],
    dasar: { id: 'Prism File Explorer', en: 'Prism File Explorer' },
    ikon: '/ikon/rout-navi.png',
    bagian: 'aplikasi'
  },
  {
    nama: 'Rout Cloud',
    slug: 'rout-cloud',
    jenis: { id: 'Aplikasi Android', en: 'Android app' },
    bahasa: 'Kotlin',
    keterangan: {
      id: 'Pemusat media berbasis ekstensi, turunan CloudStream yang bisa terpasang berdampingan dengan CloudStream resmi.',
      en: 'An extension-based media centre, forked from CloudStream, that installs alongside the official CloudStream.'
    },
    halaman: '/software/rout-cloud/',
    repo: null,
    tentang: {
      id: 'Pemusat media Android yang memutar video dari ekstensi yang dipasang sendiri, turunan dari CloudStream. Paket aplikasinya com.rout.cloud, jadi Rout Cloud bisa terpasang berdampingan dengan CloudStream resmi tanpa saling menimpa, termasuk folder plugin lokalnya. Skema tautannya memakai awalan rout, seperti routplayer:// untuk memutar satu alamat video dan routrepo:// untuk menambah repo ekstensi. Layar unduhan disusun ulang: mengetuk kartu membuka panel detail, baris unduhan diberi warna menurut status, dan persen serta kecepatan ikut bergerak tanpa memuat ulang daftar. Aplikasi belum membawa sumber video sendiri, jadi ekstensi perlu dipasang lebih dulu.',
      en: 'An Android media centre that plays video from extensions you install, forked from CloudStream. Its package is com.rout.cloud, so Rout Cloud installs alongside the official CloudStream without replacing it, including its own local plugin folder. Its link schemes use the rout prefix, such as routplayer:// to play a single video address and routrepo:// to add an extension repo. The download screen was reworked: tapping a card opens a detail panel, download rows are coloured by status, and percentages and speeds keep moving without reloading the list. The app carries no video sources of its own, so extensions have to be installed first.'
    },
    fitur: [
      {
        judul: { id: 'Ekstensi dan repo', en: 'Extensions and repos' },
        butir: [
          {
            id: 'Repo ekstensi dipasang lewat tautan routrepo:// atau dengan menempelkan alamatnya di pengaturan.',
            en: 'Extension repos are added through a routrepo:// link or by pasting their address in settings.'
          },
          {
            id: 'Folder plugin lokalnya terpisah dari CloudStream, jadi kedua aplikasi tidak saling menimpa.',
            en: 'Its local plugin folder is separate from CloudStream, so the two apps do not overwrite each other.'
          }
        ]
      },
      {
        judul: { id: 'Unduhan', en: 'Downloads' },
        butir: [
          {
            id: 'Mengetuk kartu unduhan membuka panel detail berisi ringkasan dan tabel per bagian, sedangkan hapus memakai dialog sendiri.',
            en: 'Tapping a download card opens a detail panel with a summary and section tables, while deleting goes through its own dialog.'
          },
          {
            id: 'Baris dan kepala seri diberi warna menurut status: hijau selesai, biru ada progres, abu belum mulai.',
            en: 'Rows and series headers are coloured by status: green when finished, blue when in progress, grey before it starts.'
          },
          {
            id: 'Persen dan kecepatan pada baris unduhan ikut berjalan tanpa memuat ulang daftar.',
            en: 'Percentages and speeds on the download row keep moving without reloading the list.'
          }
        ]
      },
      {
        judul: { id: 'Pemutar dari tautan', en: 'Player from a link' },
        butir: [
          {
            id: 'Skema routplayer:// membuka pemutar Rout Cloud langsung dari tautan video di luar aplikasi.',
            en: 'The routplayer:// scheme opens the Rout Cloud player straight from a video link outside the app.'
          }
        ]
      },
      {
        judul: { id: 'Pembaruan', en: 'Updates' },
        butir: [
          {
            id: 'Pembaruan APK diperiksa dari rilis di repo Rout Cloud sendiri, dengan varian pre-release yang terpisah.',
            en: 'APK updates are checked against releases in the Rout Cloud repo itself, with a separate pre-release variant.'
          }
        ]
      },
      {
        judul: { id: 'Persyaratan', en: 'Requirements' },
        butir: [
          {
            id: 'Android 12 (API 31) atau lebih baru.',
            en: 'Android 12 (API 31) or newer.'
          },
          {
            id: 'Butuh ekstensi untuk memutar video, karena aplikasi tidak membawa sumber sendiri.',
            en: 'Extensions are required to play video, since the app carries no sources of its own.'
          }
        ]
      }
    ],
    dasar: { id: 'CloudStream', en: 'CloudStream' },
    ikon: '/ikon/rout-cloud.png',
    bagian: 'aplikasi'
  },
  {
    nama: 'Rout Air',
    slug: 'rout-air',
    jenis: { id: 'Aplikasi Android', en: 'Android app' },
    bahasa: 'Kotlin + Rust',
    keterangan: {
      id: 'Perekam layar bergaya OBS Studio: adegan multi-sumber, mixer audio, siaran RTMP, dan kamera dari HP lain.',
      en: 'An OBS Studio-style screen recorder: multi-source scenes, an audio mixer, RTMP streaming, and a camera fed from another phone.'
    },
    halaman: '/software/rout-air/',
    repo: null,
    tentang: {
      id: 'Perekam layar Android yang disusun seperti OBS Studio, dengan antarmuka Jetpack Compose dan Material You. Adegan bisa memuat beberapa sumber sekaligus (layar, gambar, teks, warna, media, peramban, slide show, kamera, dan audio), lengkap dengan posisi, skala, rotasi, dan crop. Rekaman disimpan sebagai MP4 H.264 dengan audio AAC, dan live RTMP memakai encoder yang sama, jadi merekam dan menyiarkan bisa berjalan bersamaan. Audio ditangani mixer bergaya OBS dengan audio internal, mikrofon, dan kanal per aplikasi. Sumber kamera datang dari aplikasi RoutAirCam di HP kedua lewat Wi-Fi lokal, karena Rout Air sendiri tidak memakai kamera perangkat. Bagian logika inti—geometri dan transformasi adegan, mixer/meter/filter audio, transisi, kebijakan dan format media, serta obrolan YouTube—berjalan di Rust lewat JNI untuk menekan pemakaian RAM dan mempercepat jalur rekam serta siaran. Komponen yang melekat pada Android seperti MediaProjection, MediaCodec, MediaMuxer, AudioRecord, dan soket RTMP tetap Kotlin.',
      en: 'An Android screen recorder laid out like OBS Studio, with a Jetpack Compose and Material You interface. A scene can hold several sources at once (screen, image, text, colour, media, browser, slide show, camera, and audio), with position, scale, rotation, and crop. Recordings are saved as MP4 H.264 with AAC audio, and live RTMP uses the same encoder, so recording and streaming can run together. Audio runs through an OBS-style mixer with internal audio, a microphone, and per-app channels. The camera source comes from the RoutAirCam app on a second phone over the local network, since Rout Air itself does not use the device camera. Parts of the core logic—scene geometry and transforms, the audio mixer, meters, and filters, transitions, media policy and formats, and YouTube chat—run in Rust through JNI to reduce memory use and speed up the recording and streaming paths. Android-specific parts such as MediaProjection, MediaCodec, MediaMuxer, AudioRecord, and RTMP sockets stay in Kotlin.'
    },
    fitur: [
      {
        judul: { id: 'Rekaman', en: 'Recording' },
        butir: [
          {
            id: 'Rekam layar ke MP4 H.264 dengan audio internal dan mikrofon, berjalan di foreground service dengan notifikasi.',
            en: 'Records the screen to MP4 H.264 with internal audio and a microphone, running in a foreground service with a notification.'
          },
          {
            id: 'Video ditulis sebagai segmen 5 menit di penyimpanan privat lalu digabung ke galeri saat berhenti; segmen yang sudah selesai bisa dipulihkan bila proses mati.',
            en: 'Video is written as five-minute segments in private storage, then joined into the gallery when you stop; finished segments can be recovered if the process dies.'
          },
          {
            id: 'Jeda dan lanjutkan tanpa memutus sesi, dengan statistik ukuran berkas, bitrate, jumlah frame, dan frame yang gagal.',
            en: 'Pause and resume without ending the session, with live statistics for file size, bitrate, frame count, and dropped frames.'
          }
        ]
      },
      {
        judul: { id: 'Studio Mode', en: 'Studio Mode' },
        butir: [
          {
            id: 'Dua panel, Pratinjau (mentah) untuk menyunting dan Program (siaran) untuk keluaran yang direkam; tombol Transisi memindahkan hasilnya.',
            en: 'Two panels, Preview (raw) for editing and Program (broadcast) for the recorded output; the Transition button moves the result across.'
          },
          {
            id: 'Transisi potong langsung, fade warna, silang, geser, sapu, sapu mask, dan stinger, masing-masing dengan durasi, arah, dan kurva kecepatan.',
            en: 'Cut, colour fade, cross, slide, wipe, mask wipe, and stinger transitions, each with its own duration, direction, and speed curve.'
          }
        ]
      },
      {
        judul: { id: 'Adegan dan audio', en: 'Scenes and audio' },
        butir: [
          {
            id: 'Sumber berlapis: layar, gambar, teks, warna, media, peramban, slide show, kamera, audio input dan output, serta grup.',
            en: 'Layered sources: screen, image, text, colour, media, browser, slide show, camera, audio input and output, and groups.'
          },
          {
            id: 'Mixer bergaya OBS dengan fader -96 sampai 0 dB, meter L/R, mute, monitoring, dan kanal per aplikasi.',
            en: 'An OBS-style mixer with a -96 to 0 dB fader, L/R meters, mute, monitoring, and per-app channels.'
          },
          {
            id: 'Filter per kanal: gain, noise gate, compressor, limiter, inversi polaritas, penyaring derau RNNoise, dan equalizer tiga band.',
            en: 'Per-channel filters: gain, noise gate, compressor, limiter, polarity invert, RNNoise suppression, and a three-band equalizer.'
          }
        ]
      },
      {
        judul: { id: 'Siaran', en: 'Streaming' },
        butir: [
          {
            id: 'RTMP dan RTMPS dari encoder yang sama dengan rekaman, sambung ulang otomatis, dan sampai tiga tujuan tambahan dengan kunci stream sendiri.',
            en: 'RTMP and RTMPS from the same encoder as the recording, automatic reconnects, and up to three extra destinations with their own stream keys.'
          },
          {
            id: 'Arsip lokal berjalan otomatis selama siaran, dan overlay live memuat obrolan YouTube serta jumlah penonton setelah login Google.',
            en: 'A local archive runs during the stream, and the live overlay shows YouTube chat and the viewer count after signing in to Google.'
          }
        ]
      },
      {
        judul: { id: 'Kamera dari HP lain', en: 'Camera from another phone' },
        butir: [
          {
            id: 'Sumber kamera menerima H.264 lewat TCP dari aplikasi RoutAirCam, dengan port bawaan 3333.',
            en: 'The camera source receives H.264 over TCP from the RoutAirCam app, on port 3333 by default.'
          },
          {
            id: 'Hanya video yang didukung; audio dari sumber kamera belum ada.',
            en: 'Only video is supported; audio from the camera source is not there yet.'
          }
        ]
      },
      {
        judul: { id: 'Inti Rust', en: 'Rust core' },
        butir: [
          {
            id: 'Logika inti yang dipindahkan berjalan di Rust lewat JNI sebagai jalur tunggal, bukan cadangan: implementasi Kotlin lamanya sudah dihapus.',
            en: 'Ported core logic runs in Rust through JNI as the single path, not a fallback: the old Kotlin implementation has been removed.'
          },
          {
            id: 'Bila pustaka native gagal dimuat, aplikasi memberi tahu lewat notifikasi alih-alih diam-diam kembali ke Kotlin.',
            en: 'If the native library fails to load, the app reports it with a notification instead of silently falling back to Kotlin.'
          },
          {
            id: 'Tujuan pemindahan: menekan pemakaian RAM dan mempercepat jalur rekam serta siaran; komponen khas Android seperti MediaProjection, MediaCodec, MediaMuxer, AudioRecord, dan soket RTMP tetap Kotlin.',
            en: 'The move aims to reduce memory use and speed up recording and streaming; Android-specific parts such as MediaProjection, MediaCodec, MediaMuxer, AudioRecord, and RTMP sockets stay in Kotlin.'
          }
        ]
      },
      {
        judul: { id: 'Persyaratan', en: 'Requirements' },
        butir: [
          {
            id: 'Android 12 (API 31) atau lebih baru.',
            en: 'Android 12 (API 31) or newer.'
          },
          {
            id: 'Izin rekam layar dan mikrofon, ditambah izin overlay serta tanpa batas baterai untuk overlay dan siaran.',
            en: 'Screen recording and microphone permissions, plus overlay and battery optimisation exemptions for overlays and streaming.'
          }
        ]
      }
    ],
    dasar: null,
    ikon: '/ikon/rout-air.png',
    bagian: 'aplikasi'
  },
  {
    nama: 'Rout Watch',
    slug: 'rout-watch',
    jenis: {
      id: 'Repo ekstensi Rout Cloud',
      en: 'Rout Cloud extension repo'
    },
    bahasa: '',
    keterangan: {
      id: 'Sumber streaming subtitle Indonesia untuk Rout Cloud.',
      en: 'An Indonesian subtitle streaming source for Rout Cloud.'
    },
    halaman: '/extensions/rout-watch/',
    repo: 'https://github.com/IfanID/rout-watch-ext',
    pasang: {
      salin: 'https://ifanid.github.io/rout-watch-ext/repo.json',
      otomatis: 'routrepo://ifanid.github.io/rout-watch-ext/repo.json',
      aplikasi: { id: 'Rout Cloud', en: 'Rout Cloud' }
    },
    dasar: null,
    ikon: '/ikon/rout-watch-ext.png',
    bagian: 'ekstensi'
  },
  {
    nama: 'Rout Ext',
    slug: 'rout-ext',
    jenis: {
      id: 'Repo ekstensi Komikku/Mihon',
      en: 'Komikku/Mihon extension repo'
    },
    bahasa: '',
    keterangan: {
      id: 'Sumber komik Indonesia untuk Komikku dan Mihon: BacaKomik, Kiryuu, Komikcast, Komiku, Shinigami, Soul Scans, dan VoraToon.',
      en: 'Indonesian comic sources for Komikku and Mihon: BacaKomik, Kiryuu, Komikcast, Komiku, Shinigami, Soul Scans, and VoraToon.'
    },
    halaman: '/extensions/rout-ext/',
    repo: 'https://github.com/IfanID/rout-ext',
    pasang: {
      salin: 'https://ifanid.github.io/rout-ext/index.json',
      otomatis:
        'mihon://extension-store?url=https%3A%2F%2Fifanid.github.io%2Frout-ext%2Findex.json',
      aplikasi: { id: 'Komikku dan Mihon', en: 'Komikku and Mihon' }
    },
    dasar: null,
    ikon: '/ikon/rout-ext.png',
    bagian: 'ekstensi'
  }
]

/* Satu tempat yang tahu proyek mana masuk bagian mana. Halaman daftar
 * memakainya untuk menulis kartu tiap proyeknya. */
export const proyekBagian = (kunci: Proyek['bagian']): Proyek[] =>
  daftarProyek.filter((proyek) => proyek.bagian === kunci)

/* Halaman penjelasan mencari proyeknya lewat slug dari URL. */
export const proyekSlug = (slug: string): Proyek | undefined =>
  daftarProyek.find((proyek) => proyek.slug === slug)

/* Bagian yang memuat proyek ini. Halaman penjelasan memakainya untuk tautan
 * kembali ke daftar bagiannya. */
export const bagianProyek = (proyek: Proyek): Bagian | undefined =>
  daftarBagian.find((bagian) => bagian.kunci === proyek.bagian)

/* Visibilitas repo GitHub. Publik kalau alamatnya ada dan bisa dibuka, privat
 * kalau kode sumbernya tidak dibuka. Kartu dan halaman penjelasan memakainya
 * untuk memberi keterangan "Repo publik" atau "Repo privat", dan tombol kode
 * sumber hanya muncul kalau reponya publik. */
export type RepoVisibilitas = 'publik' | 'privat'

export const repoVisibilitas = (proyek: Proyek): RepoVisibilitas =>
  proyek.repo ? 'publik' : 'privat'
