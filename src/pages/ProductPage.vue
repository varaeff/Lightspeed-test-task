<script setup lang="ts">
import type { EcwidProduct } from '@/types'
import { onMounted, ref, reactive, watch } from 'vue'
import { useRoute } from 'vue-router'
import { AlertComponent, LoaderComponent, ProductDescription } from '@/components'
import loaderController from '@/utils/loaderController'

const route = useRoute()

const status = reactive({
  isLoading: false,
  isLoadingFailed: false,
})

const product = ref<EcwidProduct | undefined>()
const errorMsg = ref('')
const productId = route.params.id as string

async function initializeProducts() {
  const { output: loadedProducts, errorMsg: loadedError } = await loaderController(true, productId)
  product.value = loadedProducts as EcwidProduct
  errorMsg.value = loadedError
}

onMounted(async () => {
  status.isLoading = true
  await initializeProducts()
  status.isLoading = false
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
    <ProductDescription :product="product" v-else />
  </div>
</template>
