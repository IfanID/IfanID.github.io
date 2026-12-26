<script setup lang="ts">
import { ExternalLink } from 'lucide-vue-next'
import { bagianProyek, proyekBagian, proyekSlug, repoVisibilitas, type Proyek } from '~/data/proyek'
import { ekstensiHalaman, type HalamanEkstensi } from '~/data/ekstensi'

/* Badan halaman repo ekstensi, mengikuti ExtensionDetailPage Miyomi:
 * jalan kembali, kepala dengan ikon dan nama, blok pasang, lalu kartu Tentang,
 * daftar modul, dan tautan. Dipakai rute /extensions/<slug>/.
 *
 * Nilai Miyomi yang butuh server (rating, status pembaruan, aplikasi serasi
 * otomatis) tidak dipakai; yang ditampilkan hanya data yang benar-benar ada
 * di Rout. Ringkasannya hanya ditulis sekali di kepala, jadi kartu modul tidak
 * mengulanginya lagi dan baris fakta di bawah dihapus karena isinya sudah
 * tampil di baris meta dan judul kartu. */
const props = defineProps<{ slug: string }>()

const { t } = useI18n()
const teks = useTeks()

/* Halaman ini hanya masuk akal kalau proyeknya benar-benar repo ekstensi,
 * jadi syaratnya diperiksa sekali lalu hasilnya dikunci di konstanta
 * bermakna: pemanggil di bawah tidak lagi berurusan dengan nilai kosong. */
const proyekKosong = proyekSlug(props.slug)
const halamanKosong = ekstensiHalaman[props.slug]

if (!proyekKosong || !halamanKosong || !proyekKosong.pasang) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Ekstensi tidak ditemukan'
  })
}

const proyek: Proyek = proyekKosong
const halaman: HalamanEkstensi = halamanKosong
const pasang = proyekKosong.pasang

const bagian = computed(() => bagianProyek(proyek))

/* Repo ekstensi yang dipasang dan repo kode sumbernya dua-duanya publik, jadi
 * lencananya "Repo publik". */
const visibilitas = computed(() => repoVisibilitas(proyek))

const terkait = computed(() =>
  proyekBagian(proyek.bagian).filter((item) => item.slug !== proyek.slug)
)

const labelBagian = computed(() => t(`bagian.${proyek.bagian}`))

/* Jenis repo ditulis sekali sebagai "Repo ekstensi · aplikasi penerima". */
const barisJenis = computed(() => `${t('detail.repoEkstensi')} · ${teks(pasang.aplikasi)}`)
</script>

<template>
  <div class="v5-detail max-w-7xl mx-auto">
    <div class="mb-4 sm:mb-6">
      <TombolKembali
        v-if="bagian"
        :to="bagian.halaman"
        :label="t('detail.kembali', { bagian: labelBagian })"
      />
    </div>

    <section class="v5-hero v5-extension">
      <img
        class="v5-logo"
        :src="proyek.ikon"
        alt=""
        width="128"
        height="128"
        decoding="async"
      />
      <h1>{{ proyek.nama }}</h1>
      <div class="v5-credits">
        <span>{{ barisJenis }}</span>
        <LencanaTanda :tag="t(`repo.${visibilitas}`)" :warna="visibilitas" />
      </div>
      <p class="v5-summary">{{ teks(halaman.ringkas) }}</p>

      <BlokPasang
        :salin="pasang.salin"
        :otomatis="pasang.otomatis"
        :cara="halaman.pasangIsi"
      />

      <div class="v5-links">
        <a :href="halaman.sumber" target="_blank" rel="noopener noreferrer">
          <ExternalLink :size="16" aria-hidden />
          {{ teks(halaman.tautanSumber) }}
        </a>
      </div>
    </section>

    <section class="v5-about">
      <h2>{{ t('detail.tentangRepo') }}</h2>
      <p class="v5-teks">{{ teks(halaman.tentang) }}</p>
    </section>

    <section class="v5-about">
      <h2>{{ teks(halaman.modulJudul) }} ({{ halaman.modul.length }})</h2>

      <ul class="v5-modul">
        <li v-for="modul in halaman.modul" :key="modul.nama">
          <strong>{{ modul.nama }}</strong>
          <span>{{ teks(modul.keterangan) }}</span>
        </li>
      </ul>
    </section>

    <section v-if="terkait.length" class="v5-more">
      <h2>{{ t('detail.lainnya') }}</h2>
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        <KartuEkstensi
          v-for="item in terkait"
          :key="item.slug"
          :proyek="item"
          tampilan="grid"
        />
      </div>
    </section>
  </div>
</template>
