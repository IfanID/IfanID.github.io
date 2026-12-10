<script setup lang="ts">
import { ShieldAlert } from 'lucide-vue-next'

/* Halaman status untuk permintaan yang tidak diizinkan. Situs ini tidak
 * membuka apa pun di sini: halamannya cuma mencatat bahwa aksesnya ditolak,
 * lalu menawarkan jalan kembali ke beranda. */
const { t } = useI18n()

useSeoMeta({
  title: () => `${t('tanpaIzin.judul')} · Rout`,
  description: () => t('tanpaIzin.deskripsi')
})
</script>

<template>
  <div class="max-w-2xl mx-auto text-center py-16 sm:py-24">
    <div class="w-20 h-20 bg-[var(--bg-elev-1)] rounded-full flex items-center justify-center mx-auto mb-6">
      <ShieldAlert class="w-10 h-10 text-[var(--text-secondary)] opacity-60" aria-hidden="true" />
    </div>

    <h1
      class="text-[var(--text-primary)] font-['Poppins',sans-serif] mb-3"
      style="font-size: clamp(28px, 5vw, 40px); line-height: 1.2; font-weight: 700"
    >
      {{ t('tanpaIzin.judul') }}
    </h1>
    <p class="text-[var(--text-secondary)] font-['Inter',sans-serif] max-w-md mx-auto mb-8">
      {{ t('tanpaIzin.pengantar') }}
    </p>

    <NuxtLinkLocale
      to="/"
      class="inline-flex items-center justify-center min-h-12 px-6 rounded-xl bg-[var(--brand)] text-white font-semibold font-['Inter',sans-serif] hover:brightness-95 transition-all"
    >
      {{ t('tanpaIzin.kembali') }}
    </NuxtLinkLocale>
  </div>
</template>
