<script setup lang="ts">
withDefaults(
  defineProps<{
    tone?: 'primary' | 'amber' | 'clay' | 'moss' | 'mist' | 'neutral'
  }>(),
  { tone: 'primary' },
)
</script>

<template>
  <span class="sm-tag" :class="`sm-tag--${tone}`">
    <slot />
  </span>
</template>

<style scoped>
.sm-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 5px 10px;
  border-radius: var(--sg-radius-pill);
  border: 1px solid transparent;
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1;
  box-shadow: inset 0 1px 0 var(--sg-rim-tint);
}
.sm-tag--primary { background: var(--sg-soft-grad); color: var(--sg-primary-600); border-color: var(--sg-primary-border); }
.sm-tag--amber { background: var(--sg-amber-grad); color: var(--sg-amber-600); border-color: var(--sg-amber-border); }
.sm-tag--clay { background: var(--sg-clay-grad); color: var(--sg-clay-600); border-color: var(--sg-clay-border); }
.sm-tag--moss { background: var(--sg-moss-soft); color: var(--sg-moss-600); border-color: var(--sg-moss-border); }
.sm-tag--mist { background: var(--sg-mist-soft); color: var(--sg-mist-600); border-color: var(--sg-mist-border); }
.sm-tag--neutral { background: var(--sg-elevated-grad); color: var(--sg-text-secondary); border-color: var(--sg-border-subtle); }
</style>
