<template>
  <article class="film-karta" @click="otvorDetail">
    <img :src="urlPlagatu" :alt="film.title" class="plagat" />
    <div class="info">
      <h3>{{ film.title }}</h3>
      <p class="hodnotenie">⭐ {{ film.vote_average ? film.vote_average.toFixed(1) : 'N/A' }} / 10</p>
      <TlacidloOblubene :film="film" />
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import TlacidloOblubene from './TlacidloOblubene.vue'

const props = defineProps({
  film: {
    type: Object,
    required: true
  }
})

const router = useRouter()

const urlPlagatu = computed(() => {
  return props.film.poster_path
    ? `https://image.tmdb.org/t/p/w500${props.film.poster_path}`
    : 'https://via.placeholder.com/500x750?text=Bez+plagatu'
})

const otvorDetail = () => {
  router.push({ name: 'detail-filmu', params: { id: props.film.id } })
}
</script>

<style scoped>
.film-karta {
  background: #1e293b;
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.2s;
  display: flex;
  flex-direction: column;
}
.film-karta:hover {
  transform: translateY(-5px);
}
.plagat {
  width: 100%;
  aspect-ratio: 2/3;
  object-fit: cover;
}
.info {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex-grow: 1;
}
h3 {
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
}
.hodnotenie {
  color: #fbbf24;
  margin-bottom: 1rem;
  font-size: 0.9rem;
}
</style>