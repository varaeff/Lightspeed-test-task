<script setup lang="ts">
import MainLayout from './layouts/MainLayout.vue'
import { useCartStore } from '@/stores/cartStore'

const cartStore = useCartStore()
cartStore.initCart()
</script>

<template>
  <MainLayout>
    <router-view />
  </MainLayout>
</template>

<style scoped></style>
