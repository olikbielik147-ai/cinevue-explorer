import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

import App from './App.vue'
import router from './router'
import './assets/main.css'

const aplikacia = createApp(App)
const pinia = createPinia()

pinia.use(piniaPluginPersistedstate)

aplikacia.use(pinia)
aplikacia.use(router)

aplikacia.mount('#app')