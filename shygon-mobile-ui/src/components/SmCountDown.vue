<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = withDefaults(
  defineProps<{
    seconds?: number
    autoStart?: boolean
  }>(),
  {
    seconds: 5420,
    autoStart: true,
  },
)

const remain = ref(props.seconds)
const running = ref(props.autoStart)
let timer: number | null = null

const stop = () => {
  if (timer) {
    window.clearInterval(timer)
    timer = null
  }
}

const start = () => {
  stop()
  running.value = true
  timer = window.setInterval(() => {
    if (remain.value > 0) remain.value--
    else stop()
  }, 1000)
}

const toggle = () => {
  if (running.value) {
    running.value = false
    stop()
  } else {
    start()
  }
}

const reset = () => {
  remain.value = props.seconds
  if (running.value) start()
}

const h = computed(() => String(Math.floor(remain.value / 3600)).padStart(2, '0'))
const m = computed(() => String(Math.floor((remain.value % 3600) / 60)).padStart(2, '0'))
const s = computed(() => String(remain.value % 60).padStart(2, '0'))

onMounted(() => {
  if (props.autoStart) start()
})
onUnmounted(stop)
</script>

<template>
  <div class="sm-cd">
    <div class="sm-cd__tiles sg-num">
      <span class="sm-cd__box">{{ h }}</span>
      <i class="sm-cd__sep">:</i>
      <span class="sm-cd__box">{{ m }}</span>
      <i class="sm-cd__sep">:</i>
      <span class="sm-cd__box is-sec">{{ s }}</span>
    </div>
    <div class="sm-cd__ops">
      <button type="button" class="sm-cd__btn" @click="toggle">
        {{ running ? '暂停' : '继续' }}
      </button>
      <button type="button" class="sm-cd__btn is-ghost" @click="reset">重置</button>
    </div>
  </div>
</template>

<style scoped>
.sm-cd {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.sm-cd__tiles {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.sm-cd__box {
  min-width: 36px;
  height: 36px;
  padding: 0 7px;
  border-radius: 11px;
  background: var(--sg-forest-grad);
  color: #F7F3EA;
  font-size: 15px;
  font-weight: 750;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(255, 252, 244, 0.14);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.22),
    inset 0 -1px 0 rgba(0, 0, 0, 0.22),
    var(--sg-shadow-xs);
}
.sm-cd__box.is-sec {
  background: linear-gradient(180deg, #D5944E 0%, #B87735 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.28),
    0 3px 10px -3px rgba(198, 134, 66, 0.42);
}
.sm-cd__sep {
  font-style: normal;
  font-weight: 700;
  color: var(--sg-text-tertiary);
}
.sm-cd__ops {
  display: inline-flex;
  gap: 6px;
}
.sm-cd__btn {
  padding: 6px 12px;
  border-radius: 10px;
  border: 1px solid var(--sg-border-default);
  background: var(--sg-elevated-grad);
  color: var(--sg-primary-600);
  font-family: var(--sg-font-sans);
  font-size: 12px;
  font-weight: 650;
  cursor: pointer;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  transition: transform 150ms var(--sg-ease-spring);
}
.sm-cd__btn:active { transform: scale(0.94); }
.sm-cd__btn.is-ghost {
  background: transparent;
  border-color: transparent;
  box-shadow: none;
  color: var(--sg-text-tertiary);
}
</style>
