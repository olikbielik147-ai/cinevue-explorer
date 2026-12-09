<template>
  <button 
    @click.stop="spracujKliknutie" 
    class="btn-oblubene"
    :class="{ aktivne: jeVObubenych }"
  >
    {{ jeVObubenych ? '❤️ V obľúbených' : '🤍 Pridať do obľúbených' }}
  </button>
</template>

<script setup>
import { computed } from 'vue'
import { useOblubeneStore } from '@/stores/oblubeneStore'

const props = defineProps({
  film: {
    type: Object,
    required: true
  }
})

const store = useOblubeneStore()
const jeVObubenych = computed(() => store.jeOblubeny(props.film.id))

const spracujKliknutie = () => {
  store.prepniOblubeny(props.film)
}
</script>

<style scoped>
.btn-oblubene {
  background: #1e293b;
  color: white;
  border: 1px solid #475569;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  width: 100%;
  font-weight: bold;
  transition: 0.2s;
}
.btn-oblubene:hover {
  background: #334155;
}
.btn-oblubene.aktivne {
  background: #be123c;
  border-color: #f43f5e;
}
</style>