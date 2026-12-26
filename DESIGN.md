# Arah Desain rout-web

Dokumen ini menulis arah tampilan situs supaya perubahan berikutnya tidak
menebak-nebak. Batasnya jelas: **komposisinya tetap milik Miyomi**, yang diatur
di sini hanya kerapian di dalamnya — jarak, ukuran huruf, bentuk kartu, dan
keadaan halaman. Kalau sebuah keputusan menuntut tampilan yang tidak ada di
Miyomi, keputusan itu harus dibicarakan lebih dulu, bukan ditambahkan diam-diam.

## Prinsip

1. **Satu halaman, satu `h1`.** Judul halaman memakai `JudulHalaman.vue`, bukan
   salinan ukuran huruf di tiap berkas.
2. **Tidak mengulang isi.** Ringkasan proyek ditulis sekali di kepala halaman
   rinci. Fakta yang sudah tampil di baris meta tidak diulang di kartu lain.
3. **Kartu seragam.** Semua kartu daftar memakai satu anatomi: logo, nama,
   baris meta, keterangan, lalu kaki kartu. Tinggi kartu dalam satu grid rata.
4. **Keadaan kosong jujur.** Daftar kosong memakai `KeadaanKosong.vue` dengan
   kalimat apa adanya, tidak diisi contoh karangan.
5. **Tenang.** Tidak ada animasi hiasan. Gerak hanya untuk memberi umpan balik
   (`hover`, `focus`, transisi warna) dan tetap singkat.

## Jarak

Skala jarak yang dipakai: **4 / 8 / 12 / 16 / 24 px**. Nilai di luar skala
hanya boleh untuk padding bingkai halaman.

| Keperluan | HP | Layar lebar |
| :--- | :--- | :--- |
| Antara judul halaman dan isinya | 24 px | 32 px |
| Antara dua bagian halaman | 16 px | 24 px |
| Di dalam kartu | 16 px | 16 px |
| Padding kartu rinci | 20 px | 28 px |
| Antara baris daftar | 12 px | 16 px |

## Huruf

| Peran | Ukuran | Bobot | Keluarga |
| :--- | :--- | :--- | :--- |
| `h1` halaman | `clamp(30px, 5vw, 40px)` | 700 | Poppins |
| `h1` kepala rinci | `clamp(26px, 4vw, 36px)` | 700 | Poppins |
| `h2` bagian | 20 px | 600 | Poppins |
| Isi | 15–16 px | 400 | Inter |
| Meta kartu | 12 px | 400 | Inter |
| Nama kartu | 14–15 px | 600 | Inter |

Tinggi baris isi 1.55–1.65. Jarak huruf judul rapat (`-.02em` sampai `-.03em`),
isi normal.

## Warna dan bentuk

- Palet Miyomi dipakai apa adanya, termasuk tema gelapnya. Tidak ada warna baru
  selain dua token status repo (`--repo-publik`, `--repo-privat`).
- Radius: kartu daftar 16 px, kontrol (tombol, isian, pilihan) 12 px, lencana
  6 px.
- Garis pemisah selalu `var(--divider)`, tidak pernah abu-abu bebas.
- Fokus keyboard: cincin 2 px `var(--brand)` dengan jarak 2 px, seragam untuk
  semua kontrol (`:focus-visible` di `main.css`).

## Kontrol

- Tinggi minimum kontrol 44 px, tombol aksi utama 48 px.
- Tombol aksi utama memakai `.tombol-utama` (`main.css`) di halaman informasi
  dan `.v5-primary` di kepala halaman rinci.
- Saringan memakai `PemilihSaring.vue` (label di atas, kontrol selebar kolom),
  tampilan grid/baris memakai `TombolTampilan.vue`.
- Lencana hanya untuk status repo: `Repo publik` (hijau) atau `Repo privat`
  (jingga). Jenis, bahasa, dan aplikasi penerima ditulis sebagai teks meta
  satu baris, bukan lencana.

## Keadaan halaman

- **Kosong:** kartu `KeadaanKosong.vue` — ikon dalam bundaran, judul 20 px
  semibold, satu kalimat penjelas.
- **Tidak cocok (pencarian/saringan):** keadaan kosong yang sama, dengan
  kalimat yang menyebut kata atau saringan yang dipakai.
- **Galat:** `app/error.vue` menulis rangkanya sendiri; tombol kembali ke
  beranda memakai `.tombol-utama`.

## Yang sengaja tidak ada

Rating komunitas, jumlah unduhan, tangkapan layar dinamis, meta rilis GitHub,
panel masukan, dan formulir kiriman. Semuanya butuh server, dan situs ini
statis. Penggantinya kalimat jujur, bukan angka atau kotak isian kosong.
