<script setup lang="ts">
import { ArrowUpRight, Github, Mail, FileText } from 'lucide-vue-next'

/* Halaman kontribusi. Situs ini tidak punya formulir maupun akun pengguna,
 * jadi yang ditampilkan cuma tiga jalan yang benar-benar tersedia: repositori
 * GitHub, surel, dan halaman usulan panduan.
 *
 * Kartunya memakai susunan kategori Miyomi: tile ikon berwarna, judul, dan
 * keterangan. Tautan luar dibuka di tab baru dan diberi rel supaya peramban
 * tidak mengirim rujukan. */
const { t } = useI18n()

useSeoMeta({
  title: () => `${t('kontribusi.judul')} · Rout`,
  description: () => t('kontribusi.deskripsi')
})
</script>

<template>
  <div class="max-w-4xl mx-auto">
    <JudulHalaman :judul="t('kontribusi.judul')" :deskripsi="t('kontribusi.pengantar')" />

    <div class="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <a
        href="https://github.com/IfanID"
        target="_blank"
        rel="noopener noreferrer"
        class="flex flex-col gap-3 rounded-2xl border border-[var(--divider)] bg-[var(--bg-surface)] p-5 text-left shadow-sm transition-[box-shadow,border-color] hover:border-[var(--brand)] hover:shadow-md"
      >
        <div class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
          <Github class="w-6 h-6" aria-hidden="true" />
        </div>
        <div>
          <h2 class="mb-1 flex items-center gap-1 font-semibold text-[var(--text-primary)]">
            {{ t('kontribusi.githubJudul') }}
            <ArrowUpRight class="w-4 h-4 text-[var(--text-secondary)]" aria-hidden="true" />
          </h2>
          <p class="text-xs leading-relaxed text-[var(--text-secondary)]">
            {{ t('kontribusi.githubKet') }}
          </p>
        </div>
      </a>

      <a
        href="mailto:routbase.app@gmail.com"
        class="flex flex-col gap-3 rounded-2xl border border-[var(--divider)] bg-[var(--bg-surface)] p-5 text-left shadow-sm transition-[box-shadow,border-color] hover:border-[var(--brand)] hover:shadow-md"
      >
        <div class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500">
          <Mail class="w-6 h-6" aria-hidden="true" />
        </div>
        <div>
          <h2 class="mb-1 font-semibold text-[var(--text-primary)]">
            {{ t('kontribusi.surelJudul') }}
          </h2>
          <p class="text-xs leading-relaxed text-[var(--text-secondary)]">
            {{ t('kontribusi.surelKet') }}
          </p>
        </div>
      </a>

      <NuxtLinkLocale
        to="/submit-guide/"
        class="flex flex-col gap-3 rounded-2xl border border-[var(--divider)] bg-[var(--bg-surface)] p-5 text-left shadow-sm transition-[box-shadow,border-color] hover:border-[var(--brand)] hover:shadow-md"
      >
        <div class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
          <FileText class="w-6 h-6" aria-hidden="true" />
        </div>
        <div>
          <h2 class="mb-1 font-semibold text-[var(--text-primary)]">
            {{ t('kontribusi.panduanJudul') }}
          </h2>
          <p class="text-xs leading-relaxed text-[var(--text-secondary)]">
            {{ t('kontribusi.panduanKet') }}
          </p>
        </div>
      </NuxtLinkLocale>
    </div>

    <p class="font-['Inter',sans-serif] text-sm text-[var(--text-secondary)]">
      {{ t('kontribusi.catatan') }}
    </p>
  </div>
</template>
