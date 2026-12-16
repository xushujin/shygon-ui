<script setup lang="ts">
import { ref } from 'vue'

export interface IndexGroup {
  letter: string
  items: { name: string; sub?: string }[]
}

const props = defineProps<{ groups: IndexGroup[] }>()
const emit = defineEmits<{ select: [name: string] }>()

const activeLetter = ref(props.groups[0]?.letter ?? 'A')
const toastLetter = ref('')
const listRef = ref<HTMLElement | null>(null)
let hideTimer: number | null = null

const jumpTo = (letter: string) => {
  activeLetter.value = letter
  toastLetter.value = letter
  if (hideTimer) window.clearTimeout(hideTimer)
  hideTimer = window.setTimeout(() => (toastLetter.value = ''), 650)
  const target = listRef.value?.querySelector<HTMLElement>(`[data-letter="${letter}"]`)
  target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <div class="sm-idx">
    <div ref="listRef" class="sm-idx__scroll">
      <div
        v-for="g in groups"
        :key="g.letter"
        :data-letter="g.letter"
        class="sm-idx__group"
      >
        <div class="sm-idx__head">{{ g.letter }}</div>
        <button
          v-for="it in g.items"
          :key="it.name"
          type="button"
          class="sm-idx__row"
          @click="emit('select', it.name)"
        >
          <strong>{{ it.name }}</strong>
          <small v-if="it.sub">{{ it.sub }}</small>
        </button>
      </div>
    </div>

    <div class="sm-idx__rail">
      <button
        v-for="g in groups"
        :key="g.letter"
        type="button"
        class="sm-idx__char"
        :class="{ 'is-active': activeLetter === g.letter }"
        @click="jumpTo(g.letter)"
      >
        {{ g.letter }}
      </button>
    </div>

    <Transition name="sg-fade">
      <div v-if="toastLetter" class="sm-idx__bubble">{{ toastLetter }}</div>
    </Transition>
  </div>
</template>

<style scoped>
.sm-idx {
  position: relative;
  height: 210px;
  border-radius: 18px;
  border: 1px solid var(--sg-border-subtle);
  background: var(--sg-surface-grad);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  overflow: hidden;
}

.sm-idx__scroll {
  height: 100%;
  overflow-y: auto;
  padding-right: 26px;
}

.sm-idx__head {
  position: sticky;
  top: 0;
  padding: 5px 14px;
  background: var(--sg-bg-subtle);
  font-size: 11.5px;
  font-weight: 700;
  color: var(--sg-primary-600);
}

.sm-idx__row {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  border: none;
  border-bottom: 1px solid var(--sg-border-subtle);
  background: transparent;
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  cursor: pointer;
}
.sm-idx__row:last-child { border-bottom: none; }
.sm-idx__row:active { background: var(--sg-primary-50); }
.sm-idx__row strong { font-size: 13.5px; font-weight: 600; }
.sm-idx__row small { font-size: 11.5px; color: var(--sg-text-tertiary); }

.sm-idx__rail {
  position: absolute;
  top: 50%;
  right: 5px;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 4px 2px;
  border-radius: 999px;
  background: var(--sg-bg-glass);
}

.sm-idx__char {
  width: 18px;
  height: 18px;
  padding: 0;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: var(--sg-text-tertiary);
  font-size: 10px;
  font-weight: 700;
  cursor: pointer;
}
.sm-idx__char.is-active {
  background: var(--sg-primary-500);
  color: var(--sg-text-on-primary);
}

.sm-idx__bubble {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 46px;
  height: 46px;
  border-radius: 15px;
  background: var(--sg-bg-inverse);
  color: var(--sg-text-on-dark);
  font-size: 20px;
  font-weight: 750;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  box-shadow: var(--sg-shadow-md);
}
</style>
