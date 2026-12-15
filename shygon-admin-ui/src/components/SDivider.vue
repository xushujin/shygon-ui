<script setup lang="ts">
withDefaults(
  defineProps<{
    orientation?: 'horizontal' | 'vertical'
    align?: 'left' | 'center' | 'right'
    dashed?: boolean
  }>(),
  {
    orientation: 'horizontal',
    align: 'center',
    dashed: false,
  },
)
</script>

<template>
  <span
    v-if="orientation === 'vertical'"
    class="s-divider-v"
    :class="{ 'is-dashed': dashed }"
    role="separator"
  />
  <div
    v-else
    class="s-divider"
    :class="[`is-${align}`, { 'is-dashed': dashed, 'has-label': !!$slots.default }]"
    role="separator"
  >
    <span v-if="$slots.default" class="s-divider__text"><slot /></span>
  </div>
</template>

<style scoped>
.s-divider {
  display: flex;
  align-items: center;
  width: 100%;
  margin: 14px 0;
}

.s-divider::before,
.s-divider::after {
  content: '';
  flex: 1;
  border-top: 1px solid var(--sg-border-subtle);
}

.s-divider.is-dashed::before,
.s-divider.is-dashed::after {
  border-top-style: dashed;
}

.s-divider.is-left::before { flex: 0 0 24px; }
.s-divider.is-right::after { flex: 0 0 24px; }

.s-divider__text {
  padding: 0 12px;
  font-size: 12px;
  font-weight: 550;
  color: var(--sg-text-tertiary);
  white-space: nowrap;
}

.s-divider-v {
  display: inline-block;
  height: 1em;
  vertical-align: middle;
  margin: 0 10px;
  border-left: 1px solid var(--sg-border-default);
}
.s-divider-v.is-dashed {
  border-left-style: dashed;
}
</style>
