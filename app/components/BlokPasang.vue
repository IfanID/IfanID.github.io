<script setup lang="ts">
import { Copy, Download } from 'lucide-vue-next'
import type { Teks } from '~/data/proyek'

/* Tombol pasang repo ekstensi, mengikuti v5-install Miyomi: satu tombol
 * menyalin alamat repo dan satu tombol yang membuka skema aplikasi penerima.
 *
 * Dua-duanya tombol karena aturan lebar dan tinggi v5-install memang menarget
 * elemen button, sama seperti di Miyomi. Penyalinan butuh klipbor; kalau
 * klipbor ditolak peramban, alamatnya ditampilkan supaya bisa disalin
 * sendiri. */
const props = defineProps<{
  /** Alamat repo yang disalin pengunjung. */
  salin: string
  /** Tautan skema yang membuka aplikasi penerimanya langsung. */
  otomatis: string
  /** Satu kalimat cara memasang. */
  cara: Teks
}>()

const { t } = useI18n()
const teks = useTeks()

const status = ref('')
const alamatTerbuka = ref(false)

const salinAlamat = async () => {
  try {
    await navigator.clipboard.writeText(props.salin)
    status.value = t('detail.tersalin')
    alamatTerbuka.value = false
  } catch {
    status.value = t('detail.gagalSalin')
    alamatTerbuka.value = true
  }
}

const pasangOtomatis = () => {
  window.open(props.otomatis, '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <div class="v5-install" data-count="2">
    <button type="button" class="v5-secondary" @click="salinAlamat">
      <Copy class="h-4 w-4 shrink-0" aria-hidden />
      <span>{{ t('detail.salinManual') }}</span>
    </button>

    <button type="button" class="v5-primary" @click="pasangOtomatis">
      <Download class="h-4 w-4 shrink-0" aria-hidden />
      <span>{{ t('detail.pasangOtomatis') }}</span>
    </button>
  </div>

  <p v-if="status || alamatTerbuka" class="v5-repo-meta" role="status">
    {{ status }}
    <span v-if="alamatTerbuka" class="block">{{ salin }}</span>
  </p>

  <p class="v5-repo-meta">{{ teks(cara) }}</p>
</template>
