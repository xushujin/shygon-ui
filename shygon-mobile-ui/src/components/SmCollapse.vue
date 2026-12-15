<script setup lang="ts">
import { ref } from 'vue'
import SmIcon from './SmIcon.vue'

export interface MobileCollapseItem {
  key: string
  title: string
  content: string
}

const props = defineProps<{ items: MobileCollapseItem[] }>()
const activeKey = ref<string | null>(props.items[0]?.key ?? null)

const toggle = (key: string) => {
  activeKey.value = activeKey.value === key ? null : key
}
</script>

<template>
  <div class="sm-col">
    <div
      v-for="item in items"
      :key="item.key"
      class="sm-col__item"
      :class="{ 'is-open': activeKey === item.key }"
    >
      <button type="button" class="sm-col__head" @click="toggle(item.key)">
        <strong>{{ item.title }}</strong>
        <SmIcon name="chevron-down" :size="16" class="sm-col__chev" />
      </button>
      <div class="sm-col__wrap">
        <div class="sm-col__body">
          <p>{{ item.content }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sm-col {
  border-radius: 22px;
  background: var(--sg-surface-grad);
  border: 1px solid var(--sg-border-subtle);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-sm);
  overflow: hidden;
}
.sm-col__item + .sm-col__item {
  border-top: 1px solid var(--sg-border-subtle);
}
.sm-col__head {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 13px 15px;
  border: none;
  background: transparent;
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 13.5px;
  font-weight: 650;
  cursor: pointer;
}
.sm-col__chev {
  color: var(--sg-text-tertiary);
  transition: transform 250ms var(--sg-ease-spring);
}
.sm-col__item.is-open .sm-col__chev {
  transform: rotate(180deg);
  color: var(--sg-primary-500);
}
.sm-col__wrap {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 260ms var(--sg-ease-out-expo);
}
.sm-col__item.is-open .sm-col__wrap { grid-template-rows: 1fr; }
.sm-col__body { overflow: hidden; }
.sm-col__body p {
  margin: 0;
  padding: 0 15px 14px;
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--sg-text-secondary);
}
</style>
