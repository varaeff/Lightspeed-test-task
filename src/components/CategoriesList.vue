<script setup lang="ts">
import { useRouter } from 'vue-router'
import { watch, ref, onMounted } from 'vue'
import type { EcwidCategory } from '@/types'
import { ImageCard } from '@/components'

const props = defineProps<{
  categories: EcwidCategory[]
}>()

const router = useRouter()
const currentCategoryId = ref(router.currentRoute.value.query.category)
const shownCategories = ref<EcwidCategory[]>([])
const categoryName = ref('')

onMounted(() => {
  initializeShownCategories()
})

watch(
  () => router.currentRoute.value.query.category,
  (newVal) => {
    currentCategoryId.value = newVal as string | undefined
    initializeShownCategories()
  },
)

const initializeShownCategories = () => {
  if (currentCategoryId.value) {
    shownCategories.value = props.categories.filter(
      (category) => category.parentId?.toString() === currentCategoryId.value,
    )
  } else {
    shownCategories.value = props.categories.filter((category) => category.parentId == null)
  }

  categoryName.value =
    props.categories.find((category) => category.id.toString() === currentCategoryId.value)?.name ||
    ''
}

const goToCategory = (id: number) => {
  router.push({ query: { ...router.currentRoute.value.query, category: id } })
}
</script>

<template>
  <h2 v-if="categoryName" class="header">{{ categoryName }}</h2>
  <ul class="items_list">
    <li v-for="category in shownCategories" :key="category.id">
      <ImageCard :pic="category.hdThumbnailUrl" @click="goToCategory(category.id)" />
      <h3>{{ category.name }}</h3>
    </li>
  </ul>
</template>

<style scoped>
.header {
  margin-left: 1rem;
}

.items_list {
  grid-template-columns: repeat(auto-fit, 200px);
}

h3 {
  text-align: center;
  margin: 0;
}
</style>
