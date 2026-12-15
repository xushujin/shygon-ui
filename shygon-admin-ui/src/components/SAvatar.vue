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

.s-avatar--tea { background: #DCEBE0; color: #265136; }
.s-avatar--amber { background: #F6E6CE; color: #8A541C; }
.s-avatar--clay { background: #F5DDD5; color: #90422C; }
.s-avatar--mist { background: #DCEAED; color: #2E565E; }
.s-avatar--moss { background: #E3EEDB; color: #3D5F32; }

[data-theme="dark"] .s-avatar--tea { background: #243D2D; color: #9ED1AE; }
[data-theme="dark"] .s-avatar--amber { background: #3D2F1E; color: #E8B87E; }
[data-theme="dark"] .s-avatar--clay { background: #3E2620; color: #E89D86; }
[data-theme="dark"] .s-avatar--mist { background: #203438; color: #95C3CC; }
[data-theme="dark"] .s-avatar--moss { background: #293A23; color: #A6D099; }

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
