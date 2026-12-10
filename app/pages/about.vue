<script setup lang="ts">
useHead({ title: 'Tentang · IfanID' })
</script>

<template>
  <main class="halaman">
    <div class="kolom kolom--teks">
      <h1 class="judul">Tentang</h1>

      <p>
        Ifan (IfanID) mengembangkan aplikasi Android dan repo ekstensi dari
        Indonesia. Proyeknya memakai awalan Rout dan diterbitkan di GitHub.
      </p>

      <dl class="fakta">
        <div>
          <dt>Nama</dt>
          <dd>Ifan</dd>
        </div>
        <div>
          <dt>GitHub</dt>
          <dd>
            <a class="tautan" href="https://github.com/IfanID">@IfanID</a>
          </dd>
        </div>
        <div>
          <dt>Organisasi</dt>
          <dd>
            <a class="tautan" href="https://github.com/respawn-outbase">
              respawn outbase
            </a>
          </dd>
        </div>
        <div>
          <dt>Lokasi</dt>
          <dd>Indonesia</dd>
        </div>
        <div>
          <dt>GitHub sejak</dt>
          <dd>2020</dd>
        </div>
      </dl>

      <p>
        <NuxtLink class="tautan" to="/#proyek">Lihat daftar proyek</NuxtLink>
      </p>
    </div>
  </main>
</template>
