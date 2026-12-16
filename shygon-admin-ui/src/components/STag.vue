<script setup lang="ts">
import SIcon from './SIcon.vue'

withDefaults(
  defineProps<{
    tone?: 'primary' | 'moss' | 'amber' | 'clay' | 'mist' | 'neutral'
    size?: 'sm' | 'md'
    closable?: boolean
    checkable?: boolean
    checked?: boolean
    round?: boolean
  }>(),
  {
    tone: 'neutral',
    size: 'md',
    closable: false,
    checkable: false,
    checked: false,
    round: false,
  },
)

const emit = defineEmits<{
  close: []
  'update:checked': [val: boolean]
}>()
</script>

<template>
  <span
    class="s-tag"
    :class="[
      `s-tag--${tone}`,
      `s-tag--${size}`,
      {
        'is-round': round,
        'is-checkable': checkable,
        'is-checked': checkable && checked,
      },
    ]"
    @click="checkable && emit('update:checked', !checked)"
  >
    <slot />
    <button
      v-if="closable"
      type="button"
      class="s-tag__close"
      aria-label="移除"
      @click.stop="emit('close')"
    >
      <SIcon name="x" :size="11" />
    </button>
  </span>
</template>

<style scoped>
.s-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border-radius: 8px;
  border: 1px solid transparent;
  font-weight: 600;
  line-height: 1;
  user-select: none;
  transition:
    background-color 160ms,
    border-color 160ms,
    color 160ms,
    transform 160ms var(--sg-ease-spring);
}

.s-tag--sm { font-size: 11.5px; padding: 4px 8px; }
.s-tag--md { font-size: 12.5px; padding: 6px 10px; }
.s-tag.is-round { border-radius: var(--sg-radius-pill); }

.s-tag--primary { background: var(--sg-primary-soft); color: var(--sg-primary-600); border-color: var(--sg-primary-border); }
.s-tag--moss { background: var(--sg-moss-soft); color: var(--sg-moss-600); border-color: var(--sg-moss-border); }
.s-tag--amber { background: var(--sg-amber-soft); color: var(--sg-amber-600); border-color: var(--sg-amber-border); }
.s-tag--clay { background: var(--sg-clay-soft); color: var(--sg-clay-600); border-color: var(--sg-clay-border); }
.s-tag--mist { background: var(--sg-mist-soft); color: var(--sg-mist-600); border-color: var(--sg-mist-border); }
.s-tag--neutral { background: var(--sg-bg-subtle); color: var(--sg-text-secondary); border-color: var(--sg-border-subtle); }

.s-tag.is-checkable { cursor: pointer; }
.s-tag.is-checkable:active { transform: scale(0.95); }
.s-tag.is-checkable.is-checked {
  background: var(--sg-primary-500);
  color: var(--sg-text-on-primary);
  border-color: transparent;
  box-shadow: var(--sg-shadow-primary);
}

.s-tag__close {
  width: 15px;
  height: 15px;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: currentColor;
  opacity: 0.65;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  transition: opacity 140ms, background-color 140ms;
}
.s-tag__close:hover {
  opacity: 1;
  background: rgba(0, 0, 0, 0.08);
}
</style>
