<script setup lang="ts">
import { Loader } from 'lucide-vue-next'
</script>

<template>
  <div class="center">
    <div class="loader-container">
      <div>Sync is in progress</div>
      <Loader />
    </div>
  </div>
</template>

<style scoped>
.loader-container {
  display: flex;
  flex-direction: row;
  gap: 1rem;
  font-size: 1.2rem;
  color: #555;
}
</style>
