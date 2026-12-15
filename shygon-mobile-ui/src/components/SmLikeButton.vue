<script setup lang="ts">
import { ref } from 'vue'
import SmIcon from './SmIcon.vue'

const liked = defineModel<boolean>({ default: false })
const props = withDefaults(defineProps<{ count?: number }>(), { count: 0 })

const burst = ref(false)
const sparks = [
  { tx: '-14px', ty: '-14px', color: 'var(--sg-clay-500)' },
  { tx: '15px', ty: '-12px', color: 'var(--sg-amber-500)' },
  { tx: '-17px', ty: '4px', color: 'var(--sg-primary-400)' },
  { tx: '17px', ty: '6px', color: 'var(--sg-clay-500)' },
  { tx: '0px', ty: '-19px', color: 'var(--sg-amber-500)' },
  { tx: '8px', ty: '15px', color: 'var(--sg-primary-400)' },
]

const toggle = () => {
  liked.value = !liked.value
  if (liked.value) {
    burst.value = false
    window.requestAnimationFrame(() => {
      burst.value = true
      window.setTimeout(() => (burst.value = false), 540)
    })
  }
}
</script>

<template>
  <button type="button" class="sm-like" :class="{ 'is-liked': liked }" @click.stop="toggle">
    <span class="sm-like__icon">
      <SmIcon name="heart" :size="17" :filled="liked" />
      <template v-if="burst">
        <span
          v-for="(s, idx) in sparks"
          :key="idx"
          class="sm-like__spark"
          :style="{ '--tx': s.tx, '--ty': s.ty, background: s.color }"
        />
      </template>
    </span>
    <span class="sm-like__count sg-num">{{ props.count + (liked ? 1 : 0) }}</span>
  </button>
</template>

<style scoped>
.sm-like {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 11px;
  border-radius: var(--sg-radius-pill);
  border: 1px solid var(--sg-border-default);
  background: var(--sg-elevated-grad);
  color: var(--sg-text-secondary);
  font-family: var(--sg-font-sans);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  -webkit-tap-highlight-color: transparent;
  transition: background-color 180ms, color 180ms, border-color 180ms, transform 160ms;
}

.sm-like:active {
  transform: scale(0.92);
}

.sm-like.is-liked {
  background: var(--sg-clay-grad);
  border-color: var(--sg-clay-border);
  color: var(--sg-clay-500);
  box-shadow: inset 0 1px 0 var(--sg-rim-tint), 0 3px 10px -3px rgba(194, 101, 74, 0.28);
}

.sm-like__icon {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 320ms var(--sg-ease-spring);
}

.sm-like.is-liked .sm-like__icon {
  transform: scale(1.14);
}

.sm-like__spark {
  position: absolute;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  pointer-events: none;
  animation: sg-pop-spark 500ms var(--sg-ease-out-expo) forwards;
}
</style>
