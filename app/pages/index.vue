<script setup lang="ts">
import { BookOpen, ChevronRight, Newspaper, Puzzle, Search, Smartphone, Github } from 'lucide-vue-next'
import { daftarKartu } from '~/data/proyek'

/* Beranda mengikuti HomePage Miyomi: merek di tengah, kotak cari besar, lalu
 * daftar bagian situs sebagai jalan masuk. Miyomi menambah baris kanal
 * komunitas di bawahnya; di sini hanya GitHub karena itu kanal Rout yang
 * benar-benar ada, bukan dikarang.
 *
 * Daftar bagiannya datang dari app/data/proyek.ts, jadi menambah satu bagian
 * situs tidak menyentuh berkas ini. */
const { t } = useI18n()
const teks = useTeks()
const { buka } = useKotakCari()

const ikonBagian: Record<string, unknown> = {
  '/software/': Smartphone,
  '/extensions/': Puzzle,
  '/guides/': BookOpen,
  '/blog/': Newspaper
}

const bagian = computed(() =>
  daftarKartu.map((kartu) => ({
    halaman: kartu.halaman,
    nama: teks(kartu.nama),
    keterangan: teks(kartu.keterangan),
    Ikon: ikonBagian[kartu.halaman] ?? Newspaper
  }))
)

useHead(() => ({ title: 'Rout' }))
</script>

<template>
  <div class="mx-auto max-w-3xl pt-5 text-[var(--text-primary)] sm:pt-10 md:pt-[clamp(1rem,6vh,5rem)]">
    <header class="text-center">
      <div class="flex items-center justify-center gap-3 md:gap-5">
        <img
          src="/merek.svg"
          alt=""
          width="104"
          height="112"
          class="h-20 w-[4.5rem] object-contain md:h-28 md:w-[6.5rem]"
          fetchpriority="high"
        />
        <h1 class="font-['Poppins',sans-serif] text-[2.5rem] font-extrabold leading-none tracking-tight md:text-6xl">
          Rout
        </h1>
      </div>
      <p class="mt-3 text-base leading-relaxed text-balance md:mt-5 md:text-xl">
        {{ t('beranda.tagline') }}
      </p>
    </header>

    <button
      id="hero-search-input"
      type="button"
      aria-haspopup="dialog"
      aria-keyshortcuts="Control+k Meta+k s"
      class="mt-6 flex min-h-13 w-full cursor-pointer items-center gap-3 rounded-xl border border-[var(--text-secondary)]/70 bg-[var(--bg-surface)] px-4 text-left text-[var(--text-secondary)] transition-colors hover:border-[var(--brand)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand)] md:mt-10 md:min-h-16 md:px-5 md:text-lg"
      @click="buka"
    >
      <Search class="size-5 text-[var(--text-primary)] md:size-6" aria-hidden="true" />
      {{ t('beranda.cari') }}
      <kbd aria-hidden="true" class="ml-auto hidden rounded-md border border-current/50 px-2 py-0.5 font-sans text-sm md:block">
        Ctrl K
      </kbd>
    </button>

    <nav :aria-label="t('beranda.bagianAria')" class="mt-4 grid md:mt-7 md:grid-cols-2 md:gap-x-8">
      <NuxtLinkLocale
        v-for="item in bagian"
        :key="item.halaman"
        :to="item.halaman"
        class="group flex min-h-20 items-center gap-3 border-b border-[var(--divider)] px-1 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)] md:min-h-28 md:gap-4 md:px-3 md:[&:nth-last-child(-n+2)]:border-b-0"
      >
        <component :is="item.Ikon" class="size-6 shrink-0 text-[var(--brand)] md:size-8" :stroke-width="1.8" aria-hidden="true" />
        <div class="flex-1">
          <h2 class="text-lg font-bold leading-snug tracking-tight group-hover:underline underline-offset-4 md:text-xl">{{ item.nama }}</h2>
          <p class="text-sm leading-normal text-[var(--text-secondary)] md:text-base">{{ item.keterangan }}</p>
        </div>
        <ChevronRight class="size-5 shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--brand)]" aria-hidden="true" />
      </NuxtLinkLocale>
    </nav>

    <nav :aria-label="t('beranda.komunitasAria')" class="mt-5 flex flex-wrap items-center justify-evenly gap-x-2 sm:justify-center sm:gap-x-8 md:mt-10 md:gap-x-14">
      <a
        href="https://github.com/IfanID"
        target="_blank"
        rel="noopener noreferrer"
        class="flex min-h-11 items-center gap-1.5 rounded text-sm font-medium hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)] md:gap-2 md:text-base"
      >
        <Github class="size-4 sm:size-5" aria-hidden="true" />
        GitHub
      </a>
    </nav>
  </div>
</template>
