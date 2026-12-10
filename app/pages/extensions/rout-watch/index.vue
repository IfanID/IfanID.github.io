<script setup lang="ts">
import { proyekSlug } from '~/data/proyek'
import { ekstensiHalaman } from '~/data/ekstensi'

/* Halaman sendiri untuk repo ekstensi Rout Watch. Judul dan deskripsi
 * diambil dari datanya supaya tidak menyimpang dari isi halaman; badannya
 * ditulis HalamanEkstensi.vue. */
const teks = useTeks()
const proyek = proyekSlug('rout-watch')

useSeoMeta({
  title: () => `${proyek?.nama} · IfanID`,
  description: () => teks(ekstensiHalaman['rout-watch'].ringkas)
})
</script>

<template>
  <HalamanEkstensi slug="rout-watch" />
</template>
