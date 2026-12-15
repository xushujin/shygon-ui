<script setup lang="ts">
withDefaults(
  defineProps<{
    lines?: number
  }>(),
  { lines: 3 },
)
</script>

<template>
  <div class="sm-skel">
    <div class="sm-skel__row">
      <div class="sm-skel__avatar sm-shimmer" />
      <div class="sm-skel__meta">
        <div class="sm-skel__bar sm-shimmer" style="width: 48%; height: 13px" />
        <div class="sm-skel__bar sm-shimmer" style="width: 32%; height: 10px" />
      </div>
    </div>
    <div
      v-for="i in lines"
      :key="i"
      class="sm-skel__bar sm-shimmer"
      :style="{ width: i === lines ? '68%' : '100%', height: '12px' }"
    />
  </div>
</template>

<style scoped>
.sm-skel {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sm-skel__row {
  display: flex;
  align-items: center;
  gap: 11px;
  margin-bottom: 4px;
}

.sm-skel__avatar {
  width: 40px;
  height: 40px;
  border-radius: 14px;
  flex-shrink: 0;
}

.sm-skel__meta {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.sm-skel__bar {
  border-radius: 8px;
}

.sm-shimmer {
  background: linear-gradient(
    90deg,
    var(--sg-bg-subtle) 25%,
    var(--sg-bg-elevated) 50%,
    var(--sg-bg-subtle) 75%
  );
  background-size: 200% 100%;
  animation: sg-shimmer 1.6s ease-in-out infinite;
}
</style>
