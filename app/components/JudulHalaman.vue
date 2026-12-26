<script setup lang="ts">
/* Kepala halaman bersama untuk seluruh situs: satu h1 dan satu kalimat
 * pengantar. Dulu tiap halaman menyalin sendiri ukuran dan jaraknya, jadi
 * tebal huruf dan ruang di bawah judul berbeda-beda. */
defineProps<{
  judul: string
  deskripsi?: string
  /** Ikon opsional di kiri judul, komponen lucide. */
  Ikon?: unknown
}>()
</script>

<template>
  <header class="mb-6 sm:mb-8">
    <div class="flex items-center gap-3">
      <component :is="Ikon" v-if="Ikon" class="h-7 w-7 shrink-0 text-[var(--brand)]" aria-hidden="true" />
      <h1
        class="font-['Poppins',sans-serif] text-[var(--text-primary)]"
        style="font-size: clamp(30px, 5vw, 40px); line-height: 1.15; font-weight: 700"
      >
        {{ judul }}
      </h1>
    </div>
    <p
      v-if="deskripsi"
      class="mt-2 font-['Inter',sans-serif] text-[var(--text-secondary)]"
      style="font-size: 16px"
    >
      {{ deskripsi }}
    </p>
  </header>
</template>
