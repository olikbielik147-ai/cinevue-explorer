<template>
  <div class="nacitavac-obal">
    <div class="kruh"></div>
    <p>{{ text }}</p>
  </div>
</template>

<script setup>
defineProps({
  text: {
    type: String,
    default: 'Načítavam dáta...'
  }
})
</script>

<style scoped>
.nacitavac-obal {
  text-align: center;
  padding: 2rem;
}
.kruh {
  width: 40px;
  height: 40px;
  border: 4px solid #334155;
  border-top: 4px solid #38bdf8;
  border-radius: 50%;
  margin: 0 auto 1rem;
  animation: tocenie 1s linear infinite;
}
@keyframes tocenie {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>