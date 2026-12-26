<script setup lang="ts">
import { Search } from 'lucide-vue-next'
import { proyekBagian } from '~/data/proyek'
import { ekstensiHalaman } from '~/data/ekstensi'

/* Halaman daftar repo ekstensi mengikuti ExtensionsPage Miyomi. Saringnya
 * aplikasi penerima, urutnya nama dan jumlah modul: semuanya data yang
 * benar-benar ada di Rout.
 *
 * Saringan jenis tidak dipakai karena isinya sepadan dengan aplikasi penerima
 * (Cloudstream atau Komikku dan Mihon), jadi pilihannya hanya mengulang. */
const { t } = useI18n()
const { tampilan } = useTampilan()

const semua = computed(() => proyekBagian('ekstensi'))
const modul = (slug: string) => ekstensiHalaman[slug]?.modul.length ?? 0

const aplikasi = ref(t('saring.semua'))
const urut = ref('namaNaik')
const kata = ref('')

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
    <JudulHalaman :judul="t('extensions.judul')" :deskripsi="t('extensions.deskripsi')" />

    <div class="mb-6 flex flex-col gap-3 sm:mb-8">
      <div class="flex items-center gap-3">
        <div class="relative min-w-0 flex-1">
          <Search class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
          <input
            v-model="kata"
            type="text"
            :placeholder="t('daftar.cariEkstensi')"
            :aria-label="t('daftar.ariaEkstensi')"
            enterkeyhint="search"
            class="min-h-11 w-full rounded-xl border border-[var(--divider)] bg-[var(--bg-surface)] pl-9 pr-4 font-['Inter',sans-serif] text-base text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] transition-colors focus:border-[var(--brand)] sm:text-sm"
          />
        </div>
        <TombolTampilan :tampilan="tampilan" @ubah="tampilan = $event" />
      </div>

      <div class="grid grid-cols-2 gap-2 sm:gap-3">
        <PemilihSaring :label="t('saring.aplikasi')" :nilai="aplikasi" :opsi="aplikasiOpsi" @ubah="aplikasi = $event" />
        <PemilihSaring :label="t('saring.urut')" :nilai="urut" :opsi="urutOpsi" @ubah="urut = $event" />
      </div>
    </div>

    <template v-if="hasil.length > 0">
      <div v-if="tampilan === 'grid'" class="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        <KartuEkstensi v-for="proyek in hasil" :key="proyek.slug" :proyek="proyek" tampilan="grid" />
      </div>
      <div v-else class="flex flex-col gap-3">
        <KartuEkstensi v-for="proyek in hasil" :key="proyek.slug" :proyek="proyek" tampilan="baris" />
      </div>

      <p class="mt-6 text-center font-['Inter',sans-serif] text-sm text-[var(--text-secondary)]">
        {{ t('daftar.hitungEkstensi', { n: hasil.length }) }}
      </p>
    </template>

    <KeadaanKosong
      v-else
      :Ikon="Search"
      :judul="t('daftar.kosongEkstensi')"
      :pesan="t('daftar.kosongCoba')"
    />
  </div>
</template>
