<script setup lang="ts">
import { proyekSlug } from '~/data/proyek'

const teks = useTeks()

/* Rute halaman penjelasan karya aplikasi. Slug yang alamatnya bukan di
 * /software/ ditolak supaya satu proyek tidak punya dua alamat yang keduanya
 * hidup. */
const proyek = proyekSlug(String(useRoute().params.slug))

if (!proyek || !proyek.halaman.startsWith('/software/')) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Proyek tidak ditemukan'
  })
}

useSeoMeta({
  title: () => `${proyek.nama} · IfanID`,
  description: () => teks(proyek.keterangan)
})
</script>

<template>
  <HalamanProyek :proyek="proyek" />
</template>
