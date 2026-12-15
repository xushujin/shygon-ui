<script setup lang="ts">
import { ref, computed } from 'vue'
import SmIcon from './SmIcon.vue'
import { resolveOverlayTarget } from '../utils/install'

const code = defineModel<string>({ default: '' })

const props = withDefaults(
  defineProps<{
    length?: number
    masked?: boolean
    teleport?: string | HTMLElement
  }>(),
  {
    length: 6,
    masked: false,
  },
)

const teleportTarget = computed(() => resolveOverlayTarget(props.teleport))

const emit = defineEmits<{ complete: [val: string] }>()
const keyboardOpen = ref(false)
const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del']

const tapKey = (k: string) => {
  if (!k) return
  if (k === 'del') {
    code.value = code.value.slice(0, -1)
    return
  }
  if (code.value.length >= props.length) return
  code.value += k
  if (code.value.length === props.length) {
    keyboardOpen.value = false
    emit('complete', code.value)
  }
}
</script>

<template>
  <div class="sm-otp">
    <div class="sm-otp__slots" @click="keyboardOpen = true">
      <div
        v-for="i in length"
        :key="i"
        class="sm-otp__cell sg-num"
        :class="{
          'is-active': keyboardOpen && code.length === i - 1,
          'is-filled': !!code[i - 1],
        }"
      >
        <template v-if="code[i - 1]">
          <span v-if="masked" class="sm-otp__dot" />
          <template v-else>{{ code[i - 1] }}</template>
        </template>
      </div>
    </div>
    <div class="sm-otp__hint">轻点上方 6 位方格呼出 Flat 2.0 数字安全键盘</div>

    <Teleport :to="teleportTarget">
      <Transition name="sg-fade">
        <div v-if="keyboardOpen" class="sm-kb-mask" @click.self="keyboardOpen = false">
          <Transition name="sg-sheet-up" appear>
            <div class="sm-kb">
              <div class="sm-kb__bar">
                <span class="sm-kb__secure">
                  <SmIcon name="shield" :size="14" />
                  Shygon 安全数字键盘
                </span>
                <button type="button" class="sm-kb__done" @click="keyboardOpen = false">完成</button>
              </div>
              <div class="sm-kb__grid">
                <button
                  v-for="(k, idx) in keys"
                  :key="idx"
                  type="button"
                  class="sm-kb__key sg-num"
                  :class="{ 'is-empty': !k, 'is-del': k === 'del' }"
                  :disabled="!k"
                  @click="tapKey(k)"
                >
                  <SmIcon v-if="k === 'del'" name="chevron-left" :size="20" />
                  <template v-else>{{ k }}</template>
                </button>
              </div>
            </div>
          </Transition>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.sm-otp__slots {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 8px;
  cursor: pointer;
}
.sm-otp__cell {
  height: 46px;
  border-radius: 13px;
  background: var(--sg-bg-inset);
  border: 1.5px solid transparent;
  box-shadow: var(--sg-shadow-inset);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 19px;
  font-weight: 750;
  color: var(--sg-text-primary);
  transition: border-color 160ms, background-color 160ms, transform 180ms var(--sg-ease-spring);
}
.sm-otp__cell.is-filled {
  background: var(--sg-bg-elevated);
  border-color: var(--sg-border-default);
}
.sm-otp__cell.is-active {
  background: var(--sg-bg-elevated);
  border-color: var(--sg-primary-500);
  box-shadow: 0 0 0 3px var(--sg-primary-ring);
  transform: scale(1.04);
}
.sm-otp__dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--sg-text-primary);
}
.sm-otp__hint {
  margin-top: 8px;
  font-size: 11.5px;
  color: var(--sg-text-tertiary);
}

.sm-kb-mask {
  position: absolute;
  inset: 0;
  pointer-events: auto;
  z-index: 82;
  background: rgba(20, 24, 18, 0.25);
  display: flex;
  align-items: flex-end;
}

.sm-kb {
  width: 100%;
  padding: 10px 12px max(18px, env(safe-area-inset-bottom));
  border-radius: 24px 24px 0 0;
  background: var(--sg-bg-subtle);
  border-top: 1px solid var(--sg-border-default);
  box-shadow: 0 -12px 32px rgba(20, 24, 18, 0.22);
}

.sm-kb__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 2px 4px 10px;
}
.sm-kb__secure {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  font-weight: 600;
  color: var(--sg-primary-600);
}
.sm-kb__done {
  border: none;
  background: transparent;
  color: var(--sg-primary-600);
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
}

.sm-kb__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.sm-kb__key {
  height: 46px;
  border-radius: 13px;
  border: 1px solid var(--sg-border-subtle);
  background: var(--sg-bg-elevated);
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 20px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  transition: transform 110ms var(--sg-ease-spring), background-color 110ms;
}
.sm-kb__key:active:not(:disabled) {
  transform: scale(0.93);
  background: var(--sg-primary-soft);
}
.sm-kb__key.is-empty {
  background: transparent;
  border-color: transparent;
  box-shadow: none;
  cursor: default;
}
.sm-kb__key.is-del {
  background: var(--sg-bg-inset);
  color: var(--sg-text-secondary);
}
</style>
