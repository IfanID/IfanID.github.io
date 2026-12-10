<script setup lang="ts">
import { Search, X, ArrowRight } from 'lucide-vue-next'

/* Kotak cari melayang, susunannya mengikuti SearchModal Miyomi: panel di
 * tengah atas, masukan besar, daftar hasil dengan lencana jenis, lalu saran
 * kata saat belum ada yang diketik.
 *
 * Dibuka tombol di kepala dan kotak besar di beranda lewat useKotakCari.
 * Pintasan papan tombolnya dipasang di Kepala.vue karena di sana peristiwa
 * keydown sudah ditangani.
 *
 * Isinya dari data yang sudah jadi saat dibangun, jadi tidak ada permintaan
 * jaringan. Memakai elemen <dialog> bawaan peramban, jadi fokus terkunci di
 * dalamnya dan Escape menutup tanpa JavaScript tambahan. */
const { t } = useI18n()
const teks = useTeks()
const { terbuka, tutup } = useKotakCari()
const { cari } = usePencarian()

const kata = ref('')
const hasil = computed(() => cari(kata.value, 10))
const tepat = computed(() => kata.value.trim().length > 0)

const akar = ref<HTMLDialogElement | null>(null)
const masukan = ref<HTMLInputElement | null>(null)

const jenisKelas: Record<string, string> = {
  aplikasi: 'bg-blue-500/10 text-blue-500',
  ekstensi: 'bg-purple-500/10 text-purple-500',
  panduan: 'bg-orange-500/10 text-orange-500',
  tulisan: 'bg-rose-500/10 text-rose-500',
  bagian: 'bg-[var(--chip-bg)] text-[var(--brand)]',
  halaman: 'bg-[var(--chip-bg)] text-[var(--brand)]',
  tanya: 'bg-teal-500/10 text-teal-500'
}

const saran = ['manga', 'cloudstream', 'komik', 'rout', 'android']

watch(terbuka, (nilai) => {
  const dialog = akar.value
  if (!dialog) return
  if (nilai && !dialog.open) {
    dialog.showModal()
    nextTick(() => masukan.value?.focus())
  } else if (!nilai && dialog.open) {
    dialog.close()
  }
})

const padaTutup = () => {
  kata.value = ''
  if (terbuka.value) tutup()
}

/* Klik di area gelap di luar panel menutup kotak; klik di dalam panel
 * tidak. */
const padaLatar = (peristiwa: MouseEvent) => {
  if (peristiwa.target === akar.value) tutup()
}
</script>

<template>
  <dialog
    ref="akar"
    class="fixed inset-0 z-[9999] m-0 h-full w-full max-h-none max-w-none bg-black/5 backdrop-blur-sm"
    :aria-label="t('cari.judul')"
    @close="padaTutup"
    @click="padaLatar"
  >
    <div class="absolute inset-x-4 top-4 mx-auto flex max-h-[85dvh] max-w-2xl flex-col rounded-2xl border border-[var(--divider)] bg-[var(--bg-surface)] shadow-lg sm:top-12 md:top-16">
      <div class="flex items-center justify-between p-4 border-b border-[var(--divider)] flex-shrink-0">
        <h2 class="text-lg font-semibold text-[var(--text-primary)]">{{ t('cari.judul') }}</h2>
        <button
          type="button"
          class="p-2 rounded-lg hover:bg-[var(--chip-bg)] transition-colors text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          :aria-label="t('cari.tutup')"
          @click="tutup"
        >
          <X class="w-5 h-5" />
        </button>
      </div>

      <div class="shrink-0 p-4 pb-2 sm:p-6 sm:pb-2">
        <div class="flex items-center gap-3 px-4 py-3 bg-[var(--bg-page)]/50 border-2 border-[var(--divider)] focus-within:border-[var(--brand)] rounded-xl transition-all">
          <Search class="w-5 h-5 text-[var(--text-secondary)]" />
          <input
            ref="masukan"
            v-model="kata"
            type="search"
            class="min-w-0 flex-1 bg-transparent outline-none text-base text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
            :placeholder="t('cari.ketik')"
            :aria-label="t('cari.ketik')"
          />
        </div>
      </div>

      <div class="overflow-y-auto px-4 pb-6 sm:px-6">
        <div v-if="tepat" class="space-y-2 mt-2">
          <p v-if="!hasil.length" class="text-center py-8 text-[var(--text-secondary)]">
            {{ t('cari.kosong') }}
          </p>

          <NuxtLinkLocale
            v-for="item in hasil"
            v-else
            :key="`${item.jenis}-${item.id}`"
            :to="item.halaman"
            class="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--bg-elev-1)] transition-colors text-left group border border-transparent hover:border-[var(--divider)]"
            @click="tutup"
          >
            <div class="w-10 h-10 rounded-lg bg-[var(--bg-elev-2)] flex items-center justify-center flex-shrink-0 overflow-hidden">
              <img v-if="item.ikon" :src="item.ikon" alt="" class="w-full h-full object-contain" loading="lazy" decoding="async" />
              <Search v-else class="w-5 h-5 text-[var(--text-secondary)]" />
            </div>
            <div class="flex-1 min-w-0">
              <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5 mb-0.5">
                <h3 class="basis-full sm:basis-auto sm:max-w-[60%] font-medium text-[var(--text-primary)] truncate">
                  {{ teks(item.nama) }}
                </h3>
                <span class="text-[10px] px-1.5 py-0.5 rounded-full font-medium uppercase" :class="jenisKelas[item.jenis]">
                  {{ t(`cari.jenis.${item.jenis}`) }}
                </span>
              </div>
              <p class="text-xs text-[var(--text-secondary)] line-clamp-2">{{ teks(item.keterangan) }}</p>
            </div>
            <div class="hidden sm:block opacity-0 group-hover:opacity-100 transition-opacity text-[var(--text-secondary)]">
              <ArrowRight class="w-4 h-4" />
            </div>
          </NuxtLinkLocale>
        </div>

        <div v-else class="mt-2">
          <div class="flex flex-wrap gap-2">
            <span class="text-sm text-[var(--text-secondary)] self-center mr-1">{{ t('cari.coba') }}</span>
            <button
              v-for="kataSaran in saran"
              :key="kataSaran"
              type="button"
              class="px-3 py-1 text-sm bg-[var(--chip-bg)] hover:bg-[var(--brand)] text-[var(--text-secondary)] hover:text-white rounded-lg transition-all"
              @click="kata = kataSaran"
            >
              {{ kataSaran }}
            </button>
          </div>
          <p class="mt-6 text-xs text-[var(--text-secondary)]">{{ t('cari.petunjuk') }}</p>
        </div>
      </div>
    </div>
  </dialog>
</template>
