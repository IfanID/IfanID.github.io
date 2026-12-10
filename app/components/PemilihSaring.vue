<script setup lang="ts">
import { ChevronDown } from 'lucide-vue-next'

/* Daftar pilihan turun untuk saring dan urut, mengikuti FilterDropdown
 * Miyomi: label kecil di atas, tombol lebar dengan panah, daftar pilihan
 * yang dibuka di atasnya.
 *
 * Pilihannya tombol karena memilih nilai tidak berpindah halaman. Menutup
 * sendiri saat diklik di luar. */
const props = defineProps<{
  label: string
  nilai: string
  opsi: readonly { nilai: string; label: string }[]
}>()

const emit = defineEmits<{ (e: 'ubah', nilai: string): void }>()

const terbuka = ref(false)
const akar = ref<HTMLElement | null>(null)

const tampil = computed(() => props.opsi.find((item) => item.nilai === props.nilai)?.label ?? props.nilai)

const padaKlikLuar = (peristiwa: MouseEvent) => {
  if (akar.value && !akar.value.contains(peristiwa.target as Node)) terbuka.value = false
}

const pilih = (nilai: string) => {
  emit('ubah', nilai)
  terbuka.value = false
}

onMounted(() => document.addEventListener('mousedown', padaKlikLuar))
onBeforeUnmount(() => document.removeEventListener('mousedown', padaKlikLuar))
</script>

<template>
  <div ref="akar" class="relative w-full min-w-0">
    <label class="block text-[var(--text-secondary)] font-['Inter',sans-serif] text-[10px] sm:text-xs mb-1 sm:mb-1.5 font-medium">
      {{ label }}
    </label>
    <button
      type="button"
      :aria-expanded="terbuka"
      class="w-full flex items-center justify-between px-2 sm:px-4 py-2 sm:py-2.5 bg-[var(--bg-surface)] border border-[var(--divider)] rounded-lg sm:rounded-xl text-[var(--text-primary)] hover:border-[var(--brand)] transition-colors font-['Inter',sans-serif] text-xs sm:text-sm min-w-0"
      @click="terbuka = !terbuka"
    >
      <span class="min-w-0 flex items-center gap-1 sm:gap-2">
        <span class="sr-only">{{ label }}</span>
        <slot name="nilai">
          <span class="truncate">{{ tampil }}</span>
        </slot>
      </span>
      <ChevronDown class="w-3 h-3 sm:w-4 sm:h-4 ml-1 sm:ml-2 flex-shrink-0 transition-transform" :class="terbuka ? 'rotate-180' : ''" />
    </button>

    <div
      v-if="terbuka"
      class="absolute top-full left-0 right-0 mt-1 bg-[var(--bg-surface)]/70 backdrop-blur-md border border-[var(--divider)] rounded-lg sm:rounded-xl shadow-lg max-h-60 overflow-y-auto z-50 scrollbar-hide"
    >
      <button
        v-for="item in opsi"
        :key="item.nilai"
        type="button"
        class="w-full text-left px-2 sm:px-4 py-2 sm:py-2.5 font-['Inter',sans-serif] text-xs sm:text-sm transition-colors"
        :class="item.nilai === nilai
          ? 'bg-[var(--chip-bg)] text-[var(--brand)] font-semibold'
          : 'text-[var(--text-primary)] hover:bg-[var(--bg-elev-1)]'"
        @click="pilih(item.nilai)"
      >
        {{ item.label }}
      </button>
    </div>
  </div>
</template>
