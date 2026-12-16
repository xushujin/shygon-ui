<script setup lang="ts">
import { ref, computed } from 'vue'
import SmIcon from './SmIcon.vue'

export interface TreeSelectGroup {
  id: string
  label: string
  items: { id: string; label: string; desc?: string }[]
}

const activeItemId = defineModel<string>({ default: '' })

const props = defineProps<{
  groups: TreeSelectGroup[]
  height?: string
}>()

const activeGroupIdx = ref(0)
const currentGroup = computed(() => props.groups[activeGroupIdx.value] ?? props.groups[0])
</script>

<template>
  <div class="sm-ts" :style="{ height: height ?? '200px' }">
    <div class="sm-ts__left">
      <button
        v-for="(g, idx) in groups"
        :key="g.id"
        type="button"
        class="sm-ts__cat"
        :class="{ 'is-active': idx === activeGroupIdx }"
        @click="activeGroupIdx = idx"
      >
        <span>{{ g.label }}</span>
      </button>
    </div>

    <div class="sm-ts__right">
      <button
        v-for="item in currentGroup?.items ?? []"
        :key="item.id"
        type="button"
        class="sm-ts__opt"
        :class="{ 'is-picked': activeItemId === item.id }"
        @click="activeItemId = item.id"
      >
        <div>
          <strong>{{ item.label }}</strong>
          <small v-if="item.desc">{{ item.desc }}</small>
        </div>
        <SmIcon v-if="activeItemId === item.id" name="check" :size="15" class="sm-ts__ck" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.sm-ts {
  display: grid;
  grid-template-columns: 98px minmax(0, 1fr);
  border-radius: 14px;
  border: 1px solid var(--sg-border-subtle);
  background: var(--sg-surface-grad);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  overflow: hidden;
}

.sm-ts__left {
  background: var(--sg-bg-subtle);
  border-right: 1px solid var(--sg-border-subtle);
  overflow-y: auto;
}

.sm-ts__cat {
  position: relative;
  width: 100%;
  padding: 11px 10px;
  border: none;
  background: transparent;
  color: var(--sg-text-secondary);
  font-family: var(--sg-font-sans);
  font-size: 12.5px;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
}
.sm-ts__cat.is-active {
  background: var(--sg-bg-surface);
  color: var(--sg-primary-600);
  font-weight: 700;
}
.sm-ts__cat.is-active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 8px;
  bottom: 8px;
  width: 3px;
  border-radius: 0 3px 3px 0;
  background: var(--sg-primary-500);
}

.sm-ts__right {
  overflow-y: auto;
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.sm-ts__opt {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 9px 10px;
  border-radius: 10px;
  border: none;
  background: transparent;
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  text-align: left;
  cursor: pointer;
}
.sm-ts__opt.is-picked {
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
}
.sm-ts__opt strong { display: block; font-size: 13px; font-weight: 600; }
.sm-ts__opt small { font-size: 11px; color: var(--sg-text-tertiary); }
.sm-ts__ck { color: var(--sg-primary-500); flex-shrink: 0; }
</style>
