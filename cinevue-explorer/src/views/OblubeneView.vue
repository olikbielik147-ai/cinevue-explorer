<template>
  <section>
    <h1>Moje obľúbené filmy ({{ store.pocetOblubenych }})</h1>

    <div v-if="store.pocetOblubenych === 0" class="prazdne">
      <p>Zatiaľ nemáš uložené žiadne obľúbené filmy.</p>
      <RouterLink to="/" class="odkaz">Prejsť na výber filmov</RouterLink>
    </div>

    <div v-else class="mriezka-filmov">
      <FilmKarta 
        v-for="polozka in store.zoznamOblubenych" 
        :key="polozka.id" 
        :film="polozka" 
      />
    </div>
  </section>
</template>

<script setup>
import { useOblubeneStore } from '@/stores/oblubeneStore'
import FilmKarta from '@/components/FilmKarta.vue'

const store = useOblubeneStore()
</script>

<style scoped>
h1 {
  margin-bottom: 2rem;
}
.prazdne {
  text-align: center;
  padding: 3rem;
  background: #1e293b;
  border-radius: 10px;
}
.odkaz {
  display: inline-block;
  margin-top: 1rem;
  color: #38bdf8;
  text-decoration: none;
  font-weight: bold;
}
</style>