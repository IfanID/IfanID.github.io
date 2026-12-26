<script setup lang="ts">
import { GitFork, ExternalLink } from 'lucide-vue-next'
import { repoVisibilitas, type Proyek } from '~/data/proyek'

/* Kartu aplikasi daftar /software/, mengikuti AppGridCard dan AppListCard
 * Miyomi. Isinya diambil dari satu proyek Rout, jadi satu kartu cukup
 * menerima proyeknya dan pilihan tampilan.
 *
 * Satu baris meta memuat bahasa dan status repo. Jenis tidak diulang di sini
 * karena semua aplikasi berjenis sama; jenisnya ditulis di halaman
 * penjelasannya. Bagian nilai Miyomi (rating dan jumlah unduhan) tidak ada
 * karena Rout tidak menyimpan datanya. */
const props = defineProps<{ proyek: Proyek; tampilan: 'grid' | 'baris' }>()

const { t } = useI18n()
const teks = useTeks()

const visibilitas = computed(() => repoVisibilitas(props.proyek))

/* Bahasa kosong tidak menyisakan pemisah; status repo selalu paling belakang. */
const meta = computed(() => [
  ...(props.proyek.bahasa ? [props.proyek.bahasa] : []),
  t(`repo.${visibilitas.value}`)
])
</script>

<template>
  <!-- Grid: kepala bertumpuk, kaki rata bawah -->
  <div
    v-if="tampilan === 'grid'"
    class="list-item-cv group relative flex h-full w-full cursor-pointer flex-col rounded-2xl border border-[var(--divider)] bg-[var(--bg-surface)] p-4 text-left transition-[transform,box-shadow,border-color] duration-200 hover:border-[var(--brand)] hover:shadow-lg focus-within:border-[var(--brand)] focus-within:ring-2 focus-within:ring-[var(--brand)] [@media(hover:hover)]:hover:-translate-y-0.5"
  >
    <div class="flex items-center gap-3">
      <div class="flex h-12 w-12 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[var(--bg-surface)]" aria-hidden="true">
        <img :src="proyek.ikon" :alt="`Logo ${proyek.nama}`" class="h-full w-full object-contain" loading="lazy" decoding="async" width="48" height="48" />
      </div>
      <div class="min-w-0 flex-1">
        <h3 class="truncate font-['Inter',sans-serif] text-sm font-semibold text-[var(--text-primary)]">
          <NuxtLinkLocale
            :to="proyek.halaman"
            class="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {{ proyek.nama }}
          </NuxtLinkLocale>
        </h3>
        <p class="mt-0.5 truncate font-['Inter',sans-serif] text-xs text-[var(--text-secondary)]">
          <template v-for="(bagian, urut) in meta" :key="urut">
            <span v-if="urut > 0" aria-hidden="true"> · </span>
            <span :class="urut === meta.length - 1 ? `repo-${visibilitas}` : ''">{{ bagian }}</span>
          </template>
        </p>
      </div>
    </div>

    <p class="mt-3 line-clamp-2 flex-1 font-['Inter',sans-serif] text-xs leading-normal text-[var(--text-secondary)]">
      {{ teks(proyek.keterangan) }}
    </p>

    <div class="kartu-kaki">
      <span v-if="proyek.dasar" class="kartu-kaki__info" :title="`${t('kartu.dasar')} ${teks(proyek.dasar)}`">
        <GitFork :size="14" aria-hidden />
        {{ t('kartu.dasar') }} {{ teks(proyek.dasar) }}
      </span>
      <a
        v-if="proyek.repo"
        :href="proyek.repo"
        target="_blank"
        rel="noopener noreferrer"
        class="kartu-kaki__tautan relative z-10"
      >
        <ExternalLink :size="14" aria-hidden />
        {{ t('kartu.sumber') }}
      </a>
    </div>
  </div>

  <!-- Baris: semuanya dalam satu baris mendatar -->
  <div
    v-else
    class="list-item-cv group relative flex w-full cursor-pointer items-center gap-3 rounded-xl border border-[var(--divider)] bg-[var(--bg-surface)] p-3 text-left transition-[transform,box-shadow,border-color] duration-200 hover:border-[var(--brand)] hover:shadow-md focus-within:border-[var(--brand)] focus-within:ring-2 focus-within:ring-[var(--brand)]"
  >
    <div class="flex h-12 w-12 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[var(--bg-surface)]" aria-hidden="true">
      <img :src="proyek.ikon" :alt="`Logo ${proyek.nama}`" class="h-full w-full object-contain" loading="lazy" decoding="async" width="48" height="48" />
    </div>

    <div class="min-w-0 flex-1">
      <h3 class="truncate font-['Inter',sans-serif] text-[15px] font-semibold text-[var(--text-primary)]">
        <NuxtLinkLocale
          :to="proyek.halaman"
          class="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
        >
          {{ proyek.nama }}
        </NuxtLinkLocale>
      </h3>
      <p class="mt-0.5 truncate font-['Inter',sans-serif] text-xs text-[var(--text-secondary)]">
        <template v-for="(bagian, urut) in meta" :key="urut">
          <span v-if="urut > 0" aria-hidden="true"> · </span>
          <span :class="urut === meta.length - 1 ? `repo-${visibilitas}` : ''">{{ bagian }}</span>
        </template>
      </p>
      <p class="mt-0.5 truncate font-['Inter',sans-serif] text-xs text-[var(--text-secondary)]">
        {{ teks(proyek.keterangan) }}
      </p>
    </div>

    <a
      v-if="proyek.repo"
      :href="proyek.repo"
      target="_blank"
      rel="noopener noreferrer"
      class="kartu-kaki__tautan relative z-10"
    >
      <ExternalLink :size="14" aria-hidden />
      {{ t('kartu.sumber') }}
    </a>
  </div>
</template>
