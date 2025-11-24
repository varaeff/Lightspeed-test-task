<script setup lang="ts">
import { CircleAlert } from 'lucide-vue-next'

const props = defineProps({
  title: String,
  text: String,
  btnText: String,
  btnFunction: Function,
})

const handleClick = () => {
  if (props.btnFunction) {
    props.btnFunction()
  }
}
</script>

<template>
  <div class="center">
    <div class="alert-component">
      <CircleAlert class="alert-icon" />
      <div class="alert-content">
        <div>{{ title }}</div>
        <div>{{ text }}</div>
        <button class="button-default" @click="handleClick">
          {{ btnText }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.alert-component {
  width: 40%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  text-align: center;
  padding: 1rem;
  box-shadow: #ff4d4f 0px 0px 10px 0px;
  border-radius: 0.5rem;
}

.alert-icon {
  width: 3rem;
  height: 3rem;
  color: #ff4d4f;
}

.alert-content {
  display: flex;
  flex-direction: column;
  font-size: 1.5rem;
  gap: 0.5rem;
}

@media screen and (max-width: 500px) {
  .alert-component {
    width: 90%;
  }
}
</style>
