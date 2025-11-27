<script setup lang="ts">
import { AlertComponent, LoaderComponent, ProductList } from '@/components'
import { loadData } from '@/api'
import { onMounted, reactive, ref } from 'vue'
import type { EcwidProduct } from '@/types'

const status = reactive({
  isLoading: false,
  isLoadingFailed: false,
})

const products = ref<EcwidProduct[]>([])
const errorMsg = ref('')

const loadProductsData = async () => {
  status.isLoading = true
  const workData = await loadData()
  if (workData[1]) {
    status.isLoading = false
    status.isLoadingFailed = true

    if (workData[1] instanceof Error) {
      errorMsg.value = workData[1].message
    } else {
      errorMsg.value = String(workData[1])
    }

    return []
  }

  status.isLoading = false
  const products = workData[0] as EcwidProduct[]

  return products
}

async function initializeProducts() {
  products.value = await loadProductsData()
}

onMounted(async () => {
  await initializeProducts()
})
</script>

<template>
  <div class="padding">
    <LoaderComponent v-if="status.isLoading" />
    <AlertComponent
      v-else-if="status.isLoadingFailed"
      :alert="true"
      :title="'Loading error'"
      :text="errorMsg"
      :btn-text="'Try to reload'"
      :btn-function="initializeProducts"
    />

    <ProductList :products="products" v-else></ProductList>
  </div>
</template>
