<script setup lang="ts">
withDefaults(defineProps<{ dashed?: boolean }>(), { dashed: false })
</script>

<template>
  <div class="sm-div" :class="{ 'is-dashed': dashed }">
    <span v-if="$slots.default" class="sm-div__text"><slot /></span>
  </div>
</template>

<style scoped>
.sm-div {
  display: flex;
  align-items: center;
  margin: 12px 0;
}
.sm-div::before,
.sm-div::after {
  content: '';
  flex: 1;
  border-top: 1px solid var(--sg-border-subtle);
}
.sm-div.is-dashed::before,
.sm-div.is-dashed::after {
  border-top-style: dashed;
}
.sm-div__text {
  padding: 0 10px;
  font-size: 11.5px;
  color: var(--sg-text-tertiary);
}
</style>
