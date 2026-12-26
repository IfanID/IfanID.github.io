<script setup lang="ts">
/* Keadaan kosong bersama untuk blog, panduan, pencarian, dan daftar yang tidak
 * menemukan hasil, supaya kartunya seragam dan tidak dikarang isinya. */
defineProps<{
  judul: string
  pesan: string
  /** Ikon di dalam bundaran, komponen lucide. */
  Ikon?: unknown
}>()
</script>

<template>
  <div class="rounded-2xl border border-[var(--divider)] bg-[var(--bg-surface)] px-6 py-14 text-center">
    <div class="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--bg-elev-1)]">
      <component :is="Ikon" v-if="Ikon" class="h-8 w-8 text-[var(--text-secondary)] opacity-60" aria-hidden="true" />
    </div>
    <h2 class="mb-2 font-['Poppins',sans-serif] text-[var(--text-primary)]" style="font-size: 20px; font-weight: 600">
      {{ judul }}
    </h2>
    <p class="mx-auto max-w-md font-['Inter',sans-serif] text-[var(--text-secondary)]" style="font-size: 15px">
      {{ pesan }}
    </p>
  </div>
</template>
