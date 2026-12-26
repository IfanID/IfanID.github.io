<script setup lang="ts">
import { Search } from 'lucide-vue-next'
import { proyekBagian } from '~/data/proyek'

/* Halaman daftar aplikasi mengikuti SoftwarePage Miyomi: judul, baris saring
 * dan kotak cari, grid kartu, lalu hitungan hasil.
 *
 * Saringnya hanya bahasa dan urutan. Saringan jenis tidak dipakai karena
 * semua aplikasi Rout berjenis sama, jadi pilihannya tidak pernah menyaring
 * apa pun. Nilai saringnya memakai kunci Indonesia yang tetap, jadi pilihan
 * tidak hilang saat pembaca menukar bahasa. */
const { t } = useI18n()
const teks = useTeks()
const { tampilan } = useTampilan()

const semua = computed(() => proyekBagian('aplikasi'))

const bahasa = ref(t('saring.semua'))
const urut = ref('namaNaik')
const kata = ref('')

const bahasaOpsi = computed(() => {
  const daftar = Array.from(new Set(semua.value.map((proyek) => proyek.bahasa).filter(Boolean)))
  return [
    { nilai: t('saring.semua'), label: t('saring.semua') },
    ...daftar.map((nilai) => ({ nilai, label: nilai }))
  ]
})

const urutOpsi = computed(() => [
  { nilai: 'namaNaik', label: t('urut.namaNaik') },
  { nilai: 'namaTurun', label: t('urut.namaTurun') },
  { nilai: 'bahasa', label: t('urut.bahasa') }
])

const hasil = computed(() => {
  const kunciKata = kata.value.trim().toLowerCase()
  const daftar = semua.value.filter((proyek) => {
    if (bahasa.value !== t('saring.semua') && proyek.bahasa !== bahasa.value) return false
    if (!kunciKata) return true
    const bahan = [proyek.nama, proyek.jenis.id, proyek.jenis.en, proyek.bahasa, proyek.keterangan.id, proyek.keterangan.en]
      .join(' ')
      .toLowerCase()
    return bahan.includes(kunciKata)
  })

  return daftar.slice().sort((a, b) => {
    switch (urut.value) {
      case 'namaTurun':
        return b.nama.localeCompare(a.nama)
      case 'bahasa':
        return a.bahasa.localeCompare(b.bahasa) || a.nama.localeCompare(b.nama)
      default:
        return a.nama.localeCompare(b.nama)
    }
  })
})

useHead(() => ({ title: t('software.judul') }))
</script>

<template>
  <div class="max-w-7xl mx-auto">
    <JudulHalaman :judul="t('software.judul')" :deskripsi="t('software.deskripsi')" />

    <div class="mb-6 flex flex-col gap-3 sm:mb-8">
      <div class="flex items-center gap-3">
        <div class="relative min-w-0 flex-1">
          <Search class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
          <input
            v-model="kata"
            type="text"
            :placeholder="t('daftar.cariSoftware')"
            :aria-label="t('daftar.ariaSoftware')"
            enterkeyhint="search"
            class="min-h-11 w-full rounded-xl border border-[var(--divider)] bg-[var(--bg-surface)] pl-9 pr-4 font-['Inter',sans-serif] text-base text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] transition-colors focus:border-[var(--brand)] sm:text-sm"
          />
        </div>
        <TombolTampilan :tampilan="tampilan" @ubah="tampilan = $event" />
      </div>

      <div class="grid grid-cols-2 gap-2 sm:gap-3">
        <PemilihSaring :label="t('saring.bahasa')" :nilai="bahasa" :opsi="bahasaOpsi" @ubah="bahasa = $event" />
        <PemilihSaring :label="t('saring.urut')" :nilai="urut" :opsi="urutOpsi" @ubah="urut = $event" />
      </div>
    </div>

    <template v-if="hasil.length > 0">
      <div v-if="tampilan === 'grid'" class="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        <KartuAplikasi v-for="proyek in hasil" :key="proyek.slug" :proyek="proyek" tampilan="grid" />
      </div>
      <div v-else class="flex flex-col gap-3">
        <KartuAplikasi v-for="proyek in hasil" :key="proyek.slug" :proyek="proyek" tampilan="baris" />
      </div>

      <p class="mt-6 text-center font-['Inter',sans-serif] text-sm text-[var(--text-secondary)]">
        {{ t('daftar.hitungAplikasi', { n: hasil.length }) }}
      </p>
    </template>

    <KeadaanKosong
      v-else
      :Ikon="Search"
      :judul="t('daftar.kosongAplikasi')"
      :pesan="t('daftar.kosongCoba')"
    />
  </div>
</template>
