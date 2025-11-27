<script setup lang="ts">
import CartComponent from '@/components/CartComponent.vue'
</script>

<template>
  <h1 class="center">Some test store</h1>
  <div class="layout-content">
    <div>bread/crumbs</div>
    <CartComponent />
  </div>
  <router-view />
</template>

<style scoped>
.layout-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 2rem;
  padding: 0 2rem;
}
</style>
