<script setup lang="ts">
import { ArrowLeft } from 'lucide-vue-next'

/* Tombol kembali halaman rinci, mengikuti BackButton Miyomi: di layar sempit
 * bundaran ikon, di layar lebar pil berbingkai dengan label. Dipakai
 * NuxtLinkLocale supaya pindah bahasa ikut membawa halaman ini ke pasangannya. */
defineProps<{ to: string; label: string }>()
</script>

<template>
  <NuxtLinkLocale
    :to="to"
    :aria-label="label"
    class="group flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--brand)] transition-all font-medium outline-none sm:px-4 sm:py-2 sm:rounded-xl sm:text-sm sm:border sm:border-[var(--divider)] sm:bg-[var(--bg-surface)] sm:hover:bg-[var(--bg-elev-1)] sm:hover:border-[var(--brand)] sm:shadow-sm"
  >
    <span class="flex sm:hidden items-center justify-center w-10 h-10 rounded-full bg-[var(--bg-surface)] border border-[var(--divider)] group-hover:border-[var(--brand)] shadow-sm transition-all">
      <ArrowLeft class="w-5 h-5" />
    </span>
    <ArrowLeft class="hidden sm:block w-4 h-4" />
    <span class="hidden sm:inline">{{ label }}</span>
  </NuxtLinkLocale>
</template>
