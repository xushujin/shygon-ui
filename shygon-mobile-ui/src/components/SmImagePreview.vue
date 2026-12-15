<script setup lang="ts">
import { ref, computed } from 'vue'
import SmIcon from './SmIcon.vue'
import { resolveOverlayTarget } from '../utils/install'

export interface MobilePoster {
  id: string
  title: string
  bg: string
  accent: string
  code: string
}

const props = defineProps<{ items: MobilePoster[]; teleport?: string | HTMLElement }>()
const teleportTarget = computed(() => resolveOverlayTarget(props.teleport))

const open = ref(false)
const idx = ref(0)
const zoomed = ref(false)

const openAt = (i: number) => {
  idx.value = i
  zoomed.value = false
  open.value = true
}

const next = () => {
  idx.value = (idx.value + 1) % props.items.length
  zoomed.value = false
}
const prev = () => {
  idx.value = (idx.value - 1 + props.items.length) % props.items.length
  zoomed.value = false
}
</script>

<template>
  <div class="sm-ip-grid">
    <button
      v-for="(item, i) in items"
      :key="item.id"
      type="button"
      class="sm-ip-thumb"
      :style="{ background: item.bg }"
      @click="openAt(i)"
    >
      <span :style="{ color: item.accent }"><SmIcon name="leaf-seal" :size="20" /></span>
      <strong>{{ item.title }}</strong>
    </button>
  </div>

  <Teleport :to="teleportTarget">
    <Transition name="sg-fade">
      <div v-if="open" class="sm-ip-mask" @click.self="open = false">
        <header class="sm-ip-top">
          <span class="sg-num">{{ idx + 1 }} / {{ items.length }}</span>
          <button type="button" class="sm-ip-close" aria-label="关闭" @click="open = false">
            <SmIcon name="x" :size="18" />
          </button>
        </header>

        <div class="sm-ip-stage" @click="zoomed = !zoomed">
          <div
            class="sm-ip-card"
            :style="{
              background: items[idx].bg,
              transform: `scale(${zoomed ? 1.24 : 1})`,
            }"
          >
            <span class="sm-ip-code sg-num">{{ items[idx].code }}</span>
            <span :style="{ color: items[idx].accent }"><SmIcon name="leaf-seal" :size="62" /></span>
            <strong>{{ items[idx].title }}</strong>
            <small>{{ zoomed ? '再次轻点还原' : '轻点画作放大' }}</small>
          </div>
        </div>

        <footer class="sm-ip-foot">
          <button type="button" @click="prev">上一张</button>
          <button type="button" @click="zoomed = !zoomed">{{ zoomed ? '还原 1x' : '放大 1.24x' }}</button>
          <button type="button" @click="next">下一张</button>
        </footer>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.sm-ip-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}
.sm-ip-thumb {
  height: 78px;
  padding: 10px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #F7F3EA;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  text-align: left;
  cursor: pointer;
}
.sm-ip-thumb strong { font-size: 11.5px; }

.sm-ip-mask {
  position: absolute;
  inset: 0;
  pointer-events: auto;
  z-index: 90;
  background: rgba(14, 18, 15, 0.92);
  backdrop-filter: blur(10px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 52px 18px 28px;
  color: #F7F3EA;
}

.sm-ip-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  font-weight: 650;
}
.sm-ip-close {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.1);
  color: inherit;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.sm-ip-stage {
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: zoom-in;
}

.sm-ip-card {
  width: 248px;
  height: 310px;
  padding: 22px;
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  text-align: center;
  transition: transform 280ms var(--sg-ease-spring);
}
.sm-ip-code { font-family: var(--sg-font-mono); font-size: 11px; opacity: 0.78; }
.sm-ip-card strong { font-size: 17px; }
.sm-ip-card small { font-size: 11px; opacity: 0.72; }

.sm-ip-foot {
  display: flex;
  justify-content: center;
  gap: 10px;
}
.sm-ip-foot button {
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.1);
  color: #F7F3EA;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}
</style>
