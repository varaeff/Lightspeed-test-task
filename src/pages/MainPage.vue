<script setup lang="ts">
import { AlertComponent, LoaderComponent, ProductList, CategoriesList } from '@/components'
import { onMounted, reactive, ref, watch } from 'vue'
import type { EcwidProduct, EcwidCategory } from '@/types'
import loaderController from '@/utils/loaderController'

const status = reactive({
  isLoading: false,
  isLoadingFailed: false,
})

const products = ref<EcwidProduct[]>([])
const categories = ref<EcwidCategory[]>([])
const errorMsg = ref('')

async function initializeProducts() {
  const { output: loadedProducts, errorMsg: loadedError } = await loaderController(true)
  products.value = loadedProducts as EcwidProduct[]
  errorMsg.value = loadedError
}

async function initializeCategories() {
  const { output: loadedCategories, errorMsg: loadedError } = await loaderController(false)
  categories.value = loadedCategories as EcwidCategory[]
  errorMsg.value = loadedError
}

onMounted(async () => {
  status.isLoading = true
  await initializeProducts()
  await initializeCategories()
  status.isLoading = false
  console.log(products.value)
})

watch(
  () => errorMsg.value,
  (newVal) => {
    status.isLoadingFailed = newVal !== ''
  },
)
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

    <div v-else>
      <CategoriesList :categories="categories" />
      <ProductList :products="products" />
    </div>
  </div>
</template>
