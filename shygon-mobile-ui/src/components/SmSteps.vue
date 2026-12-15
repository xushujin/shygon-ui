<script setup lang="ts">
export interface MobileStep {
  title: string
  time: string
  active?: boolean
}
defineProps<{ steps: MobileStep[] }>()
</script>

<template>
  <ol class="sm-steps">
    <li
      v-for="(s, idx) in steps"
      :key="idx"
      class="sm-steps__item"
      :class="{ 'is-active': s.active }"
    >
      <div class="sm-steps__rail">
        <span class="sm-steps__dot" />
        <span v-if="idx < steps.length - 1" class="sm-steps__line" />
      </div>
      <div class="sm-steps__body">
        <strong>{{ s.title }}</strong>
        <time class="sg-num">{{ s.time }}</time>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.sm-steps {
  list-style: none;
  margin: 0;
  padding: 0;
}
.sm-steps__item {
  display: flex;
  gap: 11px;
}
.sm-steps__rail {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 14px;
}
.sm-steps__dot {
  margin-top: 4px;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--sg-border-strong);
}
.sm-steps__item.is-active .sm-steps__dot {
  background: var(--sg-primary-500);
  box-shadow: 0 0 0 4px var(--sg-primary-soft);
}
.sm-steps__line {
  flex: 1;
  width: 1.5px;
  min-height: 20px;
  margin: 4px 0;
  background: var(--sg-border-subtle);
}
.sm-steps__body {
  padding-bottom: 14px;
}
.sm-steps__item:last-child .sm-steps__body { padding-bottom: 0; }
.sm-steps__body strong {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: var(--sg-text-secondary);
}
.sm-steps__item.is-active .sm-steps__body strong {
  color: var(--sg-text-primary);
  font-weight: 700;
}
.sm-steps__body time {
  font-size: 11px;
  color: var(--sg-text-tertiary);
}
</style>
