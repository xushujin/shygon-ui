<script setup lang="ts">
withDefaults(
  defineProps<{
    name: string
    tone?: 'tea' | 'amber' | 'clay' | 'mist' | 'moss'
    size?: 'sm' | 'md' | 'lg'
    online?: boolean
  }>(),
  {
    tone: 'tea',
    size: 'md',
    online: false,
  },
)
</script>

<template>
  <span class="s-avatar" :class="[`s-avatar--${tone}`, `s-avatar--${size}`]" :title="name">
    <span class="s-avatar__initials">{{ name.slice(0, 1) }}</span>
    <span v-if="online" class="s-avatar__status" />
  </span>
</template>

<style scoped>
.s-avatar {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 38%;
  font-weight: 700;
  flex-shrink: 0;
  user-select: none;
  border: 1px solid var(--sg-border-subtle);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.45);
}

.s-avatar--sm { width: 28px; height: 28px; font-size: 11.5px; }
.s-avatar--md { width: 36px; height: 36px; font-size: 13.5px; }
.s-avatar--lg { width: 46px; height: 46px; font-size: 17px; }

.s-avatar--tea { background: var(--sg-primary-100); color: var(--sg-primary-700); border-color: var(--sg-primary-border); }
.s-avatar--amber { background: var(--sg-amber-soft); color: var(--sg-amber-600); border-color: var(--sg-amber-border); }
.s-avatar--clay { background: var(--sg-clay-soft); color: var(--sg-clay-600); border-color: var(--sg-clay-border); }
.s-avatar--mist { background: var(--sg-mist-soft); color: var(--sg-mist-600); border-color: var(--sg-mist-border); }
.s-avatar--moss { background: var(--sg-moss-soft); color: var(--sg-moss-600); border-color: var(--sg-moss-border); }

[data-theme="dark"] .s-avatar--tea { background: var(--sg-primary-soft); color: var(--sg-primary-300); }

.s-avatar__status {
  position: absolute;
  right: -1px;
  bottom: -1px;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--sg-moss-500);
  border: 2px solid var(--sg-bg-surface);
}
</style>
