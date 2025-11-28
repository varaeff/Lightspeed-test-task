<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useBreadcrumbsStore } from '@/stores/breadcrumbsStore'

const breadcrumbsStore = useBreadcrumbsStore()

const { crumbs } = storeToRefs(breadcrumbsStore)
</script>

<template>
  <nav class="breadcrumbs">
    <ul>
      <li v-for="crumb in crumbs" :key="crumb.path">
        <router-link v-if="crumb.clickable" :to="crumb.path">
          {{ crumb.name }}
        </router-link>

        <span v-else>{{ crumb.name }}</span>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.breadcrumbs ul {
  display: flex;
  gap: 8px;
  list-style: none;
  padding: 0;
  margin: 0;
}

.breadcrumbs li::after {
  content: ' / ';
}

.breadcrumbs li:last-child::after {
  content: '';
}
</style>
