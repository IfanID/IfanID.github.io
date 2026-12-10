<script setup lang="ts">
import {
  Search,
  X,
  ChevronDown,
  HelpCircle,
  Info,
  ArrowUpCircle,
  Github,
  FileText,
  Smartphone,
  Puzzle,
  Heart
} from 'lucide-vue-next'

/* Kepala halaman mengikuti Navbar Miyomi apa adanya: bilah tetap di atas,
 * menu pilihan desktop, laci menu turun dari bawah di layar sempit, tombol
 * cari, saklar tema, dan tombol ganti bahasa.
 *
 * Bedanya dari Miyomi cuma isinya: tautannya halaman Rout, dan tidak ada
 * tombol Feedback serta kanal komunitas yang butuh server. */
const { t } = useI18n()
const jalur = useLocalePath()
const rute = useRoute()

const { terbuka: laciTerbuka, tutup: tutupLaci, alih: alihLaci } = useLaci()
const { buka: bukaCari } = useKotakCari()

const tergulir = ref(false)
const dropHalaman = ref(false)
const akarDrop = ref<HTMLElement | null>(null)
let jamHover: ReturnType<typeof setTimeout> | null = null

const aktifDi = (alamat: string) => {
  if (alamat === '/') return rute.path === '/'
  return rute.path.startsWith(alamat)
}

const kelasNav = (alamat: string) =>
  [
    'flex items-center gap-1.5 px-3 py-1.5 text-sm font-[\'Inter\',sans-serif] transition-all rounded-full',
    aktifDi(alamat)
      ? 'bg-[var(--bg-surface)] text-[var(--brand)] shadow-sm font-medium'
      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elev-2)]'
  ].join(' ')

/* Isi menu "Halaman", sama seperti daftar di Navbar Miyomi. */
const menuHalaman = computed(() => [
  { label: t('menu.blog'), ke: '/blog/' },
  { label: t('menu.guides'), ke: '/guides/' },
  { label: t('menu.faq'), ke: '/faq/' },
  { label: t('menu.about'), ke: '/about/' },
  { label: t('menu.privacy'), ke: '/privacy-policy/' }
])

const bukaDrop = () => {
  if (jamHover) clearTimeout(jamHover)
  dropHalaman.value = true
}

const jadwalkanTutupDrop = () => {
  if (jamHover) clearTimeout(jamHover)
  jamHover = setTimeout(() => {
    dropHalaman.value = false
    jamHover = null
  }, 150)
}

const alihDrop = () => {
  if (jamHover) clearTimeout(jamHover)
  dropHalaman.value = !dropHalaman.value
}

const padaTombol = (peristiwa: KeyboardEvent) => {
  const sasaran = peristiwa.target as HTMLElement | null
  if (sasaran && (sasaran.tagName === 'INPUT' || sasaran.tagName === 'TEXTAREA' || sasaran.isContentEditable)) {
    return
  }
  const kunci = peristiwa.key.toLowerCase()
  /* S membuka kotak cari dari halaman mana pun, Ctrl/Cmd K dari beranda,
   * sama seperti pintasan Miyomi. */
  if (!peristiwa.defaultPrevented && !peristiwa.isComposing && !peristiwa.altKey) {
    if (kunci === 's' && !peristiwa.ctrlKey && !peristiwa.metaKey) {
      peristiwa.preventDefault()
      bukaCari()
    } else if (kunci === 'k' && (peristiwa.ctrlKey || peristiwa.metaKey) && !peristiwa.shiftKey) {
      peristiwa.preventDefault()
      bukaCari()
    }
  }
}

let jamGulir = 0
const padaGulir = () => {
  if (jamGulir) return
  jamGulir = requestAnimationFrame(() => {
    jamGulir = 0
    tergulir.value = window.scrollY > 20
  })
}

onMounted(() => {
  tergulir.value = window.scrollY > 20
  window.addEventListener('scroll', padaGulir, { passive: true })
  window.addEventListener('keydown', padaTombol)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', padaGulir)
  window.removeEventListener('keydown', padaTombol)
  if (jamGulir) cancelAnimationFrame(jamGulir)
  if (jamHover) clearTimeout(jamHover)
})

/* Laci dan pilihan halaman menutup sendiri begitu halaman berganti. */
watch(() => rute.path, () => {
  tutupLaci()
  dropHalaman.value = false
})
</script>

<template>
  <nav
    class="fixed top-0 left-0 right-0 z-[999] transition-colors duration-300"
    :class="tergulir
      ? 'bg-[var(--bg-page)]/90 md:bg-[var(--bg-page)]/80 backdrop-blur-sm md:backdrop-blur-xl border-b border-[var(--divider)]/50 shadow-sm'
      : 'bg-transparent'"
    :style="{ paddingTop: 'env(safe-area-inset-top)' }"
  >
    <div class="h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between w-full gap-2 lg:gap-4">
      <div class="flex items-center gap-4 lg:gap-8">
        <NuxtLinkLocale to="/" class="flex items-center gap-2 group flex-shrink-0">
          <img src="/merek.svg" alt="" class="w-8 h-8 object-contain group-hover:scale-110 transition-transform" />
          <span class="text-[var(--brand)] font-['Poppins',sans-serif] text-lg font-semibold">Rout</span>
        </NuxtLinkLocale>

        <div class="hidden md:flex items-center gap-1 rounded-full p-1">
          <NuxtLinkLocale to="/software/" :class="[kelasNav('/software'), 'hidden lg:flex']">
            <span>{{ t('menu.software') }}</span>
          </NuxtLinkLocale>

          <NuxtLinkLocale to="/extensions/" :class="[kelasNav('/extensions'), 'hidden lg:flex']">
            <span>{{ t('menu.extensions') }}</span>
          </NuxtLinkLocale>

          <div ref="akarDrop" class="relative">
            <button
              type="button"
              :aria-expanded="dropHalaman"
              aria-haspopup="true"
              :class="[kelasNav(''), dropHalaman ? '!bg-[var(--bg-surface)] !text-[var(--text-primary)] shadow-sm' : '']"
              @click="alihDrop"
              @mouseenter="bukaDrop"
              @mouseleave="jadwalkanTutupDrop"
            >
              <span>{{ t('menu.pages') }}</span>
              <ChevronDown class="w-3.5 h-3.5" />
            </button>

            <div
              v-show="dropHalaman"
              class="absolute left-0 top-full mt-1 w-48 bg-[var(--bg-page)]/90 backdrop-blur-xl border border-[var(--divider)]/50 rounded-xl shadow-sm p-1"
              @mouseenter="bukaDrop"
              @mouseleave="jadwalkanTutupDrop"
            >
              <NuxtLinkLocale
                v-for="item in menuHalaman"
                :key="item.ke"
                :to="item.ke"
                class="block px-3 py-2 text-sm rounded-lg cursor-pointer"
                :class="aktifDi(item.ke)
                  ? 'text-[var(--brand)] bg-[var(--chip-bg)] font-semibold'
                  : 'text-[var(--text-primary)] hover:bg-[var(--bg-elev-1)]'"
                @click="dropHalaman = false"
              >
                {{ item.label }}
              </NuxtLinkLocale>
            </div>
          </div>

          <NuxtLinkLocale to="/contribute/" :class="[kelasNav('/contribute'), 'hidden lg:flex']">
            <span>{{ t('menu.contribute') }}</span>
          </NuxtLinkLocale>
        </div>
      </div>

      <div class="hidden md:flex items-center gap-1.5 lg:gap-2">
        <button
          v-if="rute.path !== '/'"
          type="button"
          class="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--bg-elev-1)]/80 backdrop-blur-md border border-[var(--divider)]/50 hover:bg-[var(--bg-elev-2)] hover:border-[var(--brand)]/50 transition-all text-sm group w-48 xl:w-56"
          @click="bukaCari"
        >
          <Search class="w-4 h-4 flex-shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--brand)] transition-colors" />
          <span class="text-[var(--text-secondary)] font-medium mr-auto truncate">{{ t('menu.search') }}</span>
          <kbd class="hidden sm:inline-block flex-shrink-0 px-1.5 py-0.5 text-[10px] font-mono text-[var(--text-secondary)] bg-[var(--chip-bg)] border border-[var(--divider)] rounded opacity-70 group-hover:opacity-100 transition-opacity">
            S
          </kbd>
        </button>

        <button
          v-if="rute.path !== '/'"
          type="button"
          class="lg:hidden p-2 text-[var(--text-secondary)] hover:text-[var(--brand)] transition-colors relative group"
          :aria-label="t('menu.search')"
          @click="bukaCari"
        >
          <Search class="w-5 h-5" />
        </button>

        <NuxtLinkLocale
          to="/donate/"
          class="relative flex items-center gap-1 text-sm py-1.5 px-2.5 lg:px-3 lg:ml-1 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-medium font-['Inter',sans-serif] hover:shadow-lg hover:shadow-pink-500/25 hover:scale-105 active:scale-95 transition-all duration-200"
        >
          <Heart class="w-3.5 h-3.5 fill-current" />
          {{ t('menu.donate') }}
        </NuxtLinkLocale>

        <div class="w-px h-6 bg-[var(--divider)] mx-1"></div>

        <PemilihTema />

        <div class="flex items-center gap-0.5">
          <a
            href="https://github.com/IfanID"
            target="_blank"
            rel="noopener noreferrer"
            class="p-2 text-[var(--text-secondary)] hover:text-[var(--brand)] rounded-full hover:bg-[var(--bg-elev-1)] transition-colors"
            aria-label="GitHub"
          >
            <Github class="w-5 h-5" />
          </a>
          <PemilihBahasa />
        </div>
      </div>

      <div class="md:hidden flex items-center gap-1">
        <button
          v-if="rute.path !== '/'"
          type="button"
          class="p-3 text-[var(--text-secondary)] hover:text-[var(--brand)] transition-colors"
          :aria-label="t('menu.search')"
          @click="bukaCari"
        >
          <Search class="w-5 h-5" />
        </button>
        <PemilihBahasa />
        <PemilihTema />
      </div>
    </div>
  </nav>

  <div
    class="fixed inset-0 z-[997] md:hidden transition-opacity duration-300"
    :class="laciTerbuka ? 'opacity-100 pointer-events-auto visible' : 'opacity-0 pointer-events-none invisible'"
    :style="{
      backgroundColor: 'rgba(0,0,0,0.5)',
      backdropFilter: laciTerbuka ? 'blur(4px)' : undefined,
      WebkitBackdropFilter: laciTerbuka ? 'blur(4px)' : undefined
    }"
    @click="tutupLaci"
  ></div>

  <div
    class="fixed left-0 right-0 bottom-0 max-h-[80dvh] w-full z-[998] md:hidden bg-[var(--bg-page)] border-t border-[var(--divider)]/50 shadow-2xl rounded-t-3xl flex flex-col overscroll-contain transition-[transform,visibility] duration-300 ease-in-out"
    :class="laciTerbuka ? 'translate-y-0 visible' : 'translate-y-full invisible'"
    :aria-hidden="!laciTerbuka"
  >
    <div class="pt-6 pb-4 px-6 border-b border-[var(--divider)]/50 flex items-center justify-between">
      <span class="text-[var(--brand)] font-['Poppins',sans-serif] text-lg font-semibold">{{ t('laci.judul') }}</span>
      <button
        type="button"
        class="p-3 -mr-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
        :aria-label="t('laci.tutup')"
        @click="tutupLaci"
      >
        <X class="w-5 h-5" />
      </button>
    </div>

    <div
      class="flex-1 overflow-y-auto px-6 pt-6 space-y-6"
      :style="{ paddingBottom: 'calc(4rem + env(safe-area-inset-bottom) + 1.5rem)' }"
    >
      <div class="space-y-1">
        <NuxtLinkLocale
          to="/software/"
          class="w-full flex items-center gap-3 py-3 px-4 rounded-xl transition-all text-left"
          :class="aktifDi('/software') ? 'text-[var(--brand)] bg-[var(--chip-bg)] font-semibold' : 'text-[var(--text-primary)] hover:bg-[var(--bg-elev-1)] hover:text-[var(--brand)]'"
        >
          <Smartphone class="w-5 h-5 opacity-70" />
          <span class="text-sm font-['Inter',sans-serif]">{{ t('menu.software') }}</span>
        </NuxtLinkLocale>

        <NuxtLinkLocale
          to="/extensions/"
          class="w-full flex items-center gap-3 py-3 px-4 rounded-xl transition-all text-left"
          :class="aktifDi('/extensions') ? 'text-[var(--brand)] bg-[var(--chip-bg)] font-semibold' : 'text-[var(--text-primary)] hover:bg-[var(--bg-elev-1)] hover:text-[var(--brand)]'"
        >
          <Puzzle class="w-5 h-5 opacity-70" />
          <span class="text-sm font-['Inter',sans-serif]">{{ t('menu.extensions') }}</span>
        </NuxtLinkLocale>

        <NuxtLinkLocale
          to="/blog/"
          class="w-full flex items-center gap-3 py-3 px-4 rounded-xl transition-all text-left"
          :class="aktifDi('/blog') ? 'text-[var(--brand)] bg-[var(--chip-bg)] font-semibold' : 'text-[var(--text-primary)] hover:bg-[var(--bg-elev-1)] hover:text-[var(--brand)]'"
        >
          <FileText class="w-5 h-5 opacity-70" />
          <span class="text-sm font-['Inter',sans-serif]">{{ t('menu.blog') }}</span>
        </NuxtLinkLocale>

        <NuxtLinkLocale
          to="/faq/"
          class="w-full flex items-center gap-3 py-3 px-4 rounded-xl transition-all text-left"
          :class="aktifDi('/faq') ? 'text-[var(--brand)] bg-[var(--chip-bg)] font-semibold' : 'text-[var(--text-primary)] hover:bg-[var(--bg-elev-1)] hover:text-[var(--brand)]'"
        >
          <HelpCircle class="w-5 h-5 opacity-70" />
          <span class="text-sm font-['Inter',sans-serif]">{{ t('menu.faq') }}</span>
        </NuxtLinkLocale>

        <NuxtLinkLocale
          to="/about/"
          class="w-full flex items-center gap-3 py-3 px-4 rounded-xl transition-all text-left"
          :class="aktifDi('/about') ? 'text-[var(--brand)] bg-[var(--chip-bg)] font-semibold' : 'text-[var(--text-primary)] hover:bg-[var(--bg-elev-1)] hover:text-[var(--brand)]'"
        >
          <Info class="w-5 h-5 opacity-70" />
          <span class="text-sm font-['Inter',sans-serif]">{{ t('menu.about') }}</span>
        </NuxtLinkLocale>

        <NuxtLinkLocale
          to="/contribute/"
          class="w-full flex items-center gap-3 py-3 px-4 rounded-xl transition-all text-left"
          :class="aktifDi('/contribute') ? 'text-[var(--brand)] bg-[var(--chip-bg)] font-semibold' : 'text-[var(--text-primary)] hover:bg-[var(--bg-elev-1)] hover:text-[var(--brand)]'"
        >
          <ArrowUpCircle class="w-5 h-5 opacity-70" />
          <span class="text-sm font-['Inter',sans-serif]">{{ t('menu.contribute') }}</span>
        </NuxtLinkLocale>
      </div>

      <div>
        <NuxtLinkLocale
          to="/donate/"
          class="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-medium font-['Inter',sans-serif] hover:shadow-lg transition-all"
        >
          <Heart class="w-4 h-4 fill-current" />
          {{ t('menu.donate') }} Rout
        </NuxtLinkLocale>
      </div>

      <div class="pt-6 border-t border-[var(--divider)]/50">
        <h4 class="text-xs font-semibold text-[var(--text-secondary)] mb-3 uppercase tracking-wider">
          {{ t('laci.komunitas') }}
        </h4>
        <div class="flex flex-wrap gap-2">
          <a
            href="https://github.com/IfanID"
            target="_blank"
            rel="noopener noreferrer"
            class="p-2.5 bg-[var(--bg-surface)] hover:bg-[var(--chip-bg)] border border-[var(--divider)] hover:border-[var(--brand)] text-[var(--text-secondary)] hover:text-[var(--brand)] rounded-xl transition-all flex items-center justify-center flex-1 gap-2"
            aria-label="GitHub"
          >
            <Github class="w-5 h-5" />
            <span class="text-sm font-['Inter',sans-serif]">GitHub</span>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>
