<script setup lang="ts">
import {
  BookOpen,
  FileText,
  HelpCircle,
  Layers,
  Layers3,
  Puzzle,
  Search,
  Smartphone
} from 'lucide-vue-next'
import type { Hasil, JenisHasil } from '~/composables/usePencarian'
import { daftarKartu } from '~/data/proyek'

/* Halaman cari, mengikuti SearchPage Miyomi: kepala dengan ikon cari, kotak
 * cari dan sakelar tampilan, saringan jenis, lalu hasil dalam grid atau
 * baris. Saat belum ada kata, yang tampil bagian situs dan kata yang sering
 * dicari.
 *
 * Pencariannya dikerjakan di peramban atas data yang sudah jadi saat
 * dibangun, jadi tidak ada keadaan memuat atau gagal: yang ada cuma keadaan
 * kosong sebelum ada kata, dan keadaan tidak cocok. */
const { t } = useI18n()
const teks = useTeks()
const { cari } = usePencarian()
const { tampilan } = useTampilan()

const JENIS = ['semua', 'aplikasi', 'ekstensi', 'panduan', 'tulisan'] as const

const kata = ref('')
const jenis = ref<(typeof JENIS)[number]>('semua')

const semuaHasil = computed<Hasil[]>(() => cari(kata.value))

const jumlah = (nilai: (typeof JENIS)[number]) =>
  nilai === 'semua'
    ? semuaHasil.value.length
    : semuaHasil.value.filter((hasil) => hasil.jenis === nilai).length

const hasil = computed<Hasil[]>(() =>
  jenis.value === 'semua'
    ? semuaHasil.value
    : semuaHasil.value.filter((hasil) => hasil.jenis === jenis.value)
)

const labelJenis = (nilai: (typeof JENIS)[number]) => {
  const dasar = nilai === 'semua' ? t('pencarian.semua') : t(`cari.jenis.${nilai}`)
  return kata.value ? `${dasar} (${jumlah(nilai)})` : dasar
}

/* Tile ikon tiap jenis hasil memakai warna tetap, sama seperti lencana jenis
 * di kotak cari Miyomi. */
const metaJenis: Record<JenisHasil, { kelas: string; Ikon: unknown }> = {
  aplikasi: { kelas: 'bg-blue-500/10 text-blue-500', Ikon: Smartphone },
  ekstensi: { kelas: 'bg-purple-500/10 text-purple-500', Ikon: Puzzle },
  panduan: { kelas: 'bg-orange-500/10 text-orange-500', Ikon: BookOpen },
  tulisan: { kelas: 'bg-rose-500/10 text-rose-500', Ikon: FileText },
  bagian: { kelas: 'bg-[var(--chip-bg)] text-[var(--brand)]', Ikon: Layers },
  halaman: { kelas: 'bg-[var(--chip-bg)] text-[var(--brand)]', Ikon: Layers3 },
  tanya: { kelas: 'bg-teal-500/10 text-teal-500', Ikon: HelpCircle }
}

const saran = ['rout', 'rout nook', 'cloudstream', 'mihon', 'komikku', 'ekstensi']

const bagian = computed(() =>
  daftarKartu.map((kartu) => ({
    halaman: kartu.halaman,
    nama: teks(kartu.nama),
    keterangan: teks(kartu.keterangan)
  }))
)

useSeoMeta({
  title: () => `${t('pencarian.judul')} · Rout`,
  description: () => t('pencarian.pengantar')
})
</script>

<template>
  <div class="max-w-6xl mx-auto">
    <div class="mb-8">
      <div class="flex items-center gap-3 mb-6">
        <Search class="w-8 h-8 text-[var(--brand)]" aria-hidden="true" />
        <h1
          class="text-[var(--text-primary)] font-['Poppins',sans-serif]"
          style="font-size: clamp(28px, 5vw, 40px); line-height: 1.2; font-weight: 700"
        >
          {{ t('pencarian.judul') }}
        </h1>
      </div>

      <div class="flex items-center gap-3 mb-6">
        <div class="relative flex-1 min-w-0">
          <Search
            class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)] pointer-events-none"
            aria-hidden="true"
          />
          <input
            v-model="kata"
            type="search"
            :placeholder="t('pencarian.ketik')"
            :aria-label="t('pencarian.ketik')"
            enterkeyhint="search"
            class="w-full pl-9 pr-4 py-2.5 bg-[var(--bg-surface)] border border-[var(--divider)] rounded-xl text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--brand)] transition-colors font-['Inter',sans-serif] text-base sm:text-sm"
          />
        </div>
        <TombolTampilan :tampilan="tampilan" @ubah="tampilan = $event" />
      </div>

      <div v-if="kata" class="flex items-center gap-3 flex-wrap">
        <span class="text-sm text-[var(--text-secondary)]">{{ t('pencarian.saring') }}</span>
        <ChipSaring
          v-for="nilai in JENIS"
          :key="nilai"
          :label="labelJenis(nilai)"
          :terpilih="jenis === nilai"
          @pilih="jenis = nilai"
        />
      </div>
    </div>

    <div v-if="!kata" class="max-w-4xl mx-auto py-4">
      <div class="mb-8">
        <h2 class="text-sm font-semibold text-[var(--text-secondary)] mb-4 uppercase tracking-wider">
          {{ t('pencarian.jelajah') }}
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <NuxtLinkLocale
            v-for="item in bagian"
            :key="item.halaman"
            :to="item.halaman"
            class="flex items-start gap-4 p-5 bg-[var(--bg-surface)] border border-[var(--divider)] rounded-2xl hover:shadow-md hover:border-[var(--brand)] hover:scale-[1.02] transition-all text-left focus:outline-none"
            style="box-shadow: 0 4px 12px 0 rgba(0,0,0,0.03)"
          >
            <div>
              <h3 class="font-semibold text-[var(--text-primary)] mb-1">{{ item.nama }}</h3>
              <p class="text-xs text-[var(--text-secondary)] leading-relaxed">{{ item.keterangan }}</p>
            </div>
          </NuxtLinkLocale>
        </div>
      </div>

      <div class="bg-[var(--bg-elev-1)] border border-[var(--divider)] rounded-2xl p-6">
        <h3 class="text-sm font-semibold text-[var(--text-primary)] mb-3">
          {{ t('pencarian.istilah') }}
        </h3>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="istilah in saran"
            :key="istilah"
            type="button"
            class="px-3.5 py-1.5 bg-[var(--bg-surface)] hover:bg-[var(--chip-bg)] border border-[var(--divider)] hover:border-[var(--brand)] text-[var(--text-primary)] rounded-full text-xs font-medium transition-all hover:scale-105 active:scale-95 focus:outline-none"
            @click="kata = istilah"
          >
            #{{ istilah }}
          </button>
        </div>
      </div>
    </div>

    <div v-else-if="hasil.length === 0" class="text-center py-16">
      <Search class="w-16 h-16 text-[var(--text-secondary)] opacity-50 mx-auto mb-4" aria-hidden="true" />
      <h2 class="text-xl font-semibold text-[var(--text-primary)] mb-2">
        {{ t('pencarian.kosong') }}
      </h2>
      <p class="text-[var(--text-secondary)]">
        {{ t('pencarian.kosongPesan') }}
      </p>
    </div>

    <div
      v-else
      :class="tampilan === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6' : 'space-y-4'"
    >
      <NuxtLinkLocale
        v-for="item in hasil"
        :key="`${item.jenis}-${item.id}`"
        :to="item.halaman"
        class="flex items-start gap-4 p-4 bg-[var(--bg-surface)] border border-[var(--divider)] rounded-xl hover:shadow-lg hover:border-[var(--brand)] transition-all w-full text-left group"
      >
        <div
          class="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden"
          :class="metaJenis[item.jenis].kelas"
        >
          <img
            v-if="item.ikon"
            :src="item.ikon"
            alt=""
            class="w-full h-full object-contain"
            loading="lazy"
            decoding="async"
          />
          <component :is="metaJenis[item.jenis].Ikon" v-else class="w-6 h-6" aria-hidden="true" />
        </div>
        <div class="flex-1 min-w-0">
          <div class="text-xs text-[var(--text-secondary)] mb-1 uppercase tracking-wide">
            {{ t(`cari.jenis.${item.jenis}`) }}
          </div>
          <h3 class="font-semibold text-[var(--text-primary)] mb-1 truncate">
            {{ teks(item.nama) }}
          </h3>
          <p class="text-sm text-[var(--text-secondary)] line-clamp-2">
            {{ teks(item.keterangan) }}
          </p>
        </div>
      </NuxtLinkLocale>
    </div>
  </div>
</template>
