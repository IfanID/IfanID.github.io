<script setup lang="ts">
import { GitFork, ExternalLink } from 'lucide-vue-next'
import { repoVisibilitas, type Proyek } from '~/data/proyek'

/* Kartu aplikasi daftar /software/, mengikuti AppGridCard dan AppListCard
 * Miyomi. Isinya diambil dari satu proyek Rout, jadi satu kartu cukup
 * menerima proyeknya dan pilihan tampilan.
 *
 * Bagian nilai (rating dan jumlah unduhan di Miyomi) tidak ada di sini karena
 * Rout tidak menyimpan datanya dan tidak ada server yang menghitungnya.
 * Sebagai gantinya baris bawah menunjukkan sumber kode dan asal proyeknya. */
const props = defineProps<{ proyek: Proyek; tampilan: 'grid' | 'baris' }>()

const { t } = useI18n()
const teks = useTeks()

const visibilitas = computed(() => repoVisibilitas(props.proyek))

const lencana = computed(() => [
  { tag: teks(props.proyek.jenis), warna: 'aplikasi' as const },
  ...(props.proyek.bahasa ? [{ tag: props.proyek.bahasa, warna: 'bahasa' as const }] : []),
  { tag: t(`repo.${visibilitas.value}`), warna: visibilitas.value }
])
</script>

<template>
  <!-- Grid: ikon di atas judul -->
  <div
    v-if="tampilan === 'grid'"
    class="app-grid-card list-item-cv relative p-3 sm:p-6 bg-[var(--bg-surface)] border border-[var(--divider)] rounded-2xl hover:shadow-lg hover:border-[var(--brand)] [@media(hover:hover)]:hover:-translate-y-1 active:scale-[0.98] transition-[transform,box-shadow,border-color] duration-200 text-left w-full group flex flex-col cursor-pointer h-full shadow-[0_6px_20px_0_rgba(0,0,0,0.08)]"
  >
    <div class="flex flex-col sm:flex-row items-center sm:items-start gap-2 sm:gap-4 mb-2 sm:mb-4">
      <div class="flex-shrink-0 group-hover:scale-105 transition-transform">
        <div class="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl overflow-hidden bg-[var(--bg-surface)] flex items-center justify-center" aria-hidden="true">
          <img :src="proyek.ikon" :alt="`Logo ${proyek.nama}`" class="w-full h-full object-contain" loading="lazy" decoding="async" width="64" height="64" />
        </div>
      </div>
      <div class="flex-1 min-w-0 text-center sm:text-left w-full">
        <h3 class="font-['Inter',sans-serif] text-[var(--text-primary)] mb-1 font-semibold text-sm leading-snug">
          <NuxtLinkLocale
            :to="proyek.halaman"
            class="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {{ proyek.nama }}
          </NuxtLinkLocale>
        </h3>
        <div class="app-card-badges flex items-center justify-center sm:justify-start gap-1.5 flex-wrap">
          <LencanaTanda v-for="item in lencana" :key="item.tag" :tag="item.tag" :warna="item.warna" />
        </div>
      </div>
    </div>

    <div class="flex-grow">
      <p class="text-[var(--text-secondary)] font-['Inter',sans-serif] mb-2 sm:mb-4 line-clamp-2 text-center sm:text-left overflow-hidden text-xs leading-normal">
        {{ teks(proyek.keterangan) }}
      </p>
    </div>

    <div class="listing-stats">
      <span v-if="proyek.dasar" class="listing-star" :title="t('kartu.dasar')">
        <GitFork :size="14" aria-hidden />
        {{ teks(proyek.dasar) }}
      </span>
      <a
        v-if="proyek.repo"
        :href="proyek.repo"
        target="_blank"
        rel="noopener noreferrer"
        class="listing-downloads relative z-10"
        :title="t('kartu.sumber')"
      >
        <ExternalLink :size="14" aria-hidden />
        {{ t('kartu.sumber') }}
      </a>
    </div>
  </div>

  <!-- Baris: ikon di kiri -->
  <div
    v-else
    class="list-item-cv relative flex items-center gap-3 p-3 bg-[var(--bg-surface)] border border-[var(--divider)] border-l-4 border-l-[var(--brand)] rounded-xl hover:shadow-lg hover:border-[var(--brand)] [@media(hover:hover)]:hover:scale-[1.01] active:scale-[0.99] transition-[transform,box-shadow,border-color] duration-200 w-full text-left group cursor-pointer shadow-[0_4px_12px_0_rgba(0,0,0,0.05)]"
  >
    <div class="flex-shrink-0 group-hover:scale-105 transition-transform">
      <div class="w-12 h-12 rounded-xl overflow-hidden bg-[var(--bg-surface)] flex items-center justify-center" aria-hidden="true">
        <img :src="proyek.ikon" :alt="`Logo ${proyek.nama}`" class="w-full h-full object-contain" loading="lazy" decoding="async" width="48" height="48" />
      </div>
    </div>

    <div class="flex-1 min-w-0">
      <h3 class="font-['Inter',sans-serif] text-[var(--text-primary)] truncate mb-1 font-semibold text-[15px]">
        <NuxtLinkLocale
          :to="proyek.halaman"
          class="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
        >
          {{ proyek.nama }}
        </NuxtLinkLocale>
      </h3>
      <div class="flex flex-wrap items-center gap-1.5 mb-1">
        <LencanaTanda v-for="item in lencana" :key="item.tag" :tag="item.tag" :warna="item.warna" />
      </div>
      <p class="text-[var(--text-secondary)] font-['Inter',sans-serif] text-xs line-clamp-1">
        {{ teks(proyek.keterangan) }}
      </p>
    </div>

    <div class="listing-stats is-compact">
      <span v-if="proyek.dasar" class="listing-star" :title="t('kartu.dasar')">
        <GitFork :size="14" aria-hidden />
      </span>
      <a
        v-if="proyek.repo"
        :href="proyek.repo"
        target="_blank"
        rel="noopener noreferrer"
        class="listing-downloads relative z-10"
        :title="t('kartu.sumber')"
      >
        <ExternalLink :size="14" aria-hidden />
      </a>
    </div>
  </div>
</template>
