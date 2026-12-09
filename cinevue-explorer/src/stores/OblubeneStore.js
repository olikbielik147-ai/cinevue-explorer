import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useOblubeneStore = defineStore('oblubene', () => {
  
  const zoznamOblubenych = ref([])

  
  const pocetOblubenych = computed(() => zoznamOblubenych.value.length)

  
  const jeOblubeny = (idFilmu) => {
    return zoznamOblubenych.value.some((film) => film.id === idFilmu)
  }

  const prepniOblubeny = (film) => {
    const index = zoznamOblubenych.value.findIndex((f) => f.id === film.id)
    if (index === -1) {
      zoznamOblubenych.value.push(film)
    } else {
      zoznamOblubenych.value.splice(index, 1)
    }
  }

  return {
    zoznamOblubenych,
    pocetOblubenych,
    jeOblubeny,
    prepniOblubeny
  }
}, {
  persist: true
})