<script setup lang="ts">
import { FileText } from 'lucide-vue-next'
import { daftarTulisan } from '~/data/blog'

/* Halaman blog mengikuti kerangka BlogPage Miyomi (judul, deskripsi, kartu
 * tulisan). Untuk sekarang daftarnya kosong, dan itu dinyatakan terus terang. */
const { t } = useI18n()

const jumlah = computed(() => daftarTulisan.length)

useHead(() => ({ title: t('blog.judul') }))
</script>

<template>
  <div class="max-w-7xl mx-auto">
    <JudulHalaman :judul="t('blog.judul')" :deskripsi="t('blog.deskripsi')" />

    <KeadaanKosong
      v-if="jumlah === 0"
      :Ikon="FileText"
      :judul="t('daftar.kosongTulisan')"
      :pesan="t('daftar.kosongJujur')"
    />
  </div>
</template>
