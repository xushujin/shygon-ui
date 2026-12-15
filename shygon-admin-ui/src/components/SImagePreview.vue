<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import SIcon from './SIcon.vue'

export interface GalleryArtwork {
  id: string
  title: string
  subtitle: string
  bg: string
  accent: string
  code: string
}

const props = defineProps<{ items: GalleryArtwork[] }>()

const open = ref(false)
const activeIdx = ref(0)
const scale = ref(1)
const rotate = ref(0)

const openAt = (idx: number) => {
  activeIdx.value = idx
  scale.value = 1
  rotate.value = 0
  open.value = true
}

const prev = () => {
  activeIdx.value = (activeIdx.value - 1 + props.items.length) % props.items.length
  scale.value = 1
  rotate.value = 0
}

const next = () => {
  activeIdx.value = (activeIdx.value + 1) % props.items.length
  scale.value = 1
  rotate.value = 0
}

const zoomIn = () => (scale.value = Math.min(2, Number((scale.value + 0.25).toFixed(2))))
const zoomOut = () => (scale.value = Math.max(0.5, Number((scale.value - 0.25).toFixed(2))))
const spin = () => (rotate.value += 90)
const reset = () => {
  scale.value = 1
  rotate.value = 0
}

const onKey = (e: KeyboardEvent) => {
  if (!open.value) return
  if (e.key === 'Escape') open.value = false
  else if (e.key === 'ArrowLeft') prev()
  else if (e.key === 'ArrowRight') next()
  else if (e.key === '+' || e.key === '=') zoomIn()
  else if (e.key === '-') zoomOut()
}

onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div class="s-gal">
    <button
      v-for="(item, idx) in items"
      :key="item.id"
      type="button"
      class="s-gal__thumb"
      :style="{ background: item.bg }"
      @click="openAt(idx)"
    >
      <span class="s-gal__art" :style="{ color: item.accent }">
        <SIcon name="leaf-seal" :size="26" />
      </span>
      <div class="s-gal__meta">
        <strong>{{ item.title }}</strong>
        <small>{{ item.code }}</small>
      </div>
      <span class="s-gal__zoom"><SIcon name="eye" :size="14" /></span>
    </button>
  </div>

  <Teleport to="body">
    <Transition name="sg-fade">
      <div v-if="open" class="s-lb" @click.self="open = false">
        <button type="button" class="s-lb__close" aria-label="关闭预览" @click="open = false">
          <SIcon name="x" :size="18" />
        </button>

        <button type="button" class="s-lb__nav is-left" aria-label="上一张" @click="prev">
          <SIcon name="chevron-left" :size="22" />
        </button>

        <div class="s-lb__stage">
          <div
            class="s-lb__poster"
            :style="{
              background: items[activeIdx].bg,
              transform: `scale(${scale}) rotate(${rotate}deg)`,
            }"
          >
            <div class="s-lb__poster-top">
              <span>SHYGON GALLERY</span>
              <span class="sg-num">{{ items[activeIdx].code }}</span>
            </div>
            <div class="s-lb__poster-center" :style="{ color: items[activeIdx].accent }">
              <SIcon name="leaf-seal" :size="76" />
            </div>
            <div class="s-lb__poster-bot">
              <h3>{{ items[activeIdx].title }}</h3>
              <p>{{ items[activeIdx].subtitle }}</p>
            </div>
          </div>
        </div>

        <button type="button" class="s-lb__nav is-right" aria-label="下一张" @click="next">
          <SIcon name="chevron-right" :size="22" />
        </button>

        <!-- Bottom Floating Toolbar -->
        <div class="s-lb__bar">
          <button type="button" aria-label="缩小" @click="zoomOut">
            <SIcon name="zoom-out" :size="17" />
          </button>
          <span class="sg-num">{{ Math.round(scale * 100) }}%</span>
          <button type="button" aria-label="放大" @click="zoomIn">
            <SIcon name="zoom-in" :size="17" />
          </button>
          <button type="button" aria-label="旋转 90 度" @click="spin">
            <SIcon name="rotate" :size="17" />
          </button>
          <button type="button" aria-label="重置" @click="reset">
            <SIcon name="refresh" :size="16" />
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.s-gal {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.s-gal__thumb {
  position: relative;
  height: 112px;
  padding: 12px;
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #F7F3EA;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  text-align: left;
  cursor: pointer;
  overflow: hidden;
  transition: transform 200ms var(--sg-ease-spring), box-shadow 200ms;
}
.s-gal__thumb:hover {
  transform: translateY(-2px);
  box-shadow: var(--sg-shadow-md);
}
.s-gal__meta strong { display: block; font-size: 13px; }
.s-gal__meta small { font-family: var(--sg-font-mono); font-size: 10.5px; opacity: 0.78; }

.s-gal__zoom {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: rgba(20, 28, 22, 0.45);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 160ms;
}
.s-gal__thumb:hover .s-gal__zoom { opacity: 1; }

/* Lightbox */
.s-lb {
  position: fixed;
  inset: 0;
  z-index: var(--sg-z-toast);
  background: rgba(14, 18, 15, 0.86);
  backdrop-filter: blur(12px);
  display: flex;
  align-items: center;
  justify-content: center;
}

.s-lb__close {
  position: fixed;
  top: 22px;
  right: 24px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.1);
  color: #FCFBF7;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.s-lb__nav {
  position: fixed;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.1);
  color: #FCFBF7;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.s-lb__nav.is-left { left: 24px; }
.s-lb__nav.is-right { right: 24px; }

.s-lb__stage {
  display: flex;
  align-items: center;
  justify-content: center;
}

.s-lb__poster {
  width: 340px;
  height: 440px;
  padding: 26px;
  border-radius: 26px;
  color: #F7F3EA;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 30px 70px rgba(0, 0, 0, 0.55);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 280ms var(--sg-ease-out-expo);
}
.s-lb__poster-top {
  display: flex;
  justify-content: space-between;
  font-family: var(--sg-font-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  opacity: 0.78;
}
.s-lb__poster-center {
  display: flex;
  justify-content: center;
}
.s-lb__poster-bot h3 { margin: 0 0 6px; font-size: 22px; }
.s-lb__poster-bot p { margin: 0; font-size: 13px; opacity: 0.82; line-height: 1.55; }

.s-lb__bar {
  position: fixed;
  bottom: 28px;
  left: 50%;
  transform: translateX(-50%);
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 14px;
  border-radius: 999px;
  background: rgba(26, 36, 29, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: #F7F3EA;
  font-size: 12.5px;
}
.s-lb__bar button {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: inherit;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.s-lb__bar button:hover { background: rgba(255, 255, 255, 0.14); }
</style>
