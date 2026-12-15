<script setup lang="ts">
import { ref } from 'vue'
import SIcon from './SIcon.vue'

export interface CollapseItem {
  key: string
  title: string
  subtitle?: string
  content: string
}

const props = withDefaults(
  defineProps<{
    items: CollapseItem[]
    accordion?: boolean
    defaultOpen?: string[]
  }>(),
  {
    accordion: true,
    defaultOpen: () => [],
  },
)

const openKeys = ref<string[]>(
  props.defaultOpen.length ? [...props.defaultOpen] : props.items[0] ? [props.items[0].key] : [],
)

const isOpen = (key: string) => openKeys.value.includes(key)

const toggle = (key: string) => {
  if (isOpen(key)) {
    openKeys.value = openKeys.value.filter((k) => k !== key)
  } else {
    openKeys.value = props.accordion ? [key] : [...openKeys.value, key]
  }
}
</script>

<template>
  <div class="s-col">
    <div
      v-for="item in items"
      :key="item.key"
      class="s-col__item"
      :class="{ 'is-open': isOpen(item.key) }"
    >
      <button type="button" class="s-col__head" @click="toggle(item.key)">
        <div class="s-col__titles">
          <strong>{{ item.title }}</strong>
          <small v-if="item.subtitle">{{ item.subtitle }}</small>
        </div>
        <SIcon name="chevron-down" :size="16" class="s-col__chev" />
      </button>
      <div class="s-col__wrap">
        <div class="s-col__body">
          <p>{{ item.content }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.s-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.s-col__item {
  border-radius: var(--sg-radius-lg);
  background: var(--sg-bg-subtle);
  border: 1px solid var(--sg-border-subtle);
  transition: background-color 200ms, border-color 200ms, box-shadow 200ms;
}

.s-col__item.is-open {
  background: var(--sg-bg-elevated);
  border-color: var(--sg-border-default);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
}

.s-col__head {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 16px;
  border: none;
  background: transparent;
  text-align: left;
  cursor: pointer;
  font-family: var(--sg-font-sans);
  color: var(--sg-text-primary);
}

.s-col__titles {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.s-col__titles strong { font-size: 13.5px; font-weight: 650; }
.s-col__titles small { font-size: 12px; color: var(--sg-text-tertiary); }

.s-col__chev {
  color: var(--sg-text-tertiary);
  transition: transform 260ms var(--sg-ease-spring), color 180ms;
}
.s-col__item.is-open .s-col__chev {
  transform: rotate(180deg);
  color: var(--sg-primary-500);
}

.s-col__wrap {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 280ms var(--sg-ease-out-expo);
}
.s-col__item.is-open .s-col__wrap {
  grid-template-rows: 1fr;
}

.s-col__body {
  overflow: hidden;
}
.s-col__body p {
  margin: 0;
  padding: 0 16px 15px;
  font-size: 13px;
  line-height: 1.65;
  color: var(--sg-text-secondary);
}
</style>
