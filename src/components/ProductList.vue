<script setup lang="ts">
import type { EcwidProduct } from '@/types'
import { ProductCard } from '@/components'

const props = defineProps<{
  products: EcwidProduct[]
}>()
</script>

<template>
  <h2 class="center">Products</h2>
  <ul class="products_list">
    <li v-for="product in props.products" :key="product.id">
      <ProductCard :product="product" />
    </li>
  </ul>
</template>

<style scoped>
.products_list {
  width: 100%;
  list-style: none;
  display: grid;
  padding: 1rem;
  gap: 1rem;
  margin: 0;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}
</style>
