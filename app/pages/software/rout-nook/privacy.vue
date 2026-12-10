<script setup lang="ts">
import { ChevronDown } from 'lucide-vue-next'
import { nookPrivasiHalaman } from '~/data/rout-nook'

/* Kebijakan privasi Rout Nook, memakai gaya InfoPages Miyomi seperti halaman
 * kebijakan privasi situs ini: kepala besar, tanggal berlaku, lalu panel
 * accordion berisi satu bagian per butir.
 *
 * Halaman ini satu bahasa seperti halaman aplikasinya: Indonesia di sini,
 * Inggris di /en/software/rout-nook/privacy/. Bagiannya disimpan berurutan di
 * app/data/rout-nook.ts, jadi menambah satu bagian cukup di sana. */
const teks = useTeks()

useSeoMeta({
  title: () => `${teks(nookPrivasiHalaman.judul)} · Rout`,
  description: () => teks(nookPrivasiHalaman.deskripsi)
})
</script>

<template>
  <div class="mi-info">
    <header class="mi-about-heading">
      <h1>{{ teks(nookPrivasiHalaman.judul) }}</h1>
    </header>

    <p class="mi-plain">{{ teks(nookPrivasiHalaman.deskripsi) }}</p>
    <p class="mi-date">{{ teks(nookPrivasiHalaman.berlaku) }}</p>

    <section>
      <div class="mi-panel">
        <details
          v-for="(bagian, urut) in nookPrivasiHalaman.bagian"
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

            <ul v-if="bagian.izin" class="list-disc ps-5 space-y-1">
              <li v-for="izin in bagian.izin" :key="izin.kode">
                <strong>{{ izin.kode }}</strong>: {{ teks(izin.teks) }}
              </li>
            </ul>

            <p v-if="bagian.surel">
              {{ teks(bagian.surel) }}
              <a href="mailto:routbase.app@gmail.com">routbase.app@gmail.com</a>.
            </p>
          </div>
        </details>
      </div>
    </section>
  </div>
</template>
