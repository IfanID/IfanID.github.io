<script setup lang="ts">
import { Download, ExternalLink, GitFork } from 'lucide-vue-next'
import { bagianProyek, proyekBagian, repoVisibilitas, type Proyek } from '~/data/proyek'

/* Badan halaman penjelasan aplikasi, mengikuti AppDetailPage Miyomi: jalan
 * kembali, kepala berisi ikon, nama, ringkasan, dan tombol repo, lalu isi
 * aplikasinya, dan karya lain di bagian yang sama.
 *
 * Nilai Miyomi yang butuh server (rating komunitas, tangkapan layar, meta
 * rilis GitHub, jumlah unduhan) tidak ada di sini. Kartu "Tentang" memuat
 * penjelasan panjang dari README repo, jadi ringkasan di kepala tetap satu
 * kalimat dan isi README tidak diulang di sana. Dipakai rute /software/<slug>/.
 *
 * Proyek yang sudah punya rilis berisi APK menampilkan tautan unduh langsung
 * lebih dulu, jadi pengunjung tidak perlu membuka repo hanya untuk mengambil
 * berkasnya. Repo tetap ada sebagai jalan kedua. */
const props = defineProps<{ proyek: Proyek }>()

const { t } = useI18n()
const teks = useTeks()

const bagian = computed(() => bagianProyek(props.proyek))

/* Keterangan visibilitas repo: publik atau privat. */
const visibilitas = computed(() => repoVisibilitas(props.proyek))

/* Karya lain di bagian yang sama, sebagai jalan masuk berikutnya. */
const terkait = computed(() =>
  proyekBagian(props.proyek.bagian).filter((item) => item.slug !== props.proyek.slug)
)

/* Baris kecil jenis dan bahasa. Bahasa kosong tidak menyisakan pemisah. */
const barisJenis = computed(() =>
  [teks(props.proyek.jenis), props.proyek.bahasa].filter(Boolean).join(' · ')
)

const labelBagian = computed(() => t(`bagian.${props.proyek.bagian}`))

/* Nama berkas diambil dari akhir alamatnya, jadi yang tampil persis nama
 * unduhan di GitHub dan tidak bisa berbeda dari tautannya. */
const namaBerkas = (url: string) => decodeURIComponent(url.split('/').pop() ?? url)
</script>

<template>
  <div class="v5-detail max-w-7xl mx-auto">
    <div class="mb-4 sm:mb-6">
      <TombolKembali
        v-if="bagian"
        :to="bagian.halaman"
        :label="t('detail.kembali', { bagian: labelBagian })"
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
      <p class="v5-summary">{{ teks(proyek.keterangan) }}</p>

      <div v-if="proyek.unduh?.versi.length" class="v5-unduh">
        <p class="v5-unduh__judul">{{ t('detail.unduh') }}</p>
        <a
          v-for="versi in proyek.unduh.versi"
          :key="versi.url"
          class="v5-unduh__berkas"
          :href="versi.url"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Download :size="18" aria-hidden />
          <span class="v5-unduh__nama">{{ namaBerkas(versi.url) }}</span>
          <span v-if="versi.utama" class="v5-unduh__utama">{{ t('detail.utama') }}</span>
        </a>
      </div>

      <a
        v-if="proyek.repo && !proyek.unduh?.versi.length"
        class="v5-primary"
        :href="proyek.repo"
        target="_blank"
        rel="noopener noreferrer"
      >
        <ExternalLink :size="18" aria-hidden />
        {{ t('detail.sumber') }}
      </a>

      <div v-if="proyek.repo && proyek.unduh?.versi.length" class="v5-links v5-links--polos">
        <a :href="proyek.repo" target="_blank" rel="noopener noreferrer">
          <ExternalLink :size="16" aria-hidden />
          {{ t('detail.sumber') }}
        </a>
      </div>

      <div v-if="proyek.dasar" class="v5-fork">
        <GitFork :size="17" aria-hidden />
        <span>{{ t('detail.dasar') }} {{ teks(proyek.dasar) }}</span>
      </div>
    </section>

    <!-- Isi aplikasi: penjelasan panjang dari README, lalu kelompok fiturnya.
         Keduanya kartu sendiri, terpisah dari tombol unduh. -->
    <section v-if="proyek.tentang" class="v5-about">
      <h2>{{ t('detail.tentangJudul') }}</h2>
      <p class="v5-teks">{{ teks(proyek.tentang) }}</p>
    </section>

    <section v-if="proyek.fitur?.length" class="v5-about">
      <h2>{{ t('detail.fiturJudul') }}</h2>
      <div class="v5-fitur">
        <div v-for="kelompok in proyek.fitur" :key="kelompok.judul.id" class="v5-fitur__kelompok">
          <h3>{{ teks(kelompok.judul) }}</h3>
          <ul class="v5-fitur__butir">
            <li v-for="butir in kelompok.butir" :key="butir.id">{{ teks(butir) }}</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Keterangan versi berdiri di kartu sendiri, terpisah dari tombol unduh:
         tombolnya tetap ringkas, sedangkan mesin, ukuran, dan format bisa
         dibaca sebagai perbandingan. -->
    <section v-if="proyek.unduh?.versi.length" class="v5-about">
      <h2>{{ t('detail.versiJudul') }}</h2>
      <div class="v5-versi">
        <div v-for="versi in proyek.unduh.versi" :key="versi.nama" class="v5-versi__item">
          <h3 class="v5-versi__nama">
            {{ versi.nama }}
            <span v-if="versi.utama" class="v5-versi__utama">{{ t('detail.utama') }}</span>
          </h3>
          <dl class="v5-versi__fakta">
            <div>
              <dt>{{ t('detail.mesin') }}</dt>
              <dd>{{ versi.mesin }}</dd>
            </div>
            <div>
              <dt>{{ t('detail.ukuran') }}</dt>
              <dd>{{ versi.ukuran }}</dd>
            </div>
            <div>
              <dt>{{ t('detail.format') }}</dt>
              <dd>{{ teks(versi.format) }}</dd>
            </div>
          </dl>
        </div>
      </div>
      <p class="v5-versi__catatan">{{ teks(proyek.unduh.catatan) }}</p>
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
