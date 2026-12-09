<template>
  <section>
    <button @click="router.back()" class="btn-spat">← Späť</button>

    <Nacitavac v-if="nacitavaSa" text="Načítavam detaily filmu..." />

    <div v-else-if="detailFilmu" class="detail-kontajner">
      <div class="hlavny-obsah">
        <img :src="urlPlagatu" :alt="detailFilmu.title" class="velky-plagat" />
        
        <div class="textove-info">
          <h1>{{ detailFilmu.title }}</h1>
          <p class="podnadpis">
            Dátum vydania: {{ detailFilmu.release_date }} | 
            Hodnotenie: ⭐ {{ detailFilmu.vote_average?.toFixed(1) }}
          </p>
          <p class="popis">{{ detailFilmu.overview || 'Popis v slovenčine nie je dostupný.' }}</p>
          
          <div class="akcia">
            <TlacidloOblubene :film="detailFilmu" />
          </div>
        </div>
      </div>

      <h2>Hlavné obsadenie</h2>
      <div class="zoznam-hercov">
        <HerecOdznak 
          v-for="clen in herci" 
          :key="clen.id" 
          :herec="clen" 
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Nacitavac from '@/components/Nacitavac.vue'
import TlacidloOblubene from '@/components/TlacidloOblubene.vue'
import HerecOdznak from '@/components/HerecOdznak.vue'

const route = useRoute()
const router = useRouter()
const API_KLUC = import.meta.env.VITE_TMDB_KLUC

const detailFilmu = ref(null)
const herci = ref([])
const nacitavaSa = ref(true)

const urlPlagatu = computed(() => {
  return detailFilmu.value?.poster_path
    ? `https://image.tmdb.org/t/p/w500${detailFilmu.value.poster_path}`
    : 'https://via.placeholder.com/500x750?text=Bez+plagatu'
})

onMounted(async () => {
  const idFilmu = route.params.id
  try {
    // Stiahneme detail filmu aj s hercami (credits) naraz
    const odpoved = await fetch(`https://api.themoviedb.org/3/movie/${idFilmu}?api_key=${API_KLUC}&language=sk-SK&append_to_response=credits`)
    const data = await odpoved.json()
    detailFilmu.value = data
    // Zoberieme prvých 8 hercov
    herci.value = data.credits?.cast?.slice(0, 8) || []
  } finally {
    nacitavaSa.value = false
  }
})
</script>

<style scoped>
.btn-spat {
  background: #334155;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  margin-bottom: 1.5rem;
}
.hlavny-obsah {
  display: flex;
  gap: 2rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
}
.velky-plagat {
  width: 300px;
  border-radius: 10px;
}
.textove-info {
  flex: 1;
  min-width: 280px;
}
h1 {
  font-size: 2.2rem;
  margin-bottom: 0.5rem;
}
.podnadpis {
  color: #94a3b8;
  margin-bottom: 1.5rem;
}
.popis {
  line-height: 1.6;
  margin-bottom: 2rem;
}
.akcia {
  max-width: 250px;
}
.zoznam-hercov {
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  padding-bottom: 1rem;
  margin-top: 1rem;
}
</style>