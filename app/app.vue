<script setup lang="ts">
const { locale } = useI18n()

/* Bahasa halaman ditulis di elemen <html>, bukan di nuxt.config, supaya
 * halaman versi Inggris tidak tetap menyebut dirinya berbahasa Indonesia.
 * data-tema ditulis gelap sebagai nilai awal halaman statis; skrip tema di
 * useTemaAwal menimpanya, sekaligus memasang kelas dark Miyomi, sebelum
 * halaman digambar. */
useHead(() => ({ htmlAttrs: { lang: locale.value, 'data-tema': 'gelap' } }))

/* Tema dipasang sebelum halaman digambar supaya tidak ada kedip terang.
 * Skripnya dibagi dengan halaman 404, yang tidak lewat app.vue. */
useTemaAwal()
</script>

<template>
  <div class="min-h-dvh bg-[var(--bg-page)] font-['Inter',sans-serif] flex flex-col">
    <Kepala />

    <!-- Ruang bawah tidak perlu sebesar bilah NAV: kaki halaman sudah
         menyisakan tempat untuknya, jadi badan cukup memberi jarak biasa. -->
    <main class="flex-1 px-4 sm:px-8 lg:px-[120px] pt-[calc(4rem+env(safe-area-inset-top))] md:pt-24 pb-8 md:pb-12">
      <NuxtPage />
    </main>

    <NavBawah />
    <Kaki />

    <!-- Kotak cari melayang berdiri di luar aliran halaman: dibuka tombol di
         kepala dan kotak besar di beranda, jadi tempatnya di sini, bukan di
         dalam salah satu halaman. -->
    <KotakCari />
  </div>
</template>
