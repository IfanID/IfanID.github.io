<script setup lang="ts">
import { ChevronDown } from 'lucide-vue-next'
import { privasiSitus } from '~/data/privasi'

/* Kebijakan privasi situs ini, mengikuti PrivacyPolicyPage Miyomi dengan
 * gaya InfoPages: kepala besar, tanggal berlaku, lalu satu panel berisi satu
 * bagian yang bisa dibuka per butir.
 *
 * Isinya ada di app/data/privasi.ts, terpisah dari kebijakan privasi Rout
 * Nook: yang ini soal situsnya, yang itu soal pemakaian data Google oleh
 * aplikasinya. */
const { t } = useI18n()
const teks = useTeks()

useSeoMeta({
  title: () => `${t('privasi.judul')} · Rout`,
  description: () => t('privasi.deskripsi')
})
</script>

<template>
  <div class="mi-info">
    <header class="mi-about-heading">
      <h1>{{ t('privasi.judul') }}</h1>
    </header>

    <p class="mi-plain">{{ t('privasi.pengantar') }}</p>
    <p class="mi-date">{{ teks(privasiSitus.berlaku) }}</p>

    <section>
      <div class="mi-panel">
        <details
          v-for="(bagian, urut) in privasiSitus.bagian"
          :key="bagian.kunci"
          :id="bagian.kunci"
          :open="urut === 0"
        >
          <summary>
            <span>{{ teks(bagian.judul) }}</span>
            <ChevronDown :size="16" aria-hidden="true" />
          </summary>

          <div>
            <p v-if="bagian.pengantar">{{ teks(bagian.pengantar) }}</p>

            <ul v-if="bagian.butir" class="list-disc ps-5 space-y-1">
              <li v-for="(butir, urutButir) in bagian.butir" :key="urutButir">
                {{ teks(butir) }}
              </li>
            </ul>

            <p v-if="bagian.tautan">
              <NuxtLinkLocale :to="bagian.tautan.ke">
                {{ teks(bagian.tautan.teks) }}
              </NuxtLinkLocale>
            </p>
          </div>
        </details>
      </div>
    </section>
  </div>
</template>
