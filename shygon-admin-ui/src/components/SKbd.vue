<script setup lang="ts">
withDefaults(
  defineProps<{
    keys: string[]
    size?: 'sm' | 'md'
  }>(),
  { size: 'md' },
)
</script>

<template>
  <span class="s-kbds">
    <kbd v-for="(k, i) in keys" :key="k + i" class="s-kbd" :class="`s-kbd--${size}`">
      {{ k }}
    </kbd>
  </span>
</template>

<style scoped>
.s-kbds {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.s-kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: var(--sg-font-mono);
  font-weight: 600;
  color: var(--sg-text-primary);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  border-bottom-width: 2.5px;
  border-radius: 7px;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), 0 1px 1px rgba(45, 39, 27, 0.08);
  line-height: 1;
}

.s-kbd--sm {
  min-width: 21px;
  height: 21px;
  padding: 0 5px;
  font-size: 11px;
}

.s-kbd--md {
  min-width: 26px;
  height: 25px;
  padding: 0 7px;
  font-size: 12px;
}
</style>
