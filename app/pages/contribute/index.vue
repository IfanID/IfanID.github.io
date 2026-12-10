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
    <div class="mb-6 sm:mb-8">
      <h1
        class="text-[var(--text-primary)] font-['Poppins',sans-serif]"
        style="font-size: clamp(28px, 5vw, 40px); line-height: 1.2; font-weight: 700"
      >
        {{ t('kontribusi.judul') }}
      </h1>
      <p class="text-[var(--text-secondary)] font-['Inter',sans-serif]" style="font-size: 16px">
        {{ t('kontribusi.pengantar') }}
      </p>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
      <a
        href="https://github.com/IfanID"
        target="_blank"
        rel="noopener noreferrer"
        class="flex flex-col gap-3 p-5 bg-[var(--bg-surface)] border border-[var(--divider)] rounded-2xl hover:shadow-md hover:border-[var(--brand)] hover:scale-[1.02] transition-all text-left focus:outline-none"
        style="box-shadow: 0 4px 12px 0 rgba(0,0,0,0.03)"
      >
        <div class="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center flex-shrink-0">
          <Github class="w-6 h-6" aria-hidden="true" />
        </div>
        <div>
          <h2 class="font-semibold text-[var(--text-primary)] mb-1 flex items-center gap-1">
            {{ t('kontribusi.githubJudul') }}
            <ArrowUpRight class="w-4 h-4 text-[var(--text-secondary)]" aria-hidden="true" />
          </h2>
          <p class="text-xs text-[var(--text-secondary)] leading-relaxed">
            {{ t('kontribusi.githubKet') }}
          </p>
        </div>
      </a>

      <a
        href="mailto:routbase.app@gmail.com"
        class="flex flex-col gap-3 p-5 bg-[var(--bg-surface)] border border-[var(--divider)] rounded-2xl hover:shadow-md hover:border-[var(--brand)] hover:scale-[1.02] transition-all text-left focus:outline-none"
        style="box-shadow: 0 4px 12px 0 rgba(0,0,0,0.03)"
      >
        <div class="w-12 h-12 rounded-xl bg-violet-500/10 text-violet-500 flex items-center justify-center flex-shrink-0">
          <Mail class="w-6 h-6" aria-hidden="true" />
        </div>
        <div>
          <h2 class="font-semibold text-[var(--text-primary)] mb-1">
            {{ t('kontribusi.surelJudul') }}
          </h2>
          <p class="text-xs text-[var(--text-secondary)] leading-relaxed">
            {{ t('kontribusi.surelKet') }}
          </p>
        </div>
      </a>

      <NuxtLinkLocale
        to="/submit-guide/"
        class="flex flex-col gap-3 p-5 bg-[var(--bg-surface)] border border-[var(--divider)] rounded-2xl hover:shadow-md hover:border-[var(--brand)] hover:scale-[1.02] transition-all text-left focus:outline-none"
        style="box-shadow: 0 4px 12px 0 rgba(0,0,0,0.03)"
      >
        <div class="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center flex-shrink-0">
          <FileText class="w-6 h-6" aria-hidden="true" />
        </div>
        <div>
          <h2 class="font-semibold text-[var(--text-primary)] mb-1">
            {{ t('kontribusi.panduanJudul') }}
          </h2>
          <p class="text-xs text-[var(--text-secondary)] leading-relaxed">
            {{ t('kontribusi.panduanKet') }}
          </p>
        </div>
      </NuxtLinkLocale>
    </div>

    <p class="text-[var(--text-secondary)] font-['Inter',sans-serif] text-sm">
      {{ t('kontribusi.catatan') }}
    </p>
  </div>
</template>
