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
    <JudulHalaman :judul="t('pencarian.judul')" :Ikon="Search" :deskripsi="t('pencarian.pengantar')" />

    <div class="mb-8 flex flex-col gap-3">
      <div class="flex items-center gap-3">
        <div class="relative min-w-0 flex-1">
          <Search
            class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]"
            aria-hidden="true"
          />
          <input
            v-model="kata"
            type="search"
            :placeholder="t('pencarian.ketik')"
            :aria-label="t('pencarian.ketik')"
            enterkeyhint="search"
            class="min-h-11 w-full rounded-xl border border-[var(--divider)] bg-[var(--bg-surface)] pl-9 pr-4 font-['Inter',sans-serif] text-base text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] transition-colors focus:border-[var(--brand)] sm:text-sm"
          />
        </div>
        <TombolTampilan :tampilan="tampilan" @ubah="tampilan = $event" />
      </div>

      <div v-if="kata" class="flex flex-wrap items-center gap-2">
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

    <div v-if="!kata" class="mx-auto max-w-4xl py-2">
      <div class="mb-8">
        <h2 class="mb-4 text-sm font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          {{ t('pencarian.jelajah') }}
        </h2>
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <NuxtLinkLocale
            v-for="item in bagian"
            :key="item.halaman"
            :to="item.halaman"
            class="flex items-start gap-4 rounded-2xl border border-[var(--divider)] bg-[var(--bg-surface)] p-5 text-left shadow-sm transition-[box-shadow,border-color] hover:border-[var(--brand)] hover:shadow-md"
          >
            <div>
              <h3 class="mb-1 font-semibold text-[var(--text-primary)]">{{ item.nama }}</h3>
              <p class="text-xs leading-relaxed text-[var(--text-secondary)]">{{ item.keterangan }}</p>
            </div>
          </NuxtLinkLocale>
        </div>
      </div>

      <div class="rounded-2xl border border-[var(--divider)] bg-[var(--bg-elev-1)] p-6">
        <h3 class="mb-3 text-sm font-semibold text-[var(--text-primary)]">
          {{ t('pencarian.istilah') }}
        </h3>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="istilah in saran"
            :key="istilah"
            type="button"
            class="min-h-10 rounded-full border border-[var(--divider)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--brand)] hover:bg-[var(--chip-bg)]"
            @click="kata = istilah"
          >
            #{{ istilah }}
          </button>
        </div>
      </div>
    </div>

    <KeadaanKosong
      v-else-if="hasil.length === 0"
      :Ikon="Search"
      :judul="t('pencarian.kosong')"
      :pesan="t('pencarian.kosongPesan')"
    />

    <div
      v-else
      :class="tampilan === 'grid' ? 'grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3' : 'flex flex-col gap-3'"
    >
      <NuxtLinkLocale
        v-for="item in hasil"
        :key="`${item.jenis}-${item.id}`"
        :to="item.halaman"
        class="group flex w-full items-start gap-4 rounded-xl border border-[var(--divider)] bg-[var(--bg-surface)] p-4 text-left transition-[box-shadow,border-color] hover:border-[var(--brand)] hover:shadow-lg"
      >
        <div
          class="flex h-12 w-12 flex-shrink-0 items-center justify-center overflow-hidden rounded-lg"
          :class="metaJenis[item.jenis].kelas"
        >
          <img
            v-if="item.ikon"
            :src="item.ikon"
            alt=""
            class="h-full w-full object-contain"
            loading="lazy"
            decoding="async"
          />
          <component :is="metaJenis[item.jenis].Ikon" v-else class="w-6 h-6" aria-hidden="true" />
        </div>
        <div class="min-w-0 flex-1">
          <div class="mb-1 text-xs uppercase tracking-wide text-[var(--text-secondary)]">
            {{ t(`cari.jenis.${item.jenis}`) }}
          </div>
          <h3 class="mb-1 truncate font-semibold text-[var(--text-primary)]">
            {{ teks(item.nama) }}
          </h3>
          <p class="line-clamp-2 text-sm text-[var(--text-secondary)]">
            {{ teks(item.keterangan) }}
          </p>
        </div>
      </NuxtLinkLocale>
    </div>
  </div>
</template>
