import { createRouter, createWebHashHistory } from 'vue-router'
import DomovView from '../views/DomovView.vue'
import DetailFilmuView from '../views/DetailFilmuView.vue'
import OblubeneView from '../views/OblubeneView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'domov',
      component: DomovView
    },
    {
      path: '/film/:id',
      name: 'detail-filmu',
      component: DetailFilmuView
    },
    {
      path: '/oblubene',
      name: 'oblubene',
      component: OblubeneView
    }
  ]
})

export default router