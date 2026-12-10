<script setup lang="ts">
import { proyekSlug } from '~/data/proyek'
import { ekstensiHalaman } from '~/data/ekstensi'

/* Halaman sendiri untuk repo ekstensi Rout Ext, pasangan dari halaman Rout
 * Watch. Badannya ditulis HalamanEkstensi.vue. */
const teks = useTeks()
const proyek = proyekSlug('rout-ext')

useSeoMeta({
  title: () => `${proyek?.nama} · IfanID`,
  description: () => teks(ekstensiHalaman['rout-ext'].ringkas)
})
</script>

<template>
  <HalamanEkstensi slug="rout-ext" />
</template>
