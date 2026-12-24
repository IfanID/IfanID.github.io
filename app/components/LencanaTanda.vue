<script setup lang="ts">
/* Lencana kecil untuk jenis, bahasa, dan status, mengikuti TagBadge Miyomi:
 * latar pastel tetap dengan teks berwarna, bukan warna tema, supaya tiap
 * jenis tetap mudah dibedakan. */
const props = defineProps<{
  tag: string
  /** Kelompok warna; kalau kosong dipakai abu-abu netral. */
  warna?: 'aplikasi' | 'ekstensi' | 'bahasa' | 'publik' | 'privat' | 'netral'
}>()

const peta: Record<string, { bg: string; text: string }> = {
  aplikasi: { bg: '#E8F4FF', text: '#4573C4' },
  ekstensi: { bg: '#F4E8FF', text: '#8845C4' },
  bahasa: { bg: '#F3F4F6', text: '#4B5563' },
  publik: { bg: '#E6F7EE', text: '#1F7A4D' },
  privat: { bg: '#FFF4E5', text: '#B26A00' },
  netral: { bg: '#F3F4F6', text: '#4B5563' }
}

const gaya = computed(() => {
  const warna = peta[props.warna ?? 'netral'] ?? peta.netral
  return { backgroundColor: warna.bg, color: warna.text, fontWeight: 500 }
})
</script>

<template>
  <span class="px-2 py-0.5 rounded-md text-xs font-['Inter',sans-serif]" :style="gaya">
    {{ tag }}
  </span>
</template>
