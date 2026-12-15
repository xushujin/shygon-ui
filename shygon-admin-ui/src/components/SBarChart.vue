<script setup lang="ts">
import { computed, ref } from 'vue'

export interface BarDatum {
  label: string
  value: number
  tone?: 'primary' | 'amber' | 'moss' | 'mist'
}

const props = withDefaults(
  defineProps<{
    data: BarDatum[]
    unit?: string
  }>(),
  { unit: '' },
)

const hoverIdx = ref<number | null>(null)
const maxVal = computed(() => Math.max(...props.data.map((d) => d.value), 1))

const colorFor = (tone?: BarDatum['tone']) => {
  if (tone === 'amber') return 'var(--sg-amber-500)'
  if (tone === 'moss') return 'var(--sg-moss-500)'
  if (tone === 'mist') return 'var(--sg-mist-500)'
  return 'var(--sg-primary-500)'
}
</script>

<template>
  <div class="s-bar">
    <div class="s-bar__stage">
      <div
        v-for="(d, i) in data"
        :key="d.label"
        class="s-bar__col"
        :class="{ 'is-dim': hoverIdx !== null && hoverIdx !== i }"
        @mouseenter="hoverIdx = i"
        @mouseleave="hoverIdx = null"
      >
        <span class="s-bar__val sg-num" :class="{ 'is-show': hoverIdx === i }">
          {{ d.value }}{{ unit }}
        </span>
        <div class="s-bar__track">
          <div
            class="s-bar__fill"
            :style="{
              height: `${Math.max(8, (d.value / maxVal) * 100)}%`,
              background: colorFor(d.tone),
            }"
          />
        </div>
        <span class="s-bar__lbl">{{ d.label }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.s-bar__stage {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(36px, 1fr));
  gap: 12px;
  align-items: end;
  height: 168px;
}

.s-bar__col {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  height: 100%;
  cursor: pointer;
  transition: opacity 180ms;
}
.s-bar__col.is-dim { opacity: 0.45; }

.s-bar__val {
  font-size: 11px;
  font-weight: 700;
  color: var(--sg-text-primary);
  opacity: 0.65;
  transform: translateY(2px);
  transition: opacity 160ms, transform 200ms var(--sg-ease-spring);
}
.s-bar__val.is-show {
  opacity: 1;
  transform: translateY(0);
}

.s-bar__track {
  flex: 1;
  width: 100%;
  max-width: 30px;
  border-radius: 10px;
  background: var(--sg-bg-inset);
  display: flex;
  align-items: flex-end;
  padding: 3px;
}

.s-bar__fill {
  width: 100%;
  border-radius: 7px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25);
  transition: height 480ms var(--sg-ease-out-expo), transform 180ms var(--sg-ease-spring);
}
.s-bar__col:hover .s-bar__fill {
  transform: scaleY(1.03);
  transform-origin: bottom;
}

.s-bar__lbl {
  font-size: 11.5px;
  color: var(--sg-text-tertiary);
}
</style>
