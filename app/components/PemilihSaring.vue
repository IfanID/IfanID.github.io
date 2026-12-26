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
    <label class="mb-1.5 block font-['Inter',sans-serif] text-xs font-medium text-[var(--text-secondary)]">
      {{ label }}
    </label>
    <button
      type="button"
      :aria-expanded="terbuka"
      class="flex min-h-11 w-full min-w-0 items-center justify-between rounded-xl border border-[var(--divider)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-['Inter',sans-serif] text-sm text-[var(--text-primary)] transition-colors hover:border-[var(--brand)]"
      @click="terbuka = !terbuka"
    >
      <span class="flex min-w-0 items-center gap-2">
        <span class="sr-only">{{ label }}</span>
        <slot name="nilai">
          <span class="truncate">{{ tampil }}</span>
        </slot>
      </span>
      <ChevronDown class="ml-2 h-4 w-4 flex-shrink-0 transition-transform" :class="terbuka ? 'rotate-180' : ''" />
    </button>

    <div
      v-if="terbuka"
      class="absolute left-0 right-0 top-full z-50 mt-1 max-h-60 overflow-y-auto rounded-xl border border-[var(--divider)] bg-[var(--bg-surface)]/70 shadow-lg backdrop-blur-md scrollbar-hide"
    >
      <button
        v-for="item in opsi"
        :key="item.nilai"
        type="button"
        class="w-full px-3.5 py-2.5 text-left font-['Inter',sans-serif] text-sm transition-colors"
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
