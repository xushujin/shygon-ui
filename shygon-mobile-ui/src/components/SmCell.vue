<script setup lang="ts">
import SmIcon, { type MobileIconName } from './SmIcon.vue'

withDefaults(
  defineProps<{
    title: string
    subtitle?: string
    value?: string
    icon?: MobileIconName
    iconTone?: 'primary' | 'amber' | 'clay' | 'mist' | 'moss'
    chevron?: boolean
    clickable?: boolean
  }>(),
  {
    iconTone: 'primary',
    chevron: false,
    clickable: false,
  },
)

const emit = defineEmits<{ click: [] }>()
</script>

<template>
  <div
    class="sm-cell"
    :class="{ 'is-clickable': clickable || chevron }"
    @click="(clickable || chevron) && emit('click')"
  >
    <span v-if="icon" class="sm-cell__icon" :class="`sm-cell__icon--${iconTone}`">
      <SmIcon :name="icon" :size="18" />
    </span>
    <div class="sm-cell__text">
      <span class="sm-cell__title">{{ title }}</span>
      <span v-if="subtitle" class="sm-cell__sub">{{ subtitle }}</span>
    </div>
    <div class="sm-cell__right">
      <slot name="right">
        <span v-if="value" class="sm-cell__val">{{ value }}</span>
      </slot>
      <SmIcon v-if="chevron" name="chevron-right" :size="16" class="sm-cell__chev" />
    </div>
  </div>
</template>

<style scoped>
.sm-cell {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 54px;
  padding: 12px 16px;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 150ms;
}

.sm-cell + .sm-cell::before {
  content: '';
  position: absolute;
  top: 0;
  left: 58px;
  right: 16px;
  height: 1px;
  background: var(--sg-border-subtle);
}

.sm-cell.is-clickable {
  cursor: pointer;
}
.sm-cell.is-clickable:active {
  background: var(--sg-primary-50);
}

.sm-cell__icon {
  width: 34px;
  height: 34px;
  border-radius: 11px;
  border: 1px solid transparent;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: inset 0 1px 0 var(--sg-rim-tint), var(--sg-shadow-xs);
}
.sm-cell__icon--primary { background: var(--sg-soft-grad); color: var(--sg-primary-600); border-color: rgba(60, 115, 81, 0.18); }
.sm-cell__icon--amber { background: var(--sg-amber-grad); color: var(--sg-amber-600); border-color: var(--sg-amber-border); }
.sm-cell__icon--clay { background: var(--sg-clay-grad); color: var(--sg-clay-600); border-color: var(--sg-clay-border); }
.sm-cell__icon--mist { background: var(--sg-mist-soft); color: var(--sg-mist-600); border-color: var(--sg-mist-border); }
.sm-cell__icon--moss { background: var(--sg-moss-soft); color: var(--sg-moss-600); border-color: var(--sg-moss-border); }

.sm-cell__text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.sm-cell__title {
  font-size: 14.5px;
  font-weight: 600;
  color: var(--sg-text-primary);
  line-height: 1.3;
}
.sm-cell__sub {
  margin-top: 2px;
  font-size: 12px;
  color: var(--sg-text-tertiary);
}

.sm-cell__right {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.sm-cell__val {
  font-size: 13px;
  color: var(--sg-text-tertiary);
}

.sm-cell__chev {
  color: var(--sg-text-disabled);
  transition: transform 180ms var(--sg-ease-spring);
}
.sm-cell.is-clickable:active .sm-cell__chev {
  transform: translateX(3px);
}
</style>
