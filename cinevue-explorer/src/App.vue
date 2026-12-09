<template>
  <header class="hlavicka">
    <div class="kontajner navigacia">
      <RouterLink to="/" class="logo">🎬 CineVue Explorer</RouterLink>
      <nav class="menu">
        <RouterLink to="/">Domov</RouterLink>
        <RouterLink to="/oblubene">
          Obľúbené ({{ store.pocetOblubenych }})
        </RouterLink>
      </nav>
    </div>
  </header>

  <main class="kontajner hlavny-priestor">
    <RouterView />
  </main>
</template>

<script setup>
import { useOblubeneStore } from '@/stores/oblubeneStore'

const store = useOblubeneStore()
</script>

<style scoped>
.hlavicka {
  background: #1e293b;
  border-bottom: 1px solid #334155;
  padding: 1rem 0;
}
.navigacia {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.logo {
  font-size: 1.5rem;
  font-weight: bold;
  color: #38bdf8;
  text-decoration: none;
}
.menu {
  display: flex;
  gap: 1.5rem;
}
.menu a {
  color: #e2e8f0;
  text-decoration: none;
  font-weight: 500;
}
.menu a.router-link-active {
  color: #38bdf8;
}
.hlavny-priestor {
  padding-top: 2rem;
  padding-bottom: 4rem;
}
</style>