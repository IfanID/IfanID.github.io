<script setup lang="ts">
import { ExternalLink } from 'lucide-vue-next'
import { bagianProyek, proyekBagian, proyekSlug, repoVisibilitas, type Proyek } from '~/data/proyek'
import { ekstensiHalaman, type HalamanEkstensi } from '~/data/ekstensi'

/* Badan halaman repo ekstensi, mengikuti ExtensionDetailPage Miyomi:
 * jalan kembali, kepala dengan ikon dan nama, lalu blok pasang, bagian
 * "Tentang", daftar modul, dan tautan. Dipakai rute /extensions/<slug>/.
 *
 * Nilai Miyomi yang butuh server (rating, status pembaruan, aplikasi serasi
 * otomatis) tidak dipakai; yang ditampilkan hanya data yang benar-benar ada
 * di Rout: jenis, jumlah modul, aplikasi penerima, dan tautan. */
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
</script>

<template>
  <div class="v5-detail max-w-7xl mx-auto">
    <div class="flex flex-wrap items-center justify-between gap-3 mb-3 sm:mb-6">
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
        <span>{{ teks(proyek.jenis) }}</span>
      </div>
      <p class="v5-summary">{{ teks(halaman.ringkas) }}</p>

      <div class="v5-tags">
        <LencanaTanda :tag="teks(proyek.jenis)" warna="ekstensi" />
        <LencanaTanda :tag="teks(pasang.aplikasi)" warna="bahasa" />
        <LencanaTanda :tag="t(`repo.${visibilitas}`)" :warna="visibilitas" />
      </div>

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
      <h2>{{ teks(halaman.modulJudul) }}</h2>

      <div class="theme-prose">
        <p>{{ teks(halaman.ringkas) }}</p>
        <ul class="list-disc pl-5 space-y-1">
          <li v-for="modul in halaman.modul" :key="modul.nama">
            <strong>{{ modul.nama }}</strong>. {{ teks(modul.keterangan) }}
          </li>
        </ul>
      </div>

      <ul aria-label="Fakta">
        <li>{{ t('saring.jenis') }}: {{ teks(proyek.jenis) }}</li>
        <li>{{ t('detail.modul') }}: {{ halaman.modul.length }}</li>
        <li>{{ t('saring.aplikasi') }}: {{ teks(pasang.aplikasi) }}</li>
      </ul>
    </section>

    <section v-if="terkait.length" class="mb-6 sm:mb-8">
      <h2
        class="text-[var(--text-primary)] font-['Poppins',sans-serif] mb-4"
        style="font-size: 24px; font-weight: 600"
      >
        {{ t('detail.lainnya') }}
      </h2>

      <div class="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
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
