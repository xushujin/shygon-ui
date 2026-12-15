<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
import SButton from './SButton.vue'
import SIcon from './SIcon.vue'

export interface TourStep {
  selector: string
  title: string
  description: string
}

const open = defineModel<boolean>({ default: false })
const props = defineProps<{ steps: TourStep[] }>()

const idx = ref(0)
const spot = ref({ top: 120, left: 120, width: 180, height: 48 })
const cardPos = ref({ top: 184, left: 120 })

const updateRect = () => {
  if (!open.value) return
  const step = props.steps[idx.value]
  if (!step) return
  const el = document.querySelector<HTMLElement>(step.selector)
  if (!el) return
  const r = el.getBoundingClientRect()
  const pad = 6
  spot.value = {
    top: r.top - pad,
    left: r.left - pad,
    width: r.width + pad * 2,
    height: r.height + pad * 2,
  }
  const cardW = 316
  const preferLeft = Math.min(Math.max(16, r.left), window.innerWidth - cardW - 16)
  const preferTop =
    r.bottom + 18 + 180 < window.innerHeight ? r.bottom + 18 : Math.max(16, r.top - 188)
  cardPos.value = { top: preferTop, left: preferLeft }
}

watch([open, idx], () => {
  if (open.value) {
    if (idx.value >= props.steps.length) idx.value = 0
    window.requestAnimationFrame(updateRect)
  }
})

const close = () => {
  open.value = false
  idx.value = 0
}

const next = () => {
  if (idx.value < props.steps.length - 1) idx.value++
  else close()
}

const prev = () => {
  if (idx.value > 0) idx.value--
}

onMounted(() => window.addEventListener('resize', updateRect))
onUnmounted(() => window.removeEventListener('resize', updateRect))
</script>

<template>
  <Teleport to="body">
    <Transition name="sg-fade">
      <div v-if="open && steps[idx]" class="s-tour">
        <div
          class="s-tour__spot"
          :style="{
            top: `${spot.top}px`,
            left: `${spot.left}px`,
            width: `${spot.width}px`,
            height: `${spot.height}px`,
          }"
        />

        <div
          class="s-tour__card"
          :style="{ top: `${cardPos.top}px`, left: `${cardPos.left}px` }"
          role="dialog"
          aria-modal="true"
        >
          <div class="s-tour__head">
            <span class="s-tour__step sg-num">漫游指引 · {{ idx + 1 }} / {{ steps.length }}</span>
            <button type="button" class="s-tour__x" aria-label="跳过引导" @click="close">
              <SIcon name="x" :size="14" />
            </button>
          </div>
          <h4>{{ steps[idx].title }}</h4>
          <p>{{ steps[idx].description }}</p>
          <footer class="s-tour__foot">
            <div class="s-tour__dots">
              <span
                v-for="(_, i) in steps"
                :key="i"
                :class="{ 'is-active': i === idx }"
              />
            </div>
            <div class="s-tour__btns">
              <SButton v-if="idx > 0" size="sm" variant="ghost" @click="prev">上一步</SButton>
              <SButton size="sm" variant="primary" @click="next">
                {{ idx === steps.length - 1 ? '完成体验' : '下一步' }}
              </SButton>
            </div>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.s-tour {
  position: fixed;
  inset: 0;
  z-index: var(--sg-z-toast);
}

.s-tour__spot {
  position: fixed;
  border-radius: 14px;
  border: 2px solid var(--sg-primary-400);
  box-shadow: 0 0 0 9999px rgba(18, 24, 19, 0.56);
  pointer-events: none;
  transition:
    top 320ms var(--sg-ease-out-expo),
    left 320ms var(--sg-ease-out-expo),
    width 320ms var(--sg-ease-out-expo),
    height 320ms var(--sg-ease-out-expo);
}

.s-tour__card {
  position: fixed;
  width: 316px;
  padding: 18px;
  border-radius: var(--sg-radius-xl);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-lg);
  transition:
    top 320ms var(--sg-ease-out-expo),
    left 320ms var(--sg-ease-out-expo);
}

.s-tour__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.s-tour__step {
  font-size: 11px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 999px;
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
}

.s-tour__x {
  border: none;
  background: transparent;
  color: var(--sg-text-tertiary);
  cursor: pointer;
}

.s-tour__card h4 {
  margin: 0 0 6px;
  font-size: 15.5px;
  font-weight: 700;
}

.s-tour__card p {
  margin: 0 0 16px;
  font-size: 13px;
  line-height: 1.6;
  color: var(--sg-text-secondary);
}

.s-tour__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.s-tour__dots {
  display: flex;
  gap: 5px;
}
.s-tour__dots span {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--sg-border-strong);
  transition: width 240ms var(--sg-ease-spring), background-color 200ms;
}
.s-tour__dots span.is-active {
  width: 18px;
  background: var(--sg-primary-500);
}

.s-tour__btns {
  display: flex;
  gap: 6px;
}
</style>
