<script setup lang="ts">
import { Heart, ExternalLink } from 'lucide-vue-next'

/* Halaman dukung. Proyek Rout sekarang punya satu kanal dukungan resmi,
 * Trakteer, jadi halamannya menampilkan tautan itu apa adanya lalu menyebut
 * dukungan lain yang tidak memakai uang. Tidak ada tautan pembayaran lain.
 *
 * Susunannya mengikuti kartu Miyomi: kepala judul, kartu kanal, lalu daftar
 * langkah. */
const { t, tm, rt } = useI18n()

/* Alamat kanal dukungan resmi. Hanya di sini tautan pembayaran dipasang. */
const trakteer = 'https://trakteer.id/rout/gift'

const cara = computed(() => tm('dukung.cara'))

useSeoMeta({
  title: () => `${t('dukung.judul')} · Rout`,
  description: () => t('dukung.deskripsi')
})
</script>

<template>
  <div class="max-w-4xl mx-auto">
    <div class="mb-6 sm:mb-8">
      <h1
        class="text-[var(--text-primary)] font-['Poppins',sans-serif]"
        style="font-size: clamp(28px, 5vw, 40px); line-height: 1.2; font-weight: 700"
      >
        {{ t('dukung.judul') }}
      </h1>
      <p class="text-[var(--text-secondary)] font-['Inter',sans-serif]" style="font-size: 16px">
        {{ t('dukung.buka') }}
      </p>
    </div>

    <div class="mb-8 py-12 px-6 bg-[var(--bg-surface)] border border-[var(--divider)] rounded-3xl shadow-sm text-center">
      <div class="w-20 h-20 bg-[var(--bg-elev-1)] rounded-full flex items-center justify-center mx-auto mb-6">
        <Heart class="w-10 h-10 text-[var(--brand)]" aria-hidden="true" />
      </div>
      <h2
        class="text-[var(--text-primary)] font-['Poppins',sans-serif] mb-3"
        style="font-size: 22px; font-weight: 600"
      >
        Trakteer
      </h2>
      <p class="text-[var(--text-secondary)] font-['Inter',sans-serif] max-w-md mx-auto mb-6">
        {{ t('dukung.kanal') }}
      </p>
      <a
        :href="trakteer"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-xl bg-[var(--brand)] text-white font-semibold font-['Inter',sans-serif] hover:brightness-95 transition-all"
      >
        <ExternalLink :size="18" aria-hidden="true" />
        {{ t('dukung.trakteerTombol') }}
      </a>
    </div>

    <h2
      class="text-[var(--text-primary)] font-['Poppins',sans-serif] mb-4"
      style="font-size: 24px; font-weight: 600"
    >
      {{ t('dukung.caraJudul') }}
    </h2>

    <ul class="list-disc ps-5 space-y-2 mb-8">
      <li
        v-for="(butir, urut) in cara"
        :key="urut"
        class="text-[var(--text-secondary)] font-['Inter',sans-serif]"
      >
        {{ rt(butir) }}
      </li>
    </ul>

    <p class="text-[var(--text-secondary)] font-['Inter',sans-serif] text-sm">
      {{ t('dukung.catatan') }}
    </p>
  </div>
</template>
