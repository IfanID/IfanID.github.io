<script setup lang="ts">
import { Home, Smartphone, Puzzle, BookOpen, Menu } from 'lucide-vue-next'

/* Bilah bawah tetap di layar sempit, mengikuti BottomNavigation Miyomi:
 * Beranda, Aplikasi, Ekstensi, Panduan, dan tab Menu yang membuka laci.
 *
 * Di Miyomi tab yang sedang dibaca ikut panel laci: saat laci terbuka, tab
 * Menu yang menyala. Perilaku itu dipertahankan. */
const { t } = useI18n()
const rute = useRoute()
const { terbuka: laciTerbuka, alih: alihLaci } = useLaci()

const aktif = (jalur: string, cocok: (p: string) => boolean) => cocok(rute.path) && !laciTerbuka.value

const tab = computed(() => [
  { label: t('menu.home'), ke: '/', ikon: Home, cocok: (p: string) => p === '/', nyala: aktif('/', (p) => p === '/') },
  { label: t('menu.software'), ke: '/software/', ikon: Smartphone, cocok: (p: string) => p.startsWith('/software'), nyala: aktif('/software', (p) => p.startsWith('/software')) },
  { label: t('menu.extensions'), ke: '/extensions/', ikon: Puzzle, cocok: (p: string) => p.startsWith('/extensions'), nyala: aktif('/extensions', (p) => p.startsWith('/extensions')) },
  { label: t('menu.guides'), ke: '/guides/', ikon: BookOpen, cocok: (p: string) => p.startsWith('/guides'), nyala: aktif('/guides', (p) => p.startsWith('/guides')) },
  { label: t('laci.judul'), ikon: Menu, nyala: laciTerbuka.value, tombol: true }
])
</script>

<template>
  <div
    class="fixed bottom-0 left-0 right-0 z-[999] md:hidden bg-[var(--bg-page)]/95 backdrop-blur-sm border-t border-[var(--divider)]/50 shadow-[0_-4px_24px_-4px_rgba(0,0,0,0.08)] flex items-center justify-around px-2"
    :style="{ height: 'calc(4rem + env(safe-area-inset-bottom))', paddingBottom: 'env(safe-area-inset-bottom)' }"
  >
    <template v-for="(item, idx) in tab" :key="idx">
      <button
        v-if="item.tombol"
        type="button"
        class="relative flex flex-col items-center justify-center flex-1 h-full py-2 select-none group"
        :aria-label="item.label"
        @click="alihLaci"
      >
        <div class="flex flex-col items-center justify-center gap-1">
          <component
            :is="item.ikon"
            class="w-5 h-5 transition-colors duration-200"
            :class="item.nyala ? 'text-[var(--brand)]' : 'text-[var(--text-secondary)]'"
          />
          <span
            class="text-[10px] font-['Inter',sans-serif] transition-colors duration-200"
            :class="item.nyala ? 'text-[var(--brand)] font-semibold' : 'text-[var(--text-secondary)] font-normal'"
          >
            {{ item.label }}
          </span>
        </div>
        <span v-if="item.nyala" class="absolute bottom-1 w-1.5 h-1.5 rounded-full bg-[var(--brand)]"></span>
      </button>

      <NuxtLinkLocale
        v-else
        :to="item.ke!"
        class="relative flex flex-col items-center justify-center flex-1 h-full py-2 select-none group"
        :aria-label="item.label"
      >
        <div class="flex flex-col items-center justify-center gap-1">
          <component
            :is="item.ikon"
            class="w-5 h-5 transition-colors duration-200"
            :class="item.nyala ? 'text-[var(--brand)]' : 'text-[var(--text-secondary)]'"
          />
          <span
            class="text-[10px] font-['Inter',sans-serif] transition-colors duration-200"
            :class="item.nyala ? 'text-[var(--brand)] font-semibold' : 'text-[var(--text-secondary)] font-normal'"
          >
            {{ item.label }}
          </span>
        </div>
        <span v-if="item.nyala" class="absolute bottom-1 w-1.5 h-1.5 rounded-full bg-[var(--brand)]"></span>
      </NuxtLinkLocale>
    </template>
  </div>
</template>
