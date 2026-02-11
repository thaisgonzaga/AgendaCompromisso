import HomeView from '@/view/HomeView.vue'
import NovoCompromissoView from '@/view/NovoCompromissoView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/novo-compromisso',
      name: 'novo-compromisso',
      component: NovoCompromissoView
    }
  ],

})

export default router
