import { defineStore } from 'pinia'
import type { EcwidProduct } from '@/types'

interface StoreState {
  cart: { product: EcwidProduct; count: number }[]
}

export const useCartStore = defineStore('cartStore', {
  state: (): StoreState => ({
    cart: [],
  }),

  actions: {
    initCart() {
      const savedCart = localStorage.getItem('testStoreCart')
      if (savedCart) {
        this.cart = JSON.parse(savedCart)
      }
    },

    addToCart(item: EcwidProduct) {
      const existingItem = this.cart.find((cartItem) => cartItem.product.id === item.id)
      if (existingItem) {
        existingItem.count += 1
      } else {
        this.cart.push({ product: item, count: 1 })
      }

      this.saveCart()
    },

    removeFromCart(itemId: number) {
      const existingItem = this.cart.find((cartItem) => cartItem.product.id === itemId)
      if (existingItem) {
        if (existingItem.count > 1) {
          existingItem.count -= 1
        } else {
          this.cart = this.cart.filter((cartItem) => cartItem.product.id !== itemId)
        }
      }

      this.saveCart()
    },

    removeAllFromCart(itemId: number) {
      this.cart = this.cart.filter((cartItem) => cartItem.product.id !== itemId)
      this.saveCart()
    },

    saveCart() {
      localStorage.setItem('testStoreCart', JSON.stringify(this.cart))
    },

    clearCart() {
      this.cart = []
    },
  },

  getters: {
    cartItemCount: (state) => state.cart.reduce((total, item) => total + item.count, 0),

    cartTotalPrice: (state) => {
      const total = state.cart
        .reduce((total, item) => total + item.product.price * item.count, 0)
        .toFixed(2)

      const currency =
        state.cart.length > 0 ? state.cart[0]?.product.defaultDisplayedPriceFormatted[0] : '$'

      return `${currency} ${total}`
    },
  },
})
