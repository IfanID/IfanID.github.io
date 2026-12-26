<script setup lang="ts">
import { BookOpen } from 'lucide-vue-next'
import { daftarPanduan } from '~/data/panduan'

/* Halaman panduan mengikuti kerangka GuidesPage Miyomi (judul, deskripsi,
 * kartu panduan). Untuk sekarang daftarnya kosong, dan itu dinyatakan terus
 * terang: keadaannya memakai keadaan kosong bersama, bukan diisi contoh
 * karangan. */
const { t } = useI18n()

const jumlah = computed(() => daftarPanduan.length)

useHead(() => ({ title: t('guides.judul') }))
</script>

<template>
  <div class="max-w-7xl mx-auto">
    <JudulHalaman :judul="t('guides.judul')" :deskripsi="t('guides.deskripsi')" />

    <KeadaanKosong
      v-if="jumlah === 0"
      :Ikon="BookOpen"
      :judul="t('daftar.kosongPanduan')"
      :pesan="t('daftar.kosongJujur')"
    />
  </div>
</template>
