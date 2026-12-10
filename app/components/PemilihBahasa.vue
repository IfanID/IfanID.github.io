<script setup lang="ts">
import { Globe, Check } from 'lucide-vue-next'

/* Tombol ganti bahasa di kepala.
 *
 * Miyomi hanya berbahasa Inggris, jadi tidak punya tombol ini; gayanya
 * disamakan dengan saklar tema di sebelahnya. Tiap bahasa punya tautan
 * sungguhan, bukan nilai yang dikendalikan JavaScript, jadi tetap bisa
 * dirayapi mesin pencari dan jalan tanpa JavaScript.
 *
 * Pilihan disimpan di cookie supaya bertahan antar kunjungan. Yang menentukan
 * bahasa tetap pembaca sendiri, bukan tebakan dari bahasa peramban: cookie ini
 * cuma mengingat pilihan yang pernah dibuat. */
const { locale, locales } = useI18n()
const jalurBahasa = useSwitchLocalePath()
const jalur = useLocalePath()
const rute = useRoute()

const terbuka = ref(false)
const akar = ref<HTMLElement | null>(null)

const pilihanTersimpan = useCookie<string | null>('bahasa', {
  maxAge: 60 * 60 * 24 * 365,
  path: '/',
  sameSite: 'lax'
})

watch(locale, (baru) => {
  pilihanTersimpan.value = baru
})

/* Bahasa tujuan memakai alamat halaman ini sendiri. Halaman 404 tidak punya
 * pasangan bahasa, jadi tautannya jatuh ke beranda bahasa tujuan supaya tidak
 * pernah kosong. */
const tujuan = (kode: string) => {
  if (kode === locale.value) return rute.path
  return jalurBahasa(kode) || jalur('/', kode)
}

const pilihan = computed(() =>
  locales.value.map((item) => {
    const kode = typeof item === 'string' ? item : item.code
    const label = typeof item === 'string' ? item : item.name ?? item.code
    return { kode, label, alamat: tujuan(kode), singkat: kode.toUpperCase() }
  })
)

const namaSekarang = computed(
  () => pilihan.value.find((item) => item.kode === locale.value)?.singkat ?? locale.value.toUpperCase()
)

const padaKlikLuar = (peristiwa: MouseEvent) => {
  if (akar.value && !akar.value.contains(peristiwa.target as Node)) terbuka.value = false
}

onMounted(() => {
  document.addEventListener('click', padaKlikLuar)

  if (!pilihanTersimpan.value) {
    pilihanTersimpan.value = locale.value
    return
  }

  /* Pengunjung yang membuka akar situs diantar ke bahasa yang pernah dipilih.
   * Alamat halaman lain dibiarkan apa adanya: tautan yang sengaja dibuka
   * tidak dibelokkan. */
  if (pilihanTersimpan.value !== locale.value && rute.path === '/') {
    navigateTo(jalur('/', pilihanTersimpan.value))
  }
})

onBeforeUnmount(() => document.removeEventListener('click', padaKlikLuar))
</script>

<template>
  <div ref="akar" class="relative inline-block">
    <button
      type="button"
      class="p-2 flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--brand)] rounded-full hover:bg-[var(--chip-bg)] transition-colors select-none"
      :aria-label="$t('kepala.gantiBahasa')"
      :aria-expanded="terbuka"
      aria-haspopup="true"
      @click="terbuka = !terbuka"
    >
      <Globe class="w-5 h-5" />
      <span class="text-xs font-medium">{{ namaSekarang }}</span>
    </button>

    <!-- Daftarnya tetap ditulis walau tertutup supaya tautan bahasa benar-
         benar ada di HTML statis dan bisa dirayapi mesin pencari; yang
         disembunyikan cuma tampilannya, bukan tautannya. -->
    <div
      class="absolute right-0 top-full mt-2 w-40 bg-[var(--bg-surface)]/95 backdrop-blur-xl border border-[var(--divider)]/50 rounded-2xl shadow-xl z-50 py-1.5 animate-fade-in"
      :class="terbuka ? '' : 'hidden'"
    >
      <div class="px-3 py-1 text-[10px] font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-1">
        {{ $t('kepala.bahasa') }}
      </div>
      <NuxtLink
        v-for="item in pilihan"
        :key="item.kode"
        :to="item.alamat"
        :lang="item.kode"
        class="w-full flex items-center justify-between px-3 py-2 text-xs transition-colors hover:bg-[var(--chip-bg)]"
        :class="item.kode === locale ? 'text-[var(--brand)] font-semibold' : 'text-[var(--text-primary)]'"
        @click="terbuka = false"
      >
        <span>{{ item.label }}</span>
        <Check v-if="item.kode === locale" class="w-3.5 h-3.5" />
      </NuxtLink>
    </div>
  </div>
</template>
