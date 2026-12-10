<script setup lang="ts">
/* Tahun dihitung, bukan ditulis tangan: halaman ini statis, jadi angka yang
 * ditulis manual akan jadi salah tanpa ada yang memberitahu. */
const tahun = new Date().getFullYear()
</script>

<template>
  <div class="situs">
    <header class="kepala">
      <div class="kolom kepala__isi">
        <NuxtLink to="/" class="merek">IfanID</NuxtLink>

        <nav class="nav" aria-label="Navigasi utama">
          <NuxtLink to="/" class="nav__tautan">Beranda</NuxtLink>
          <NuxtLink to="/about" class="nav__tautan">Tentang</NuxtLink>
        </nav>
      </div>
    </header>

    <NuxtPage />

    <footer class="kaki">
      <div class="kolom kaki__isi">
        <p>© {{ tahun }} IfanID</p>
      </div>
    </footer>
  </div>
</template>
