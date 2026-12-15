<script setup lang="ts">
defineProps<{ title?: string }>()
</script>

<template>
  <section class="sm-group">
    <h4 v-if="title" class="sm-group__title">{{ title }}</h4>
    <div class="sm-group__box">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.sm-group__title {
  margin: 0 0 8px 6px;
  font-size: 12px;
  font-weight: 650;
  color: var(--sg-text-tertiary);
  letter-spacing: 0.02em;
}

.sm-group__box {
  border-radius: 22px;
  background: var(--sg-surface-grad);
  border: 1px solid var(--sg-border-subtle);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-sm);
  overflow: hidden;
}
</style>
