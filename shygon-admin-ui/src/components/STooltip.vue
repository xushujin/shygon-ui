<script setup lang="ts">
withDefaults(
  defineProps<{
    content: string
    placement?: 'top' | 'bottom' | 'left' | 'right'
  }>(),
  {
    placement: 'top',
  },
)
</script>

<template>
  <span class="s-tip-wrap">
    <slot />
    <span class="s-tip" :class="`s-tip--${placement}`" role="tooltip">
      {{ content }}
    </span>
  </span>
</template>

<style scoped>
.s-tip-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.s-tip {
  position: absolute;
  z-index: var(--sg-z-dropdown);
  pointer-events: none;
  opacity: 0;
  padding: 6px 10px;
  border-radius: 9px;
  background: var(--sg-bg-inverse);
  color: var(--sg-text-on-dark);
  font-size: 12px;
  font-weight: 550;
  white-space: nowrap;
  border: 1px solid rgba(255, 252, 244, 0.14);
  box-shadow: 0 8px 20px -4px rgba(18, 32, 22, 0.42);
  transition: opacity 160ms, transform 200ms var(--sg-ease-spring);
}

.s-tip--top {
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%) translateY(4px) scale(0.95);
}
.s-tip-wrap:hover .s-tip--top {
  opacity: 1;
  transform: translateX(-50%) translateY(0) scale(1);
}

.s-tip--bottom {
  top: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%) translateY(-4px) scale(0.95);
}
.s-tip-wrap:hover .s-tip--bottom {
  opacity: 1;
  transform: translateX(-50%) translateY(0) scale(1);
}

.s-tip--left {
  right: calc(100% + 8px);
  top: 50%;
  transform: translateY(-50%) translateX(4px) scale(0.95);
}
.s-tip-wrap:hover .s-tip--left {
  opacity: 1;
  transform: translateY(-50%) translateX(0) scale(1);
}

.s-tip--right {
  left: calc(100% + 8px);
  top: 50%;
  transform: translateY(-50%) translateX(-4px) scale(0.95);
}
.s-tip-wrap:hover .s-tip--right {
  opacity: 1;
  transform: translateY(-50%) translateX(0) scale(1);
}
</style>
