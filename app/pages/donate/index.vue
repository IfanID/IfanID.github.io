<script setup lang="ts">
import { Heart } from 'lucide-vue-next'

/* Halaman dukung. Proyek Rout belum punya kanal donasi, jadi halamannya
 * mencatat keadaan itu apa adanya lalu menyebut dukungan yang benar-benar
 * bisa dilakukan sekarang. Tidak ada tautan pembayaran yang dikarang.
 *
 * Susunannya mengikuti kartu Miyomi: kepala judul, kartu keadaan kosong, lalu
 * daftar langkah. */
const { t, tm, rt } = useI18n()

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

    <div class="mb-8 text-center py-16 px-6 bg-[var(--bg-surface)] border border-[var(--divider)] rounded-3xl shadow-sm">
      <div class="w-20 h-20 bg-[var(--bg-elev-1)] rounded-full flex items-center justify-center mx-auto mb-6">
        <Heart class="w-10 h-10 text-[var(--text-secondary)] opacity-50" aria-hidden="true" />
      </div>
      <p class="text-[var(--text-secondary)] font-['Inter',sans-serif] max-w-md mx-auto">
        {{ t('dukung.kanal') }}
      </p>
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
