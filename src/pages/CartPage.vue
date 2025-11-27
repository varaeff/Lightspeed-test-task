<script setup lang="ts">
import { useCartStore } from '@/stores/cartStore'
import { CartItem } from '@/components'
import { AlertComponent } from '@/components'
import { useRouter } from 'vue-router'
import { ref } from 'vue'

const cartStore = useCartStore()
const router = useRouter()

const checkoutCompleted = ref(false)

const gotoProducts = () => {
  router.push({ name: 'main' })
}

const handleFinal = () => {
  checkoutCompleted.value = true
  cartStore.clearCart()
}
</script>

<template>
  <div class="cart-layout">
    <h1>Check your cart:</h1>

    <AlertComponent
      v-if="checkoutCompleted"
      :title="'Congratulations on your purchase!'"
      :text="'You can find something else in our store'"
      :btn-text="'Add something to cart'"
      :btn-function="gotoProducts"
    />

    <AlertComponent
      v-else-if="!cartStore.cartItemCount"
      :alert="true"
      :title="'Your cart is empty'"
      :btn-text="'Add something to cart'"
      :btn-function="gotoProducts"
    />

    <div class="checkout" v-else>
      <ul class="cart-list">
        <li v-for="el in cartStore.cart" :key="el.product.id">
          <CartItem :item="el" />
        </li>
      </ul>
      <div>
        <h2>Total: {{ cartStore.cartTotalPrice }}</h2>
        <button class="button-default button-final" @click="handleFinal">
          Proceed to Checkout
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cart-layout {
  padding: 1rem;
}

.checkout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5rem;
}

.cart-list {
  list-style: none;
  padding: 0;
}

.button-final {
  font-size: 1.5rem;
  font-weight: bold;
  margin-top: 1rem;
}

@media (max-width: 600px) {
  .checkout {
    grid-template-columns: 1fr;
  }
}
</style>
