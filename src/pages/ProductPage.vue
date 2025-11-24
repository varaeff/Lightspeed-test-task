<script setup lang="ts">
import type { EcwidProduct } from '@/types'
import { useCartStore } from '@/stores/cartStore'
import { onMounted, ref, reactive } from 'vue'
import { useRoute } from 'vue-router'
import { loadData } from '@/api'
import { AlertComponent, LoaderComponent } from '@/components'

const cartStore = useCartStore()
const route = useRoute()

const status = reactive({
  isLoading: false,
  isLoadingFailed: false,
})

const product = ref<EcwidProduct | undefined>()
const errorMsg = ref('')
const productId = route.params.id as string

const loadProductsData = async () => {
  status.isLoading = true
  const workData = await loadData(productId)
  if (workData[1]) {
    status.isLoading = false
    status.isLoadingFailed = true

    if (workData[1] instanceof Error) {
      errorMsg.value = workData[1].message
    } else {
      errorMsg.value = String(workData[1])
    }

    return undefined
  }

  status.isLoading = false
  const product = workData[0] as EcwidProduct

  return product
}

async function initializeProducts() {
  product.value = await loadProductsData()
}

const addToCart = () => {
  if (product.value) cartStore.addToCart(product.value)
}

onMounted(async () => {
  await initializeProducts()
  console.log(product.value)
})
</script>

<template>
  <div class="padding">
    <LoaderComponent v-if="status.isLoading" />
    <AlertComponent
      v-else-if="status.isLoadingFailed"
      :title="'Loading error'"
      :text="errorMsg"
      :btn-text="'Try to reload'"
      :btn-function="initializeProducts"
    />
    <div v-else>
      <div>{{ product?.id }}</div>
      <button class="button-default" @click="addToCart">Add to cart</button>
    </div>
  </div>
</template>
