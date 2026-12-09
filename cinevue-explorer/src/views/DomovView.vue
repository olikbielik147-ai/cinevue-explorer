<template>
  <section>
    <h1>{{nadpisStranky}}</h1>
    <VyhladavaciPanel @vyhladat="spracujVyhladavanie" />

    <Nacitavac v-if="nacitavaSa" text="Sťahujem filmy z databázy..." />
    <p v-else-if="chyba" class="chyba">{{ chyba }}</p>
    
    <div v-else class="mriezka-filmov">
      <FilmKarta 
        v-for="polozka in filmy" 
        :key="polozka.id" 
        :film="polozka" 
      />
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import FilmKarta from '@/components/FilmKarta.vue'
import VyhladavaciPanel from '@/components/VyhladavaciPanel.vue'
import Nacitavac from '@/components/Nacitavac.vue'

const API_KLUC = import.meta.env.VITE_TMDB_KLUC
const ZAKLADNA_URL = 'https://api.themoviedb.org/3'

const filmy = ref([])
const nacitavaSa = ref(false)
const chyba = ref('')
const nadpisStranky = ref('Populárne filmy')

// Funkcia na stiahnutie populárnych filmov
const nacitajPopularne = async () => {
  nacitavaSa.value = true
  chyba.value = ''
  nadpisStranky.value = 'Populárne filmy'
  
  try {
    const odpoved = await fetch(`${ZAKLADNA_URL}/movie/popular?api_key=${API_KLUC}&language=sk-SK`)
    const data = await odpoved.json()
    filmy.value = data.results || []
  } catch (err) {
    chyba.value = 'Nepodarilo sa načítať filmy. Skontroluj API kľúč.'
  } finally {
    nacitavaSa.value = false
  }
}

// Funkcia spustená po odoslaní vyhľadávacieho formulára
const spracujVyhladavanie = async (dotaz) => {
  if (!dotaz) {
    nacitajPopularne()
    return
  }

  nacitavaSa.value = true
  chyba.value = ''
  nadpisStranky.value = `Výsledky pre: "${dotaz}"`

  try {
    const odpoved = await fetch(`${ZAKLADNA_URL}/search/movie?api_key=${API_KLUC}&language=sk-SK&query=${encodeURIComponent(dotaz)}`)
    const data = await odpoved.json()
    filmy.value = data.results || []
    if (filmy.value.length === 0) {
      chyba.value = 'Nenašli sa žiadne filmy zodpovedajúce hľadaniu.'
    }
  } catch (err) {
    chyba.value = 'Chyba pri vyhľadávaní.'
  } finally {
    nacitavaSa.value = false
  }
}

// Pri prvom otvorení stránky stiahneme populárne filmy
onMounted(() => {
  nacitajPopularne()
})
</script>

<style scoped>
h1 {
  margin-bottom: 1.5rem;
  font-size: 2rem;
}
.chyba {
  color: #f43f5e;
  font-weight: bold;
}
</style>