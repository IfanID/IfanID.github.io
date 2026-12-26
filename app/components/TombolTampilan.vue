<script setup lang="ts">
import { LayoutGrid, LayoutList } from 'lucide-vue-next'

/* Sakelar tampilan grid atau baris, mengikuti ViewToggle Miyomi: dua tombol
 * ikon berdampingan dalam satu bingkai, yang sedang dipakai ditandai aksen. */
defineProps<{ tampilan: 'grid' | 'baris' }>()
const emit = defineEmits<{ (e: 'ubah', nilai: 'grid' | 'baris'): void }>()

const { t } = useI18n()
</script>

<template>
  <div class="flex items-center overflow-hidden rounded-xl border border-[var(--divider)] bg-[var(--bg-surface)]">
    <button
      type="button"
      class="flex h-11 w-11 items-center justify-center transition-colors"
      :class="tampilan === 'grid'
        ? 'text-[var(--brand)] bg-[var(--chip-bg)]'
        : 'text-[var(--text-secondary)] hover:text-[var(--brand)] hover:bg-[var(--chip-bg)]'"
      :aria-label="t('bilah.grid')"
      :aria-pressed="tampilan === 'grid'"
      @click="emit('ubah', 'grid')"
    >
      <LayoutGrid class="w-4 h-4" :stroke-width="2" />
    </button>
    <div class="w-px h-4 bg-[var(--divider)]"></div>
    <button
      type="button"
      class="flex h-11 w-11 items-center justify-center transition-colors"
      :class="tampilan === 'baris'
        ? 'text-[var(--brand)] bg-[var(--chip-bg)]'
        : 'text-[var(--text-secondary)] hover:text-[var(--brand)] hover:bg-[var(--chip-bg)]'"
      :aria-label="t('bilah.baris')"
      :aria-pressed="tampilan === 'baris'"
      @click="emit('ubah', 'baris')"
    >
      <LayoutList class="w-4 h-4" :stroke-width="2" />
    </button>
  </div>
</template>
