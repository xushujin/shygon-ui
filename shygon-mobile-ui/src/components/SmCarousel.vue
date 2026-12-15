<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import SmIcon from './SmIcon.vue'

export interface CarouselSlide {
  id: string
  tag: string
  title: string
  subtitle: string
  bg: string
  accent: string
}

const props = withDefaults(
  defineProps<{
    slides: CarouselSlide[]
    autoplay?: boolean
    interval?: number
  }>(),
  {
    autoplay: true,
    interval: 4200,
  },
)

const active = ref(0)
const dragX = ref(0)
let startX = 0
let dragging = false
let timer: number | null = null

const stopTimer = () => {
  if (timer) {
    window.clearInterval(timer)
    timer = null
  }
}

const startTimer = () => {
  stopTimer()
  if (!props.autoplay || props.slides.length <= 1) return
  timer = window.setInterval(() => {
    active.value = (active.value + 1) % props.slides.length
  }, props.interval)
}

const onPointerDown = (e: PointerEvent) => {
  dragging = true
  startX = e.clientX
  dragX.value = 0
  stopTimer()
  ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
}

const onPointerMove = (e: PointerEvent) => {
  if (!dragging) return
  dragX.value = e.clientX - startX
}

const onPointerUp = () => {
  if (!dragging) return
  dragging = false
  if (dragX.value < -46) {
    active.value = (active.value + 1) % props.slides.length
  } else if (dragX.value > 46) {
    active.value = (active.value - 1 + props.slides.length) % props.slides.length
  }
  dragX.value = 0
  startTimer()
}

onMounted(startTimer)
onUnmounted(stopTimer)
</script>

<template>
  <div class="sm-car">
    <div
      class="sm-car__viewport"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
    >
      <div
        class="sm-car__track"
        :style="{
          transform: `translateX(calc(${-active * 100}% + ${dragX}px))`,
          transition: dragging ? 'none' : 'transform 420ms var(--sg-ease-out-expo)',
        }"
      >
        <div
          v-for="s in slides"
          :key="s.id"
          class="sm-car__slide"
          :style="{ background: s.bg }"
        >
          <div class="sm-car__top">
            <span class="sm-car__tag">{{ s.tag }}</span>
            <span :style="{ color: s.accent }"><SmIcon name="leaf-seal" :size="20" /></span>
          </div>
          <div>
            <h3>{{ s.title }}</h3>
            <p>{{ s.subtitle }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Morphing Pill Indicators -->
    <div class="sm-car__dots">
      <button
        v-for="(s, idx) in slides"
        :key="s.id"
        type="button"
        class="sm-car__dot"
        :class="{ 'is-active': idx === active }"
        :aria-label="`切换到第 ${idx + 1} 帧`"
        @click="(active = idx), startTimer()"
      />
    </div>
  </div>
</template>

<style scoped>
.sm-car {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sm-car__viewport {
  border-radius: 22px;
  overflow: hidden;
  touch-action: pan-y;
  user-select: none;
  cursor: grab;
  box-shadow: 0 12px 26px -10px rgba(24, 42, 30, 0.34);
}

.sm-car__track {
  display: flex;
}

.sm-car__slide {
  flex: 0 0 100%;
  height: 146px;
  padding: 18px;
  color: #F7F3EA;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.sm-car__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.sm-car__tag {
  font-size: 11px;
  font-weight: 650;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(255, 252, 244, 0.16);
  border: 1px solid rgba(255, 252, 244, 0.2);
}

.sm-car__slide h3 {
  margin: 0 0 4px;
  font-size: 16.5px;
  font-weight: 750;
}

.sm-car__slide p {
  margin: 0;
  font-size: 12px;
  opacity: 0.84;
}

.sm-car__dots {
  display: flex;
  justify-content: center;
  gap: 6px;
}

.sm-car__dot {
  height: 6px;
  width: 6px;
  padding: 0;
  border: none;
  border-radius: 999px;
  background: var(--sg-border-strong);
  cursor: pointer;
  transition: width 300ms var(--sg-ease-spring), background-color 220ms;
}
.sm-car__dot.is-active {
  width: 22px;
  background: var(--sg-primary-500);
}
</style>
