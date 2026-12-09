<template>
  <form @submit.prevent="odosliHladanie" class="hladanie-form">
    <input 
      id="vyhladavanie-filmu"
      name="vyhladavanie"
      type="text" 
      v-model="hladanyVyraz" 
      placeholder="Zadaj názov filmu (napr. Matrix)..." 
      class="vstup"
    />
    <button type="submit" class="tlacidlo">Hľadať</button>
    <button v-if="hladanyVyraz" type="button" @click="vymazHladanie" class="tlacidlo-zrusit">✕</button>
  </form>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['vyhladat'])
const hladanyVyraz = ref('')

const odosliHladanie = () => {
  emit('vyhladat', hladanyVyraz.value.trim())
}

const vymazHladanie = () => {
  hladanyVyraz.value = ''
  emit('vyhladat', '')
}
</script>

<style scoped>
.hladanie-form {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 2rem;
  max-width: 600px;
}
.vstup {
  flex-grow: 1;
  padding: 0.75rem 1rem;
  border-radius: 6px;
  border: 1px solid #475569;
  background: #0f172a;
  color: white;
  font-size: 1rem;
}
.tlacidlo {
  background: #38bdf8;
  color: #0f172a;
  font-weight: bold;
  border: none;
  padding: 0 1.5rem;
  border-radius: 6px;
  cursor: pointer;
}
.tlacidlo-zrusit {
  background: #475569;
  color: white;
  border: none;
  padding: 0 1rem;
  border-radius: 6px;
  cursor: pointer;
}
</style>