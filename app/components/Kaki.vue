<script setup lang="ts">
import { Heart } from 'lucide-vue-next'

/* Kaki halaman mengikuti Footer Miyomi: satu baris yang terbagi dua di layar
 * lebar, dengan tautan halaman informasi di kiri dan pesan di kanan.
 *
 * Bedanya dari Miyomi: nomor rilis GitHub (yang butuh jaringan) dihilangkan,
 * dan teksnya menyebut Rout. Padding bawah menyisakan ruang bilah bawah di
 * layar sempit supaya tidak ada tautan yang tertutup. */
const { t } = useI18n()
</script>

<template>
  <footer class="border-t border-[var(--divider)] mt-6 py-8 pb-[calc(2rem+4rem+env(safe-area-inset-bottom))] md:pb-8 px-4 sm:px-8 lg:px-[120px]">
    <div class="max-w-7xl mx-auto">
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-[var(--text-secondary)] font-['Inter',sans-serif] text-sm">
        <div class="flex flex-col xl:flex-row items-center gap-3 sm:gap-4 flex-wrap justify-center xl:justify-start">
          <div class="flex items-center justify-center gap-2">
            <span>{{ t('kaki.tim') }}</span>
          </div>
          <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <span class="hidden xl:inline text-[var(--divider)]">|</span>
            <NuxtLinkLocale to="/about/" class="hover:text-[var(--brand)] transition-colors underline whitespace-nowrap">
              {{ t('menu.about') }}
            </NuxtLinkLocale>
            <span class="hidden sm:inline text-[var(--divider)] opacity-50 xl:opacity-100">|</span>
            <NuxtLinkLocale to="/privacy-policy/" class="hover:text-[var(--brand)] transition-colors underline whitespace-nowrap">
              {{ t('menu.privacy') }}
            </NuxtLinkLocale>
            <span class="hidden sm:inline text-[var(--divider)] opacity-50 xl:opacity-100">|</span>
            <NuxtLinkLocale to="/donate/" class="inline-flex items-center gap-1 hover:text-pink-400 transition-colors group whitespace-nowrap">
              <Heart class="w-3.5 h-3.5 text-pink-400 group-hover:fill-pink-400 transition-all" />
              {{ t('kaki.dukung') }}
            </NuxtLinkLocale>
          </div>
        </div>

        <div class="flex items-center justify-center gap-2 text-center flex-wrap">
          <span>{{ t('kaki.pesan') }}</span>
          <Heart class="w-4 h-4 text-[var(--brand)] fill-[var(--brand)] flex-shrink-0" />
        </div>
      </div>
    </div>
  </footer>
</template>
