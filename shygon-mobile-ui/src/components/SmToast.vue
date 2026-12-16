<script setup lang="ts">
import { useMobileToast } from '../composables/useMobileToast'
import SmIcon from './SmIcon.vue'

const { state } = useMobileToast()
</script>

<template>
  <Transition name="sg-toast">
    <div v-if="state.visible" class="sm-toast-wrap" role="status" aria-live="polite">
      <div class="sm-toast" :class="`sm-toast--${state.tone}`">
        <SmIcon name="sparkles" :size="15" />
        <span>{{ state.message }}</span>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.sm-toast-wrap {
  position: absolute;
  top: 56px;
  left: 16px;
  right: 16px;
  z-index: 95;
  display: flex;
  justify-content: center;
  pointer-events: none;
}

.sm-toast {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: var(--sg-radius-pill);
  font-size: 13px;
  font-weight: 600;
  color: #F7F3EA;
  box-shadow: 0 12px 26px -6px rgba(18, 35, 24, 0.45);
  border: 1px solid rgba(255, 252, 244, 0.16);
}

.sm-toast--forest { background: var(--sg-bg-inverse); }
.sm-toast--amber { background: #8E5B24; }
.sm-toast--clay { background: #96442D; }
</style>
