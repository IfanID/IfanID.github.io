<script setup lang="ts">
import { ExternalLink, GitFork } from 'lucide-vue-next'
import { bagianProyek, proyekBagian, repoVisibilitas, type Proyek } from '~/data/proyek'

/* Badan halaman penjelasan aplikasi, mengikuti AppDetailPage Miyomi: jalan
 * kembali, kepala berisi ikon, nama, ringkasan, dan tombol repo, lalu karya
 * lain di bagian yang sama.
 *
 * Nilai Miyomi yang butuh server (rating komunitas, tangkapan layar, meta
 * rilis GitHub, jumlah unduhan) tidak ada di sini. Ringkasannya hanya ditulis
 * sekali di kepala, jadi kartu "Tentang" yang mengulanginya beserta fakta yang
 * sudah tampil di baris meta tidak lagi dipakai. Dipakai rute /software/<slug>/. */
const props = defineProps<{ proyek: Proyek }>()

const { t } = useI18n()
const teks = useTeks()

const bagian = computed(() => bagianProyek(props.proyek))

/* Keterangan visibilitas repo: publik atau privat. */
const visibilitas = computed(() => repoVisibilitas(props.proyek))

/* Karya lain di bagian yang sama, sebagai jalan masuk berikutnya. */
const terkait = computed(() =>
  proyekBagian(props.proyek.bagian).filter((item) => item.slug !== props.proyek.slug)
)

/* Baris kecil jenis dan bahasa. Bahasa kosong tidak menyisakan pemisah. */
const barisJenis = computed(() =>
  [teks(props.proyek.jenis), props.proyek.bahasa].filter(Boolean).join(' · ')
)

const labelBagian = computed(() => t(`bagian.${props.proyek.bagian}`))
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
        <LencanaTanda :tag="t(`repo.${visibilitas}`)" :warna="visibilitas" />
      </div>
      <p class="v5-summary">{{ teks(proyek.keterangan) }}</p>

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

      <div v-if="proyek.dasar" class="v5-fork">
        <GitFork :size="17" aria-hidden />
        <span>{{ t('detail.dasar') }} {{ teks(proyek.dasar) }}</span>
      </div>
    </section>

    <section v-if="terkait.length" class="v5-more">
      <h2>{{ t('detail.lainnya') }}</h2>
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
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
