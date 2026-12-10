<script setup lang="ts">
import { Search } from 'lucide-vue-next'
import { proyekBagian } from '~/data/proyek'
import { ekstensiHalaman } from '~/data/ekstensi'

/* Halaman daftar repo ekstensi mengikuti ExtensionsPage Miyomi. Saringnya
 * jenis repo dan aplikasi penerima, urutnya nama dan jumlah modul: semuanya
 * data yang benar-benar ada di Rout. */
const { t } = useI18n()
const { tampilan } = useTampilan()

const semua = computed(() => proyekBagian('ekstensi'))
const modul = (slug: string) => ekstensiHalaman[slug]?.modul.length ?? 0

const kunci = ref(t('saring.semua'))
const aplikasi = ref(t('saring.semua'))
const urut = ref('namaNaik')
const kata = ref('')

const jenisOpsi = computed(() => {
  const daftar = Array.from(new Set(semua.value.map((proyek) => proyek.jenis.id)))
  return [
    { nilai: t('saring.semua'), label: t('saring.semua') },
    ...daftar.map((nilai) => ({ nilai, label: nilai }))
  ]
})

const aplikasiOpsi = computed(() => {
  const daftar = Array.from(new Set(semua.value.map((proyek) => proyek.pasang?.aplikasi.id).filter(Boolean) as string[]))
  return [
    { nilai: t('saring.semua'), label: t('saring.semua') },
    ...daftar.map((nilai) => ({ nilai, label: nilai }))
  ]
})

const urutOpsi = computed(() => [
  { nilai: 'namaNaik', label: t('urut.namaNaik') },
  { nilai: 'namaTurun', label: t('urut.namaTurun') },
  { nilai: 'modul', label: t('urut.modul') }
])

const hasil = computed(() => {
  const kunciKata = kata.value.trim().toLowerCase()
  const daftar = semua.value.filter((proyek) => {
    if (kunci.value !== t('saring.semua') && proyek.jenis.id !== kunci.value) return false
    if (aplikasi.value !== t('saring.semua') && proyek.pasang?.aplikasi.id !== aplikasi.value) return false
    if (!kunciKata) return true
    const isiModul = ekstensiHalaman[proyek.slug]?.modul.map((item) => `${item.nama} ${item.keterangan.id} ${item.keterangan.en}`).join(' ') ?? ''
    const bahan = [proyek.nama, proyek.jenis.id, proyek.jenis.en, proyek.keterangan.id, proyek.keterangan.en, isiModul]
      .join(' ')
      .toLowerCase()
    return bahan.includes(kunciKata)
  })

  return daftar.slice().sort((a, b) => {
    switch (urut.value) {
      case 'namaTurun':
        return b.nama.localeCompare(a.nama)
      case 'modul':
        return modul(b.slug) - modul(a.slug) || a.nama.localeCompare(b.nama)
      default:
        return a.nama.localeCompare(b.nama)
    }
  })
})

useHead(() => ({ title: t('extensions.judul') }))
</script>

<template>
  <div class="max-w-7xl mx-auto">
    <div class="mb-6 sm:mb-8">
      <div class="flex items-center gap-3">
        <h1
          class="text-[var(--text-primary)] font-['Poppins',sans-serif]"
          style="font-size: clamp(28px, 5vw, 40px); line-height: 1.2; font-weight: 700"
        >
          {{ t('extensions.judul') }}
        </h1>
      </div>
      <p class="text-[var(--text-secondary)] font-['Inter',sans-serif]" style="font-size: 16px">
        {{ t('extensions.deskripsi') }}
      </p>
    </div>

    <div class="grid gap-2 grid-cols-1 md:grid-cols-2 mb-6 sm:mb-8 space-y-4">
      <div class="grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
        <PemilihSaring :label="t('saring.jenis')" :nilai="kunci" :opsi="jenisOpsi" @ubah="kunci = $event" />
        <PemilihSaring :label="t('saring.aplikasi')" :nilai="aplikasi" :opsi="aplikasiOpsi" @ubah="aplikasi = $event" />
        <PemilihSaring :label="t('saring.urut')" :nilai="urut" :opsi="urutOpsi" @ubah="urut = $event" />
      </div>

      <div class="flex items-center gap-3">
        <div class="relative flex-1">
          <Search class="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)] pointer-events-none flex-shrink-0" />
          <input
            v-model="kata"
            type="text"
            :placeholder="t('daftar.cariEkstensi')"
            :aria-label="t('daftar.ariaEkstensi')"
            enterkeyhint="search"
            class="w-full pl-8 pr-4 py-2 mt-1 bg-[var(--bg-surface)] border border-[var(--divider)] rounded-xl text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--brand)] transition-colors font-['Inter',sans-serif] text-base sm:text-sm"
          />
        </div>
        <TombolTampilan :tampilan="tampilan" @ubah="tampilan = $event" />
      </div>
    </div>

    <div v-if="hasil.length > 0" class="mb-8">
      <div v-if="tampilan === 'grid'" class="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
        <KartuEkstensi v-for="proyek in hasil" :key="proyek.slug" :proyek="proyek" tampilan="grid" />
      </div>
      <div v-else class="flex flex-col gap-3">
        <KartuEkstensi v-for="proyek in hasil" :key="proyek.slug" :proyek="proyek" tampilan="baris" />
      </div>
    </div>

    <div v-else class="text-center py-16 sm:py-24 mb-8">
      <div class="text-6xl sm:text-8xl mb-6 opacity-50">🔌</div>
      <h2 class="text-[var(--text-primary)] font-['Poppins',sans-serif] mb-2" style="font-size: 20px; font-weight: 600">
        {{ t('daftar.kosongEkstensi') }}
      </h2>
      <p class="text-[var(--text-secondary)] font-['Inter',sans-serif]">
        {{ t('daftar.kosongCoba') }}
      </p>
    </div>

    <div v-if="hasil.length > 0" class="text-center text-[var(--text-secondary)] font-['Inter',sans-serif] text-sm mb-8">
      {{ t('daftar.hitungEkstensi', { n: hasil.length }) }}
    </div>
  </div>
</template>
