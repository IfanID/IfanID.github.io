<script setup lang="ts">
import { daftarProyek } from '~/data/proyek'

/* Jenis dan bahasa digabung jadi satu baris kecil. Bahasa kosong (repo
 * ekstensi yang isinya dihasilkan) tidak menyisakan pemisah menggantung. */
const barisJenis = (proyek: (typeof daftarProyek)[number]) =>
  [proyek.jenis, proyek.bahasa].filter(Boolean).join(' · ')
</script>

<template>
  <main class="halaman">
    <div class="kolom">
      <section class="pahlawan">
        <!-- alt kosong karena namanya sudah ada persis di sebelah gambar;
             mengulanginya hanya menambah ucapan pembaca layar. -->
        <img
          class="pahlawan__avatar"
          src="/avatar.png"
          alt=""
          width="256"
          height="256"
          decoding="async"
        />

        <h1 class="pahlawan__nama">Ifan</h1>
        <p class="pahlawan__baris">@IfanID · Indonesia</p>
        <p class="pahlawan__ket">
          Membuat aplikasi Android dan repo ekstensi di bawah nama Rout.
        </p>

        <p class="pahlawan__aksi">
          <a class="tombol" href="https://github.com/IfanID">GitHub</a>
        </p>
      </section>

      <section id="proyek" class="proyek" aria-labelledby="judul-proyek">
        <h2 id="judul-proyek" class="proyek__judul">Proyek</h2>

        <ul class="kartu-daftar">
          <li v-for="proyek in daftarProyek" :key="proyek.nama">
            <a class="kartu" :href="proyek.alamat">
              <!-- alt kosong karena nama proyek sudah ada di judul kartunya. -->
              <img
                class="kartu__ikon"
                :src="proyek.ikon"
                alt=""
                width="128"
                height="128"
                decoding="async"
              />
              <h3 class="kartu__nama">{{ proyek.nama }}</h3>
              <p class="kartu__jenis">{{ barisJenis(proyek) }}</p>
              <p class="kartu__ket">{{ proyek.keterangan }}</p>
            </a>
          </li>
        </ul>
      </section>
    </div>
  </main>
</template>
