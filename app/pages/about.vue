<script setup lang="ts">
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Github,
  Heart,
  Newspaper,
  Puzzle,
  Smartphone
} from 'lucide-vue-next'
import { daftarKartu } from '~/data/proyek'

/* Halaman tentang, mengikuti AboutPage Miyomi dengan gaya InfoPages: kepala
 * besar, paragraf pembuka, direktori bagian situs, lalu bagian ajakan,
 * sosial, dan catatan sebelum memasang.
 *
 * Bedanya dari Miyomi: tidak ada daftar kru (Rout dikerjakan seorang saja),
 * jumlah karya tidak dihitung dari server, dan tidak ada panel masukan. Yang
 * ada hanya kanal GitHub yang benar-benar tersedia. */
const { t } = useI18n()
const teks = useTeks()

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

useSeoMeta({
  title: () => `${t('menu.about')} · Rout`,
  description: () => t('tentang.buka')
})
</script>

<template>
  <div class="mi-info">
    <header class="mi-about-heading">
      <h1>{{ t('menu.about') }} <span>Rout</span></h1>
    </header>

    <div class="mi-opening">
      <h2>{{ t('tentang.bukaJudul') }}</h2>
      <p>{{ t('tentang.buka') }}</p>
    </div>

    <section>
      <h2>{{ t('tentang.direktoriJudul') }}</h2>
      <div class="mi-dir">
        <NuxtLinkLocale
          v-for="item in bagian"
          :key="item.halaman"
          :to="item.halaman"
          :title="item.keterangan"
        >
          <component :is="item.Ikon" :size="32" :stroke-width="2.2" aria-hidden="true" />
          <span>{{ item.nama }}</span>
          <ArrowUpRight :size="16" aria-hidden="true" />
        </NuxtLinkLocale>
      </div>
    </section>

    <section class="mi-invite">
      <h2>{{ t('tentang.ajakJudul') }}</h2>
      <p>{{ t('tentang.ajak') }}</p>
      <div>
        <NuxtLinkLocale to="/contribute/">
          {{ t('menu.contribute') }} <ArrowRight :size="16" aria-hidden="true" />
        </NuxtLinkLocale>
        <NuxtLinkLocale to="/donate/">
          <Heart :size="16" aria-hidden="true" /> {{ t('menu.donate') }}
        </NuxtLinkLocale>
      </div>
    </section>

    <section>
      <h2>{{ t('tentang.sosialJudul') }}</h2>
      <div class="mi-social">
        <a href="https://github.com/IfanID" target="_blank" rel="noopener noreferrer">
          <Github :size="19" aria-hidden="true" /> GitHub
        </a>
      </div>
    </section>

    <section>
      <h2>{{ t('tentang.catatanJudul') }}</h2>
      <p>{{ t('tentang.catatan') }}</p>
      <p>
        <NuxtLinkLocale to="/privacy-policy/">{{ t('menu.privacy') }}</NuxtLinkLocale>
      </p>
    </section>
  </div>
</template>
