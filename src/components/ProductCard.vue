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
  <ImageCard :pic="product.hdThumbnailUrl" @click="goToProduct" />
  <div class="description">
    <div>{{ product.defaultDisplayedPriceFormatted }}</div>
    <div>
      {{ removeSample(product.name) }}
    </div>
    <div>
      <button class="button-default" @click="addToCart">Add to cart</button>
    </div>
  </div>
</template>

<style scoped>
.description {
  padding: 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  font-size: 1rem;
  line-height: 1rem;
}
</style>
