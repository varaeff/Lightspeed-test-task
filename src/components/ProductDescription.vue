<script setup lang="ts">
import type { EcwidProduct } from '@/types'
import { useCartStore } from '@/stores/cartStore'
import { BigImage } from '@/components'
import { removeSample } from '@/utils'

const props = defineProps<{
  product: EcwidProduct | undefined
}>()

const cartStore = useCartStore()

const addToCart = () => {
  if (props.product) cartStore.addToCart(props.product)
}

const name = removeSample(props.product?.name || '')
</script>

<template>
  <div class="product-layout">
    <BigImage :image="props.product?.originalImage" />
    <div class="product-info">
      <h1>{{ name }}</h1>
      <p v-html="props.product?.description"></p>
      <p class="price">Price: {{ props.product?.defaultDisplayedPriceFormatted }}</p>
      <button class="button-default" @click="addToCart">Add to cart</button>
    </div>
  </div>
</template>

<style scoped>
.product-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

@media (max-width: 600px) {
  .product-layout {
    grid-template-columns: 1fr;
  }
}

.price {
  font-weight: bold;
  font-size: 1.2rem;
  margin: 1rem 0;
}
</style>
