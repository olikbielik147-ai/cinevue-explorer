<template>
  <div class="herec-karta">
    <img :src="fotkaHerca" :alt="herec.name" />
    <p class="meno">{{ herec.name }}</p>
    <p class="postava">{{ herec.character }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  herec: {
    type: Object,
    required: true
  }
})

const fotkaHerca = computed(() => {
  return props.herec.profile_path
    ? `https://image.tmdb.org/t/p/w200${props.herec.profile_path}`
    : 'https://via.placeholder.com/200x300?text=Bez+fotky'
})
</script>

<style scoped>
.herec-karta {
  background: #1e293b;
  border-radius: 8px;
  padding: 0.5rem;
  text-align: center;
  width: 130px;
  flex-shrink: 0;
}
img {
  width: 100%;
  border-radius: 6px;
  aspect-ratio: 2/3;
  object-fit: cover;
  margin-bottom: 0.5rem;
}
.meno {
  font-weight: bold;
  font-size: 0.85rem;
}
.postava {
  font-size: 0.75rem;
  color: #94a3b8;
}
</style>