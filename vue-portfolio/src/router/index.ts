import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CollapseView from '../views/CollapseView.vue'
import ColorSelectorView from '../views/ColorSelectorView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/collapses',
      name: 'collapses',
      component: CollapseView
    },
    {
      path: '/color-selector',
      name: 'colorSelector',
      component: ColorSelectorView
    }
  ]
})

export default router
