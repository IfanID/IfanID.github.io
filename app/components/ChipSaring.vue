<script setup lang="ts">
/* Cincin saring untuk halaman pencarian, mengikuti FilterChip Miyomi: yang
 * sedang dipakai berlatar aksen, sisanya berlatar samar. */
defineProps<{ label: string; terpilih?: boolean }>()
defineEmits<{ (e: 'pilih'): void }>()
</script>

<template>
  <button
    type="button"
    class="min-h-10 rounded-xl px-4 py-2 font-['Inter',sans-serif] text-sm transition-colors"
    :class="terpilih
      ? 'bg-[var(--brand)] text-white font-semibold'
      : 'bg-[var(--chip-bg)] text-[var(--text-primary)] hover:bg-[var(--brand)] hover:text-white'"
    @click="$emit('pilih')"
  >
    {{ label }}
  </button>
</template>
