<script setup lang="ts">
import { Breadcrumbs, CartComponent } from '@/components'
import { useBreadcrumbsStore } from '@/stores/breadcrumbsStore'
import { useRoute, useRouter } from 'vue-router'
import { watch, onMounted } from 'vue'

const store = useBreadcrumbsStore()
const route = useRoute()
const router = useRouter()

onMounted(() => {
  router.push({ name: 'main' })
})

watch(
  () => route.fullPath,
  (newPath) => {
    store.setBreadcrumbs(newPath)
  },
  { immediate: true },
)
</script>

<template>
  <h1 class="center">Some test store</h1>
  <div class="layout-content">
    <Breadcrumbs />
    <CartComponent />
  </div>
  <router-view />
</template>

<style scoped>
.layout-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 2rem;
  padding: 0 2rem;
}
</style>
