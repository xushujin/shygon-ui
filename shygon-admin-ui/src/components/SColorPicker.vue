<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import SIcon from './SIcon.vue'
import { useFloating } from '../utils/floating'

const model = defineModel<string>({ default: '#2F6E51' })

defineProps<{ label?: string }>()

const open = ref(false)
const rootRef = ref<HTMLElement | null>(null)
const triggerRef = ref<HTMLElement | null>(null)
const panelRef = ref<HTMLElement | null>(null)
const { floatingStyle } = useFloating(triggerRef, panelRef, open, { placement: 'bottom-start' })

const presets = [
  { name: '暖茶森绿', hex: '#2F6E51' },
  { name: '幽林深苔', hex: '#245840' },
  { name: '嫩苔青', hex: '#52874A' },
  { name: '暖杉琥珀', hex: '#C4833F' },
  { name: '温润陶土', hex: '#C26148' },
  { name: '远山青', hex: '#457780' },
  { name: '清润亚麻', hex: '#F3F4EE' },
  { name: '松烟暖墨', hex: '#1B2520' },
  { name: '赤陶暖橙', hex: '#C46445' },
  { name: '雾霭紫檀', hex: '#7C6478' },
]

const onDoc = (e: MouseEvent) => {
  const t = e.target as Node
  if (open.value && rootRef.value && !rootRef.value.contains(t) && !panelRef.value?.contains(t)) {
    open.value = false
  }
}
onMounted(() => document.addEventListener('click', onDoc))
onUnmounted(() => document.removeEventListener('click', onDoc))
</script>

<template>
  <div ref="rootRef" class="s-cp">
    <label v-if="label" class="s-cp__label">{{ label }}</label>
    <button ref="triggerRef" type="button" class="s-cp__trigger sg-focusable" @click="open = !open">
      <span class="s-cp__swatch" :style="{ background: model }" />
      <code class="s-cp__hex">{{ model.toUpperCase() }}</code>
      <SIcon name="chevron-down" :size="14" class="s-cp__chev" />
    </button>

    <Teleport to="body">
      <Transition name="sg-modal">
        <div v-if="open" ref="panelRef" class="s-cp__panel" :style="floatingStyle">
          <div class="s-cp__title">Shygon 推荐植物与矿物色</div>
          <div class="s-cp__grid">
            <button
              v-for="p in presets"
              :key="p.hex"
              type="button"
              class="s-cp__dot"
              :class="{ 'is-active': model.toLowerCase() === p.hex.toLowerCase() }"
              :style="{ background: p.hex }"
              :title="`${p.name} ${p.hex}`"
              @click="model = p.hex"
            />
          </div>
          <div class="s-cp__custom">
            <input v-model="model" type="color" class="s-cp__native" aria-label="自定义取色" />
            <input v-model="model" type="text" class="s-cp__input sg-num" maxlength="7" />
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.s-cp {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  gap: 6px;
}
.s-cp__label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--sg-text-secondary);
}
.s-cp__trigger {
  height: 38px;
  padding: 0 11px 0 7px;
  border-radius: var(--sg-radius-md);
  border: 1px solid var(--sg-border-default);
  background: var(--sg-bg-elevated);
  display: inline-flex;
  align-items: center;
  gap: 9px;
  cursor: pointer;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
}
.s-cp__swatch {
  width: 24px;
  height: 24px;
  border-radius: 7px;
  border: 1px solid rgba(58, 50, 36, 0.16);
}
.s-cp__hex {
  font-family: var(--sg-font-mono);
  font-size: 12.5px;
  font-weight: 600;
  color: var(--sg-text-primary);
}
.s-cp__chev { color: var(--sg-text-tertiary); }

.s-cp__panel {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: var(--sg-z-dropdown);
  width: 244px;
  padding: 13px;
  border-radius: var(--sg-radius-xl);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-lg);
}
.s-cp__title {
  font-size: 11.5px;
  font-weight: 650;
  color: var(--sg-text-tertiary);
  margin-bottom: 10px;
}
.s-cp__grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 8px;
  margin-bottom: 12px;
}
.s-cp__dot {
  width: 34px;
  height: 28px;
  border-radius: 8px;
  border: 1.5px solid rgba(58, 50, 36, 0.14);
  cursor: pointer;
  transition: transform 180ms var(--sg-ease-spring), box-shadow 180ms;
}
.s-cp__dot:hover { transform: scale(1.08); }
.s-cp__dot.is-active {
  box-shadow: 0 0 0 2px var(--sg-bg-elevated), 0 0 0 4px var(--sg-primary-500);
}
.s-cp__custom {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 10px;
  border-top: 1px solid var(--sg-border-subtle);
}
.s-cp__native {
  width: 34px;
  height: 30px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
}
.s-cp__input {
  flex: 1;
  height: 30px;
  padding: 0 9px;
  border-radius: 8px;
  border: 1px solid var(--sg-border-default);
  background: var(--sg-bg-subtle);
  color: var(--sg-text-primary);
  font-family: var(--sg-font-mono);
  font-size: 12px;
}
</style>
