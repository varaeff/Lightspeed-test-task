import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'main',
      component: () => import('@/pages/MainPage.vue'),
    },
    {
      path: '/category/:id',
      name: 'categoryPage',
      component: () => import('@/pages/CategoryPage.vue'),
    },
    {
      path: '/product/:id',
      name: 'productPage',
      component: () => import('@/pages/ProductPage.vue'),
    },
    {
      path: '/cart',
      name: 'cartPage',
      component: () => import('@/pages/CartPage.vue'),
    },
  ],
})

export default router
