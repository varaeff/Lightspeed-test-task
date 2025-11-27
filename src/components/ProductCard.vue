<script setup lang="ts">
import { ImageCard } from '@/components'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cartStore'
import { removeSample } from '@/utils'
import type { EcwidProduct } from '@/types'

const props = defineProps<{
  product: EcwidProduct
}>()

const router = useRouter()
const cartStore = useCartStore()

const goToProduct = () => {
  router.push({ name: 'productPage', params: { id: String(props.product.id) } })
}

const addToCart = () => {
  cartStore.addToCart(props.product)
}
</script>

<template>
  <div class="product-card">
    <ImageCard :pic="product.hdThumbnailUrl" @click="goToProduct" />

    <div class="description">
      <div>{{ product.defaultDisplayedPriceFormatted }}</div>
      <div>{{ removeSample(product.name) }}</div>
      <div class="button-wrapper">
        <button class="button-default" @click="addToCart">Add to cart</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.description {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.button-wrapper {
  margin-top: auto;
}
</style>
