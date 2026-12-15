<script setup lang="ts">
export interface TimelineNode {
  title: string
  time: string
  description?: string
  tone?: 'primary' | 'moss' | 'amber' | 'clay' | 'neutral'
  pulse?: boolean
}

defineProps<{ items: TimelineNode[] }>()
</script>

<template>
  <ol class="s-tl">
    <li v-for="(item, idx) in items" :key="idx" class="s-tl__item">
      <div class="s-tl__rail">
        <span
          class="s-tl__dot"
          :class="[`is-${item.tone ?? 'primary'}`, { 'is-pulse': item.pulse }]"
        />
        <span v-if="idx < items.length - 1" class="s-tl__line" />
      </div>
      <div class="s-tl__body">
        <div class="s-tl__top">
          <strong>{{ item.title }}</strong>
          <time class="sg-num">{{ item.time }}</time>
        </div>
        <p v-if="item.description">{{ item.description }}</p>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.s-tl {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
}

.s-tl__item {
  display: flex;
  gap: 13px;
}

.s-tl__rail {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 16px;
  flex-shrink: 0;
}

.s-tl__dot {
  position: relative;
  margin-top: 5px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--sg-primary-500);
  box-shadow: 0 0 0 3px var(--sg-primary-soft);
}
.s-tl__dot.is-moss { background: var(--sg-moss-500); box-shadow: 0 0 0 3px var(--sg-moss-soft); }
.s-tl__dot.is-amber { background: var(--sg-amber-500); box-shadow: 0 0 0 3px var(--sg-amber-soft); }
.s-tl__dot.is-clay { background: var(--sg-clay-500); box-shadow: 0 0 0 3px var(--sg-clay-soft); }
.s-tl__dot.is-neutral { background: var(--sg-text-disabled); box-shadow: 0 0 0 3px var(--sg-bg-subtle); }

.s-tl__dot.is-pulse::after {
  content: '';
  position: absolute;
  inset: -3px;
  border-radius: 50%;
  background: currentColor;
  animation: sg-pulse-soft 2s ease-in-out infinite;
}

.s-tl__line {
  width: 1.5px;
  flex: 1;
  min-height: 22px;
  margin: 6px 0;
  background: var(--sg-border-default);
}

.s-tl__body {
  flex: 1;
  padding-bottom: 18px;
}
.s-tl__item:last-child .s-tl__body { padding-bottom: 0; }

.s-tl__top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
}
.s-tl__top strong { font-size: 13.5px; font-weight: 650; }
.s-tl__top time { font-size: 11.5px; color: var(--sg-text-tertiary); white-space: nowrap; }

.s-tl__body p {
  margin: 4px 0 0;
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--sg-text-secondary);
}
</style>
