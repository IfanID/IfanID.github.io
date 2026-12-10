<script setup lang="ts">
import { Sun, Moon, Monitor, Check } from 'lucide-vue-next'

/* Saklar tema di kepala, mengikuti ThemeToggle Miyomi: ketuk pendek menukar
 * terang dan gelap, tekan tahan 0,5 detik membuka pilihan tiga mode.
 *
 * Miyomi menyimpan pilihannya di localStorage; di sini pilihan disimpan di
 * cookie lewat useTema supaya nilainya sudah terbaca sebelum halaman digambar
 * dan tidak ada kedip terang. */
const { t } = useI18n()
const { mode, nilaiTerpakai, pilih } = useTema()

const menu = ref(false)
const akar = ref<HTMLElement | null>(null)
let tekanTahan = false
let jam: ReturnType<typeof setTimeout> | null = null

const mulaiTekan = () => {
  tekanTahan = false
  jam = setTimeout(() => {
    tekanTahan = true
    menu.value = true
  }, 500)
}

const selesaiTekan = () => {
  if (jam) {
    clearTimeout(jam)
    jam = null
  }
  if (!tekanTahan) {
    /* Ketuk pendek: tukar terang dan gelap dari nilai yang sedang terpakai. */
    pilih(nilaiTerpakai.value === 'gelap' ? 'terang' : 'gelap')
  }
  tekanTahan = false
}

const batalTekan = () => {
  if (jam) {
    clearTimeout(jam)
    jam = null
  }
}

const pilihMode = (nilai: 'terang' | 'gelap' | 'otomatis') => {
  pilih(nilai)
  menu.value = false
}

const padaKlikLuar = (peristiwa: MouseEvent) => {
  if (akar.value && !akar.value.contains(peristiwa.target as Node)) menu.value = false
}

const pilihan = computed(() => [
  { nilai: 'terang' as const, label: t('tema.terang'), ikon: Sun },
  { nilai: 'gelap' as const, label: t('tema.gelap'), ikon: Moon },
  { nilai: 'otomatis' as const, label: t('tema.otomatis'), ikon: Monitor }
])

onMounted(() => document.addEventListener('mousedown', padaKlikLuar))
onBeforeUnmount(() => {
  document.removeEventListener('mousedown', padaKlikLuar)
  batalTekan()
})
</script>

<template>
  <div ref="akar" class="relative inline-block">
    <button
      type="button"
      class="p-2 text-[var(--text-secondary)] hover:text-[var(--brand)] hover:scale-105 active:scale-95 transition-all select-none rounded-full hover:bg-[var(--chip-bg)]"
      :aria-label="t('tema.tombol')"
      :title="t('tema.tombol')"
      @mousedown="mulaiTekan"
      @mouseup="selesaiTekan"
      @mouseleave="batalTekan"
      @touchstart.passive="mulaiTekan"
      @touchend.prevent="selesaiTekan"
      @contextmenu.prevent="menu = true"
    >
      <Sun v-if="nilaiTerpakai === 'terang'" class="w-5 h-5 transition-transform duration-300 rotate-0" />
      <Moon v-else class="w-5 h-5 transition-transform duration-300 -rotate-12" />
    </button>

    <div
      v-if="menu"
      class="absolute right-0 top-full mt-2 w-44 bg-[var(--bg-surface)]/95 backdrop-blur-xl border border-[var(--divider)]/50 rounded-2xl shadow-xl z-50 py-1.5 animate-fade-in"
    >
      <div class="px-3 py-1 text-[10px] font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-1">
        {{ t('tema.judul') }}
      </div>

      <button
        v-for="item in pilihan"
        :key="item.nilai"
        type="button"
        class="w-full flex items-center justify-between px-3 py-2 text-xs text-left transition-colors hover:bg-[var(--chip-bg)]"
        :class="mode === item.nilai ? 'text-[var(--brand)] font-semibold' : 'text-[var(--text-primary)]'"
        @click="pilihMode(item.nilai)"
      >
        <span class="flex items-center gap-2">
          <component :is="item.ikon" class="w-4 h-4" />
          {{ item.label }}
        </span>
        <Check v-if="mode === item.nilai" class="w-3.5 h-3.5" />
      </button>
    </div>
  </div>
</template>
