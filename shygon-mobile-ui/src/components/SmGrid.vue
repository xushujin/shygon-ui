<script setup lang="ts">
import SmIcon, { type MobileIconName } from './SmIcon.vue'
import SmBadge from './SmBadge.vue'

export interface GridTile {
  key: string
  label: string
  icon: MobileIconName
  tone?: 'primary' | 'amber' | 'mist' | 'moss' | 'clay'
  badge?: string | number
  dot?: boolean
}

withDefaults(
  defineProps<{
    items: GridTile[]
    columns?: 3 | 4
  }>(),
  { columns: 4 },
)

const emit = defineEmits<{ select: [key: string] }>()
</script>

<template>
  <div class="sm-grid" :style="{ '--cols': columns }">
    <button
      v-for="item in items"
      :key="item.key"
      type="button"
      class="sm-grid__item"
      @click="emit('select', item.key)"
    >
      <SmBadge :content="item.badge" :dot="item.dot">
        <span class="sm-grid__icon" :class="`is-${item.tone ?? 'primary'}`">
          <SmIcon :name="item.icon" :size="20" />
        </span>
      </SmBadge>
      <span class="sm-grid__lbl">{{ item.label }}</span>
    </button>
  </div>
</template>

<style scoped>
.sm-grid {
  display: grid;
  grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr));
  gap: 10px;
}
.sm-grid__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 7px;
  padding: 12px 6px;
  border-radius: 18px;
  border: 1px solid var(--sg-border-subtle);
  background: var(--sg-surface-grad);
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  cursor: pointer;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-sm);
  transition: transform 160ms var(--sg-ease-spring);
}
.sm-grid__item:active { transform: scale(0.93); }
.sm-grid__icon {
  width: 38px;
  height: 38px;
  border-radius: 13px;
  border: 1px solid transparent;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 1px 0 var(--sg-rim-tint), var(--sg-shadow-xs);
}
.sm-grid__icon.is-primary { background: var(--sg-soft-grad); color: var(--sg-primary-600); border-color: var(--sg-primary-border); }
.sm-grid__icon.is-amber { background: var(--sg-amber-grad); color: var(--sg-amber-600); border-color: var(--sg-amber-border); }
.sm-grid__icon.is-mist { background: var(--sg-mist-soft); color: var(--sg-mist-600); border-color: var(--sg-mist-border); }
.sm-grid__icon.is-moss { background: var(--sg-moss-soft); color: var(--sg-moss-600); border-color: var(--sg-moss-border); }
.sm-grid__icon.is-clay { background: var(--sg-clay-grad); color: var(--sg-clay-600); border-color: var(--sg-clay-border); }
.sm-grid__lbl {
  font-size: 11.5px;
  font-weight: 600;
}
</style>
