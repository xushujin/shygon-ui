<script setup lang="ts">
import SIcon from './SIcon.vue'

export interface CrumbItem {
  label: string
  key?: string
}

defineProps<{ items: CrumbItem[] }>()
const emit = defineEmits<{ select: [item: CrumbItem] }>()
</script>

<template>
  <nav class="s-bc" aria-label="面包屑">
    <template v-for="(item, idx) in items" :key="item.label + idx">
      <button
        v-if="idx < items.length - 1"
        type="button"
        class="s-bc__link"
        @click="emit('select', item)"
      >
        {{ item.label }}
      </button>
      <span v-else class="s-bc__curr">{{ item.label }}</span>
      <SIcon v-if="idx < items.length - 1" name="chevron-right" :size="13" class="s-bc__sep" />
    </template>
  </nav>
</template>

<style scoped>
.s-bc {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
}
.s-bc__link {
  border: none;
  background: transparent;
  padding: 2px 5px;
  border-radius: 6px;
  color: var(--sg-text-tertiary);
  font-family: var(--sg-font-sans);
  font-size: 13px;
  cursor: pointer;
  transition: color 140ms, background-color 140ms;
}
.s-bc__link:hover {
  color: var(--sg-primary-600);
  background: var(--sg-primary-50);
}
.s-bc__curr {
  font-weight: 650;
  color: var(--sg-text-primary);
}
.s-bc__sep {
  color: var(--sg-text-disabled);
}
</style>
