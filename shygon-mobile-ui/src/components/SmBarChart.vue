<script setup lang="ts">
import { computed, ref } from 'vue'

export interface MobileBarDatum {
  label: string
  value: number
}

const props = withDefaults(
  defineProps<{
    data: MobileBarDatum[]
    unit?: string
  }>(),
  { unit: '' },
)

const activeIdx = ref(Math.max(0, props.data.length - 2))
const maxVal = computed(() => Math.max(...props.data.map((d) => d.value), 1))
</script>

<template>
  <div class="sm-bar">
    <div class="sm-bar__grid">
      <button
        v-for="(d, i) in data"
        :key="d.label"
        type="button"
        class="sm-bar__col"
        :class="{ 'is-active': activeIdx === i }"
        @click="activeIdx = i"
      >
        <span class="sm-bar__val sg-num">{{ d.value }}{{ unit }}</span>
        <div class="sm-bar__well">
          <span
            class="sm-bar__fill"
            :style="{ height: `${Math.max(12, (d.value / maxVal) * 100)}%` }"
          />
        </div>
        <span class="sm-bar__lbl">{{ d.label }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.sm-bar__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(32px, 1fr));
  gap: 8px;
  height: 148px;
  align-items: end;
}

.sm-bar__col {
  height: 100%;
  padding: 0;
  border: none;
  background: transparent;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.sm-bar__val {
  font-size: 10.5px;
  font-weight: 700;
  color: var(--sg-text-tertiary);
  transition: color 180ms, transform 220ms var(--sg-ease-spring);
}
.sm-bar__col.is-active .sm-bar__val {
  color: var(--sg-primary-600);
  transform: translateY(-2px) scale(1.08);
}

.sm-bar__well {
  flex: 1;
  width: 100%;
  max-width: 24px;
  padding: 3px;
  border-radius: 10px;
  background: var(--sg-bg-inset);
  box-shadow: var(--sg-shadow-inset);
  display: flex;
  align-items: flex-end;
}

.sm-bar__fill {
  width: 100%;
  border-radius: 7px;
  background: linear-gradient(180deg, var(--sg-primary-300) 0%, var(--sg-primary-400) 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.32);
  transition:
    height 480ms var(--sg-ease-out-expo),
    background 200ms,
    box-shadow 200ms;
}

.sm-bar__col.is-active .sm-bar__fill {
  background: var(--sg-primary-gradient);
  box-shadow:
    inset 0 1px 0 var(--sg-rim-primary),
    var(--sg-shadow-primary);
}

.sm-bar__lbl {
  font-size: 11px;
  font-weight: 600;
  color: var(--sg-text-tertiary);
}
.sm-bar__col.is-active .sm-bar__lbl {
  color: var(--sg-text-primary);
}
</style>
