<script setup lang="ts">
import { ShoppingBasket } from 'lucide-vue-next'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cartStore'

const router = useRouter()
const cartStore = useCartStore()

const gotoCart = () => {
  router.push({ name: 'cartPage' })
}
</script>

<template>
  <div class="cart-group" @click="gotoCart">
    <ShoppingBasket class="icon" />
    <div v-if="cartStore.cartItemCount" class="badge">{{ cartStore.cartItemCount }}</div>
  </div>
</template>

<style scoped>
.cart-group {
  position: relative;
  cursor: pointer;
}

.icon {
  width: 2rem;
  height: 2rem;
}

.badge {
  position: absolute;
  right: -3px;
  bottom: -3px;
  padding: 1px 4px;
  border: 1px solid black;
  border-radius: 50%;
  background-color: white;
  font-size: 0.75rem;
  z-index: 10;
  user-select: none;
}
</style>
