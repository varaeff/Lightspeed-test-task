<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ref, onMounted, watch } from 'vue'
import type { EcwidProduct } from '@/types'
import { ProductCard } from '@/components'

const props = defineProps<{
  products: EcwidProduct[]
}>()

const router = useRouter()
const currentCategoryId = ref(router.currentRoute.value.query.category)
const shownProducts = ref<EcwidProduct[]>([])

onMounted(() => {
  initializeShownProducts()
})

watch(
  () => router.currentRoute.value.query.category,
  (newVal) => {
    currentCategoryId.value = newVal as string | undefined
    initializeShownProducts()
  },
)

const initializeShownProducts = () => {
  if (currentCategoryId.value) {
    shownProducts.value = props.products.filter((product) =>
      product.categoryIds?.includes(Number(currentCategoryId.value)),
    )
  } else {
    shownProducts.value = props.products
  }
}
</script>

<template>
  <h2 class="center">Products</h2>
  <ul class="items_list">
    <li v-for="product in shownProducts" :key="product.id">
      <ProductCard :product="product" />
    </li>
  </ul>
</template>
