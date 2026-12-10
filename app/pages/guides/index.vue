<script setup lang="ts">
import { BookOpen } from 'lucide-vue-next'
import { daftarPanduan } from '~/data/panduan'

/* Halaman panduan mengikuti kerangka GuidesPage Miyomi (judul, deskripsi,
 * kotak cari, kartu panduan). Untuk sekarang daftarnya kosong, dan itu
 * dinyatakan terus terang: keadaannya memakai gaya kartu kosong Miyomi, bukan
 * diisi contoh karangan. */
const { t } = useI18n()

const jumlah = computed(() => daftarPanduan.length)

useHead(() => ({ title: t('guides.judul') }))
</script>

<template>
  <div class="max-w-7xl mx-auto">
    <div class="mb-6 sm:mb-8">
      <div class="flex items-center gap-3">
        <h1
          class="text-[var(--text-primary)] font-['Poppins',sans-serif]"
          style="font-size: clamp(28px, 5vw, 40px); line-height: 1.2; font-weight: 700"
        >
          {{ t('guides.judul') }}
        </h1>
      </div>
      <p class="text-[var(--text-secondary)] font-['Inter',sans-serif]" style="font-size: 16px">
        {{ t('guides.deskripsi') }}
      </p>
    </div>

    <div class="mb-16">
      <div v-if="jumlah === 0" class="text-center py-20 bg-[var(--bg-surface)] border border-[var(--divider)] rounded-3xl shadow-sm">
        <div class="w-20 h-20 bg-[var(--bg-elev-1)] rounded-full flex items-center justify-center mx-auto mb-6">
          <BookOpen class="w-10 h-10 text-[var(--text-secondary)] opacity-50" />
        </div>
        <h2 class="text-xl font-['Poppins',sans-serif] text-[var(--text-primary)] font-semibold mb-2">
          {{ t('daftar.kosongPanduan') }}
        </h2>
        <p class="text-[var(--text-secondary)] font-['Inter',sans-serif] max-w-md mx-auto">
          {{ t('daftar.kosongJujur') }}
        </p>
      </div>
    </div>
  </div>
</template>
