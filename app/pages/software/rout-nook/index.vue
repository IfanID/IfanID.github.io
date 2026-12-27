<script setup lang="ts">
import { ExternalLink, Mail } from 'lucide-vue-next'
import { bagianProyek, proyekBagian, proyekSlug, repoVisibilitas, type Proyek } from '~/data/proyek'
import { nookHalaman } from '~/data/rout-nook'

/* Halaman aplikasi Rout Nook, memakai gaya rinci Miyomi (v5-detail). Ini
 * halaman aplikasi yang dinilai peninjau izin Google, jadi isinya lebih
 * lengkap dari halaman aplikasi lain: tangkapan layar, daftar fitur, dan
 * fakta izin Drive ditulis utuh.
 *
 * Nama, jenis, bahasa, dan ikon diambil dari daftar proyek supaya halaman ini
 * tidak bisa berbeda dengan kartu Rout Nook di halaman /software/. */
const { t } = useI18n()
const teks = useTeks()

const proyek = proyekSlug('rout-nook') as Proyek

const bagian = computed(() => bagianProyek(proyek))

/* Rout Nook belum membuka kode sumbernya, jadi lencananya "Repo privat". */
const visibilitas = computed(() => repoVisibilitas(proyek))

const terkait = computed(() =>
  proyekBagian('aplikasi').filter((item) => item.slug !== 'rout-nook')
)

const barisJenis = computed(() => [teks(proyek.jenis), proyek.bahasa].filter(Boolean).join(' · '))

useSeoMeta({
  title: () => `${proyek.nama} · Rout`,
  description: () => teks(nookHalaman.deskripsi)
})
</script>

<template>
  <div class="v5-detail max-w-7xl mx-auto">
    <div class="flex flex-wrap items-center justify-between gap-3 mb-3 sm:mb-6">
      <TombolKembali
        :to="bagian?.halaman ?? '/software/'"
        :label="t('detail.kembali', { bagian: t('bagian.aplikasi') })"
      />
    </div>

    <section class="v5-hero">
      <img
        class="v5-logo"
        :src="proyek.ikon"
        alt=""
        width="128"
        height="128"
        decoding="async"
      />
      <h1>{{ proyek.nama }}</h1>
      <div class="v5-credits">
        <span>{{ barisJenis }}</span>
        <LencanaTanda :tag="t(`repo.${visibilitas}`)" :warna="visibilitas" />
      </div>
      <p class="v5-summary">{{ teks(nookHalaman.ringkas) }}</p>
      <p class="v5-credits">{{ teks(nookHalaman.belumRilis) }}</p>
    </section>

    <!-- Tangkapan layar berdiri di halaman aplikasinya sendiri, bukan di
         beranda: isinya menjelaskan Rout Nook, bukan seluruh proyek. -->
    <section class="app-shots" :aria-label="`${proyek.nama}, ${teks(nookHalaman.tangkapanAlt)}`">
      <a href="/tangkapan/perpustakaan.webp" target="_blank" rel="noopener noreferrer">
        <img
          src="/tangkapan/perpustakaan.webp"
          width="540"
          height="1200"
          :alt="teks(nookHalaman.tangkapanAlt)"
          loading="lazy"
          decoding="async"
        />
      </a>
    </section>

    <section class="v5-about">
      <h2>{{ t('detail.tentangJudul') }}</h2>
      <div class="theme-prose">
        <p>{{ teks(nookHalaman.tentang) }}</p>
      </div>
    </section>

    <section class="v5-about">
      <h2>{{ teks(nookHalaman.fiturJudul) }}</h2>
      <div class="theme-prose">
        <h3 class="text-[var(--text-primary)] font-semibold">
          {{ teks(nookHalaman.fiturKhasJudul) }}
        </h3>
        <ul class="list-disc ps-5 space-y-1 mt-2">
          <li v-for="(butir, urut) in nookHalaman.fiturKhas" :key="urut">
            {{ teks(butir) }}
          </li>
        </ul>
        <details class="mt-4">
          <summary class="text-[var(--text-primary)] font-semibold cursor-pointer">
            {{ teks(nookHalaman.fiturPortKomikkuJudul) }}
          </summary>
          <ul class="list-disc ps-5 space-y-1 mt-2">
            <li v-for="(butir, urut) in nookHalaman.fiturPortKomikku" :key="urut">
              {{ teks(butir) }}
            </li>
          </ul>
        </details>
        <details class="mt-4">
          <summary class="text-[var(--text-primary)] font-semibold cursor-pointer">
            {{ teks(nookHalaman.fiturMihonJudul) }}
          </summary>
          <ul class="list-disc ps-5 space-y-1 mt-2">
            <li v-for="(butir, urut) in nookHalaman.fiturMihon" :key="urut">
              {{ teks(butir) }}
            </li>
          </ul>
        </details>
      </div>
    </section>

    <!-- Bagian khusus satu fitur: alur, langkah, contoh, dan catatannya ditulis
         utuh, bukan digantung pada satu butir daftar fitur di atas. -->
    <section class="v5-about">
      <h2>{{ teks(nookHalaman.infoBabJudul) }}</h2>
      <div class="theme-prose">
        <p>{{ teks(nookHalaman.infoBabIsi) }}</p>
        <h3 class="text-[var(--text-primary)] font-semibold mt-4">
          {{ teks(nookHalaman.infoBabLangkahJudul) }}
        </h3>
        <ol class="list-decimal ps-5 space-y-1 mt-2">
          <li v-for="(butir, urut) in nookHalaman.infoBabLangkah" :key="urut">
            {{ teks(butir) }}
          </li>
        </ol>
        <p class="mt-4">{{ teks(nookHalaman.infoBabContoh) }}</p>
        <h3 class="text-[var(--text-primary)] font-semibold mt-4">
          {{ teks(nookHalaman.infoBabCatatanJudul) }}
        </h3>
        <ul class="list-disc ps-5 space-y-1 mt-2">
          <li v-for="(butir, urut) in nookHalaman.infoBabCatatan" :key="urut">
            {{ teks(butir) }}
          </li>
        </ul>
      </div>
    </section>

    <section class="v5-about">
      <h2>{{ teks(nookHalaman.cadanganJudul) }}</h2>
      <div class="theme-prose">
        <p>{{ teks(nookHalaman.cadanganIsi) }}</p>
      </div>

      <!-- Fakta izin diangkat dari aliran teks karena inilah bagian yang
           dibaca peninjau Google saat menilai pemakaian data. -->
      <dl class="mt-4">
        <div
          v-for="(baris, urut) in nookHalaman.fakta"
          :key="urut"
          class="py-3 border-b border-[var(--divider)] last:border-0"
        >
          <dt class="text-sm font-semibold text-[var(--text-primary)]">
            {{ teks(baris.label) }}
          </dt>
          <dd class="text-sm text-[var(--text-secondary)]">
            {{ teks(baris.nilai) }}
          </dd>
        </div>
      </dl>

      <div v-if="proyek.dasar" class="v5-fork">
        <span>{{ t('detail.dasar') }} {{ teks(proyek.dasar) }}</span>
      </div>
    </section>

    <section class="v5-about">
      <h2>{{ teks(nookHalaman.tautanJudul) }}</h2>
      <div class="v5-links">
        <NuxtLinkLocale to="/software/rout-nook/privacy/">
          <ExternalLink :size="16" aria-hidden />
          {{ teks(nookHalaman.tautanPrivasi) }}
        </NuxtLinkLocale>
        <a href="mailto:routbase.app@gmail.com">
          <Mail :size="16" aria-hidden />
          routbase.app@gmail.com
        </a>
        <a href="https://github.com/mihonapp/mihon" target="_blank" rel="noopener noreferrer">
          <ExternalLink :size="16" aria-hidden />
          {{ teks(nookHalaman.tautanMihon) }}
        </a>
      </div>
    </section>

    <section v-if="terkait.length" class="v5-more">
      <h2>{{ t('detail.lainnya') }}</h2>

      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        <KartuAplikasi
          v-for="item in terkait"
          :key="item.slug"
          :proyek="item"
          tampilan="grid"
        />
      </div>
    </section>
  </div>
</template>
