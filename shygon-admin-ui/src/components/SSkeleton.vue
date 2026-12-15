<script setup lang="ts">
withDefaults(
  defineProps<{
    rows?: number
    avatar?: boolean
  }>(),
  {
    rows: 3,
    avatar: true,
  },
)
</script>

<template>
  <div class="s-skel">
    <div v-if="avatar" class="s-skel__head">
      <span class="s-skel__av s-shimmer" />
      <div class="s-skel__meta">
        <span class="s-skel__line s-shimmer" style="width: 42%; height: 13px" />
        <span class="s-skel__line s-shimmer" style="width: 26%; height: 10px" />
      </div>
    </div>
    <span
      v-for="i in rows"
      :key="i"
      class="s-skel__line s-shimmer"
      :style="{ width: i === rows ? '64%' : '100%', height: '12px' }"
    />
  </div>
</template>

<style scoped>
.s-skel {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.s-skel__head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 4px;
}
.s-skel__av {
  width: 38px;
  height: 38px;
  border-radius: 13px;
  flex-shrink: 0;
}
.s-skel__meta {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.s-skel__line {
  display: block;
  border-radius: 7px;
}
.s-shimmer {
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
