<script setup lang="ts">
import type { NuxtError } from '#app'

/* Halaman galat, dipakai sebagai halaman 404, mengikuti NotFoundPage Miyomi.
 * Situs ini statis, jadi yang benar-benar terjadi cuma alamat yang tidak
 * punya berkasnya.
 *
 * Halaman galat tidak lewat app.vue, jadi kepala dan kakinya ditulis di sini
 * beserta bahasa dan atribut tema di <html>. Skrip tema tetap ikut supaya
 * pilihan tema yang tersimpan berlaku di halaman ini juga. */
const props = defineProps<{ error: NuxtError }>()

const { t, locale } = useI18n()
const jalur = useLocalePath()

useHead(() => ({ htmlAttrs: { lang: locale.value, 'data-tema': 'gelap' } }))
useTemaAwal()

const status = computed(() => props.error?.statusCode ?? 404)
</script>

<template>
  <div class="min-h-dvh bg-[var(--bg-page)] font-['Inter',sans-serif] flex flex-col">
    <main class="flex-1 px-4 sm:px-8 lg:px-[120px] pt-[calc(4rem+env(safe-area-inset-top))] md:pt-24 pb-12">
      <div class="flex flex-col items-center justify-center min-h-[calc(100vh-160px)] text-center px-4 py-12">
        <div class="relative w-56 h-56 mb-8">
          <img
            src="/merek.svg"
            alt=""
            class="relative z-10 w-full h-full object-contain drop-shadow-2xl animate-bounce-slow"
          />
          <div class="absolute inset-0 bg-gradient-to-br from-[#B3D9FF] via-[#B3D9FF] to-[#E8D4FF] rounded-full blur-2xl opacity-60 scale-110"></div>
        </div>
        <h1 class="text-[var(--text-primary)] font-['Poppins',sans-serif] mb-4 font-bold" style="font-size: clamp(32px, 5vw, 48px); line-height: 1.2">
          {{ status }} - {{ t('galat.judul') }}
        </h1>
        <p class="text-[var(--text-secondary)] font-['Inter',sans-serif] mb-8 max-w-md" style="font-size: 16px">
          {{ t('galat.pesan') }}
        </p>
        <NuxtLink
          :to="jalur('/')"
          class="inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-xl bg-[var(--brand)] text-white font-semibold hover:brightness-95 transition-all"
        >
          {{ t('galat.beranda') }}
        </NuxtLink>
      </div>
    </main>

    <!-- Halaman galat tidak lewat app.vue, jadi kotak cari melayang ditulis
         di sini juga supaya tombolnya tetap bekerja saat halaman dibuka. -->
    <KotakCari />
  </div>
</template>
