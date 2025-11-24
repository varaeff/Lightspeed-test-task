import { defineStore } from 'pinia'
import type { EcwidProduct } from '@/types'

interface StoreState {
  cart: EcwidProduct[]
}

export const useCartStore = defineStore('cartStore', {
  state: (): StoreState => ({
    cart: [],
  }),

  actions: {
    addToCart(product: EcwidProduct) {
      this.cart.push(product)
    },

    removeFromCart(productId: number) {
      this.cart = this.cart.filter((item) => item.id !== productId)
    },

    clearCart() {
      this.cart = []
    },
  },
})
