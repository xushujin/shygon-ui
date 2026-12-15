<script setup lang="ts">
export interface DescItem {
  label: string
  value: string
  span?: number
}

withDefaults(
  defineProps<{
    items: DescItem[]
    columns?: 1 | 2 | 3
  }>(),
  {
    columns: 2,
  },
)
</script>

<template>
  <dl class="s-desc" :style="{ '--cols': columns }">
    <div
      v-for="item in items"
      :key="item.label"
      class="s-desc__cell"
      :style="item.span ? { gridColumn: `span ${item.span}` } : undefined"
    >
      <dt>{{ item.label }}</dt>
      <dd>{{ item.value }}</dd>
    </div>
  </dl>
</template>

<style scoped>
.s-desc {
  margin: 0;
  display: grid;
  grid-template-columns: repeat(var(--cols, 2), minmax(0, 1fr));
  border-radius: var(--sg-radius-lg);
  border: 1px solid var(--sg-border-subtle);
  overflow: hidden;
  background: var(--sg-bg-elevated);
}

.s-desc__cell {
  display: grid;
  grid-template-columns: 108px minmax(0, 1fr);
  border-right: 1px solid var(--sg-border-subtle);
  border-bottom: 1px solid var(--sg-border-subtle);
}

.s-desc__cell dt {
  padding: 10px 12px;
  background: var(--sg-bg-subtle);
  font-size: 12px;
  font-weight: 600;
  color: var(--sg-text-tertiary);
}

.s-desc__cell dd {
  margin: 0;
  padding: 10px 13px;
  font-size: 13px;
  font-weight: 550;
  color: var(--sg-text-primary);
}

@media (max-width: 640px) {
  .s-desc {
    grid-template-columns: 1fr;
  }
}
</style>
