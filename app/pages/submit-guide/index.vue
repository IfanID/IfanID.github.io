<script setup lang="ts">
import { FileText, Mail } from 'lucide-vue-next'

/* Halaman usulan panduan. Situs ini statis dan tidak punya penerima di server,
 * jadi tidak ada formulir: kotak isian yang tidak mengirim ke mana pun lebih
 * buruk daripada tidak ada kotak. Yang ditulis adalah cara mengirim yang
 * benar-benar jalan sekarang. */
const { t } = useI18n()

useSeoMeta({
  title: () => `${t('usulan.judul')} · Rout`,
  description: () => t('usulan.deskripsi')
})
</script>

<template>
  <div class="max-w-3xl mx-auto">
    <div class="mb-6 sm:mb-8">
      <h1
        class="text-[var(--text-primary)] font-['Poppins',sans-serif]"
        style="font-size: clamp(28px, 5vw, 40px); line-height: 1.2; font-weight: 700"
      >
        {{ t('usulan.judul') }}
      </h1>
      <p class="text-[var(--text-secondary)] font-['Inter',sans-serif]" style="font-size: 16px">
        {{ t('usulan.pengantar') }}
      </p>
    </div>

    <div class="mb-8 text-center py-16 px-6 bg-[var(--bg-surface)] border border-[var(--divider)] rounded-3xl shadow-sm">
      <div class="w-20 h-20 bg-[var(--bg-elev-1)] rounded-full flex items-center justify-center mx-auto mb-6">
        <FileText class="w-10 h-10 text-[var(--text-secondary)] opacity-50" aria-hidden="true" />
      </div>
      <p class="text-[var(--text-secondary)] font-['Inter',sans-serif] max-w-md mx-auto">
        {{ t('usulan.belum') }}
      </p>
    </div>

    <h2
      class="text-[var(--text-primary)] font-['Poppins',sans-serif] mb-4 flex items-center gap-2"
      style="font-size: 24px; font-weight: 600"
    >
      <Mail class="w-5 h-5 text-[var(--brand)]" aria-hidden="true" />
      {{ t('usulan.kirimJudul') }}
    </h2>

    <p class="text-[var(--text-secondary)] font-['Inter',sans-serif]">
      {{ t('usulan.kirim') }}
      <a
        href="mailto:routbase.app@gmail.com"
        class="text-[var(--brand)] font-semibold underline underline-offset-2"
      >
        routbase.app@gmail.com
      </a>
    </p>
  </div>
</template>
