<script setup lang="ts">
import type { EcwidProduct } from '@/types'
import { removeSample } from '@/utils'
import { useCartStore } from '@/stores/cartStore'
import { Plus, Minus } from 'lucide-vue-next'
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps<{
  item: {
    product: EcwidProduct
    count: number
  }
}>()

const cartStore = useCartStore()
const router = useRouter()

const handleRemove = () => {
  cartStore.removeAllFromCart(props.item.product.id)
}

const handleAdd = () => {
  cartStore.addToCart(props.item.product)
}

const handleReduce = () => {
  cartStore.removeFromCart(props.item.product.id)
}

const goToProduct = () => {
  router.push({ name: 'productPage', params: { id: String(props.item.product.id) } })
}

const price = computed(() => {
  return (props.item.product.price * props.item.count).toFixed(2)
})

const currency = computed(() => {
  return props.item.product.defaultDisplayedPriceFormatted[0]
})
</script>

<template>
  <div class="cart-item">
    <img
      class="thumbnail"
      :src="item.product.smallThumbnailUrl"
      :alt="item.product.name"
      @click="goToProduct"
    />
    <div class="item-info">
      <h2 class="item-name">{{ removeSample(item.product.name) }}</h2>
      <div class="item-quantity">
        <p>Quantity: {{ item.count }}</p>
        <button class="change-count" @click="handleAdd"><Plus class="icon" /></button>
        <button class="change-count" @click="handleReduce"><Minus class="icon" /></button>
      </div>
      <p class="item-price">Price: {{ `${currency} ${price}` }}</p>
      <button class="button-default" @click="handleRemove">Remove from cart</button>
    </div>
  </div>
</template>

<style scoped>
.cart-item {
  display: flex;
  border-bottom: 1px solid #ccc;
  margin-bottom: 1rem;
}

.item-info {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.item-info * {
  margin: 0;
}

.thumbnail {
  height: 9rem;
  margin-right: 1rem;
  margin-bottom: 1rem;
  cursor: pointer;
}

.button-default {
  width: fit-content;
}

.change-count {
  background: none;
  border: none;
  cursor: pointer;
}

.item-quantity {
  display: flex;
  align-items: center;
}

.icon {
  width: 1rem;
  height: 1rem;
}
</style>
