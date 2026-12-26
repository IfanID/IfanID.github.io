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
    <JudulHalaman :judul="t('usulan.judul')" :deskripsi="t('usulan.pengantar')" />

    <div class="mb-8">
      <KeadaanKosong :Ikon="FileText" :judul="t('usulan.belumJudul')" :pesan="t('usulan.belum')" />
    </div>

    <h2
      class="text-[var(--text-primary)] font-['Poppins',sans-serif] mb-4 flex items-center gap-2"
      style="font-size: 20px; font-weight: 600"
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
