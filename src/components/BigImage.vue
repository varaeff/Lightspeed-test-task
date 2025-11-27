<script setup lang="ts">
import { ref, reactive, onMounted, watch } from 'vue'

const props = defineProps<{
  image: { width: number; height: number; url: string } | undefined
}>()

const container = ref<HTMLElement | null>(null)
const magnifier = ref<HTMLElement | null>(null)
const imgEl = ref<HTMLImageElement | null>(null)
const isPressed = ref(false)

const state = reactive({
  scale: 2,
  size: 200,
})

const updateContainerSize = () => {
  if (!container.value || !props.image) return

  const width = container.value.offsetWidth
  const ratio = props.image.height / props.image.width

  const naturalHeight = width * ratio
  const maxHeight = window.innerHeight * 0.8

  container.value.style.height = `${Math.min(naturalHeight, maxHeight)}px`
}

onMounted(() => {
  updateContainerSize()
  window.addEventListener('resize', updateContainerSize)
})

watch(
  () => props.image,
  () => updateContainerSize(),
)

const onMouseMove = (e: MouseEvent) => {
  if (!container.value || !magnifier.value || !imgEl.value || !isPressed.value) return

  const contRect = container.value.getBoundingClientRect()
  const imgRect = imgEl.value.getBoundingClientRect()

  const origW = props.image!.width
  const origH = props.image!.height
  const displayRatio = origW / origH

  let displayedW = imgRect.width
  let displayedH = displayedW / displayRatio

  if (displayedH > imgRect.height) {
    displayedH = imgRect.height
    displayedW = displayedH * displayRatio
  }

  const offsetX = (imgRect.width - displayedW) / 2
  const offsetY = (imgRect.height - displayedH) / 2

  let x = e.clientX - (imgRect.left + offsetX)
  let y = e.clientY - (imgRect.top + offsetY)

  const half = state.size / 2

  x = Math.max(half, Math.min(x, displayedW - half))
  y = Math.max(half, Math.min(y, displayedH - half))

  magnifier.value.style.left = `${imgRect.left - contRect.left + offsetX + x - half}px`
  magnifier.value.style.top = `${imgRect.top - contRect.top + offsetY + y - half}px`
  magnifier.value.style.display = 'block'
  magnifier.value.style.backgroundImage = `url(${props.image?.url})`
  magnifier.value.style.backgroundSize = `${displayedW * state.scale}px ${displayedH * state.scale}px`
  magnifier.value.style.backgroundPosition = `${-(x * state.scale - half)}px ${-(y * state.scale - half)}px`
}

const onMouseLeave = () => {
  isPressed.value = false
  if (magnifier.value) magnifier.value.style.display = 'none'
}

const togglePress = () => {
  isPressed.value = !isPressed.value
  if (!isPressed.value && magnifier.value) magnifier.value.style.display = 'none'
}
</script>

<template>
  <div>
    <div
      class="image-container"
      ref="container"
      @mousemove="onMouseMove"
      @mouseleave="onMouseLeave"
      @click="togglePress"
    >
      <img ref="imgEl" :src="props.image?.url" alt="" />
      <div class="magnifier" ref="magnifier"></div>
    </div>
    <p class="center">Click on image to toggle magnifier mode.</p>
  </div>
</template>

<style scoped>
.image-container {
  position: relative;
  overflow: hidden;
  width: 100%;
}

.image-container img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.magnifier {
  position: absolute;
  width: 200px;
  height: 200px;
  border-radius: 50%;
  pointer-events: none;
  display: none;
  background-repeat: no-repeat;
  z-index: 10;
}
</style>
