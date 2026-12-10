<script setup lang="ts">
import { ExternalLink, GitFork } from 'lucide-vue-next'
import { bagianProyek, proyekBagian, type Proyek } from '~/data/proyek'

/* Badan halaman penjelasan aplikasi, mengikuti AppDetailPage Miyomi: jalan
 * kembali, kepala berisi ikon dan nama, ringkasan, lencana, tombol repo, lalu
 * bagian "Tentang" dengan dasar kodenya, dan karya lain di bagian yang sama.
 *
 * Nilai Miyomi yang butuh server (rating komunitas, tangkapan layar, meta
 * rilis GitHub, dan jumlah unduhan) tidak ada di sini karena Rout tidak
 * menyimpan datanya. Sebagai gantinya kepala menampilkan tombol repo dan
 * fakta dasar kode. Dipakai rute /software/<slug>/. */
const props = defineProps<{ proyek: Proyek }>()

const { t } = useI18n()
const teks = useTeks()

const bagian = computed(() => bagianProyek(props.proyek))

/* Karya lain di bagian yang sama, sebagai jalan masuk berikutnya. */
const terkait = computed(() =>
  proyekBagian(props.proyek.bagian).filter((item) => item.slug !== props.proyek.slug)
)

/* Baris kecil jenis dan bahasa. Bahasa kosong tidak menyisakan pemisah. */
const barisJenis = computed(() =>
  [teks(props.proyek.jenis), props.proyek.bahasa].filter(Boolean).join(' · ')
)

/* Alamat repo panjang; awalan protokolnya dipangkas di teks tautan saja. */
const alamatTampil = (alamat: string) => alamat.replace(/^https?:\/\//, '')

const labelBagian = computed(() => t(`bagian.${props.proyek.bagian}`))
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

    <section class="v5-hero">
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
      </div>
      <p class="v5-summary">{{ teks(proyek.keterangan) }}</p>

      <div class="v5-tags">
        <LencanaTanda :tag="teks(proyek.jenis)" warna="aplikasi" />
      </div>

      <a
        v-if="proyek.repo"
        class="v5-primary"
        :href="proyek.repo"
        target="_blank"
        rel="noopener noreferrer"
      >
        <ExternalLink :size="18" aria-hidden />
        {{ t('detail.sumber') }}
      </a>
      <p v-else class="v5-credits">{{ t('detail.sumberTertutup') }}</p>

      <div v-if="proyek.repo" class="v5-links">
        <a :href="proyek.repo" target="_blank" rel="noopener noreferrer">
          <ExternalLink :size="16" aria-hidden />
          {{ alamatTampil(proyek.repo) }}
        </a>
      </div>
    </section>

    <section class="v5-about">
      <h2>{{ t('detail.tentang') }} {{ proyek.nama }}</h2>
      <div class="theme-prose">
        <p>{{ teks(proyek.keterangan) }}</p>
      </div>

      <div v-if="proyek.dasar" class="v5-fork">
        <GitFork :size="17" aria-hidden />
        <span>{{ t('detail.dasar') }} {{ teks(proyek.dasar) }}</span>
      </div>

      <ul aria-label="Fakta">
        <li>{{ t('saring.jenis') }}: {{ teks(proyek.jenis) }}</li>
        <li v-if="proyek.bahasa">{{ t('saring.bahasa') }}: {{ proyek.bahasa }}</li>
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
        <KartuAplikasi
          v-for="item in terkait"
          :key="item.slug"
          :proyek="item"
          tampilan="grid"
        />
      </div>
    </section>
  </div>
</template>
