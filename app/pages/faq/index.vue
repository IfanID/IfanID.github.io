<script setup lang="ts">
import { ChevronDown } from 'lucide-vue-next'
import { daftarTanyaJawab } from '~/data/faq'

/* Halaman tanya jawab, mengikuti FAQPage Miyomi: kartu accordion, butir
 * pertama sudah terbuka supaya halaman tidak berhenti pada daftar yang
 * semuanya tertutup.
 *
 * Ditulis sebagai <details> supaya pertanyaannya bisa dibuka lewat papan
 * tombol tanpa JavaScript tambahan; gayanya tetap sama dengan Miyomi. */
const { t } = useI18n()
const teks = useTeks()

useSeoMeta({
  title: () => `${t('faq.judul')} · Rout`,
  description: () => t('faq.deskripsi')
})
</script>

<template>
  <div class="max-w-4xl mx-auto">
    <div class="flex items-center gap-3 mb-4">
      <h1
        class="text-[var(--text-primary)] font-['Poppins',sans-serif]"
        style="font-size: clamp(32px, 5vw, 40px); line-height: 1.2; font-weight: 600"
      >
        {{ t('faq.judul') }}
      </h1>
    </div>
    <p class="text-[var(--text-secondary)] font-['Inter',sans-serif] mb-8" style="font-size: 16px">
      {{ t('faq.pengantar') }}
    </p>

    <div class="space-y-3">
      <details
        v-for="(butir, urut) in daftarTanyaJawab"
        :key="urut"
        :open="urut === 0"
        class="group bg-[var(--bg-surface)] border border-[var(--divider)] rounded-2xl overflow-hidden transition-all"
        style="box-shadow: 0 6px 20px 0 rgba(0,0,0,0.08)"
      >
        <summary class="w-full p-4 sm:p-6 flex items-center justify-between gap-4 text-left cursor-pointer list-none hover:bg-[var(--bg-elev-1)] transition-colors [&::-webkit-details-marker]:hidden">
          <h2
            class="font-['Inter',sans-serif] text-[var(--text-primary)]"
            style="font-weight: 600; font-size: 16px"
          >
            {{ teks(butir.tanya) }}
          </h2>
          <ChevronDown
            class="w-5 h-5 text-[var(--text-secondary)] flex-shrink-0 transition-transform group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>

        <div class="px-4 sm:px-6 pb-4 sm:pb-6">
          <p class="text-[var(--text-secondary)] font-['Inter',sans-serif] text-sm leading-relaxed">
            {{ teks(butir.jawab) }}
          </p>
          <NuxtLinkLocale
            v-if="butir.tautan"
            :to="butir.tautan.ke"
            class="inline-flex items-center gap-1 mt-3 text-[var(--brand)] font-medium text-sm hover:underline underline-offset-2"
          >
            {{ teks(butir.tautan.teks) }}
          </NuxtLinkLocale>
        </div>
      </details>
    </div>
  </div>
</template>
