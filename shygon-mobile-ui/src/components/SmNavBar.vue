<script setup lang="ts">
import SmIcon from './SmIcon.vue'

defineProps<{
  title: string
  showBack?: boolean
  rightText?: string
}>()

const emit = defineEmits<{ back: []; right: [] }>()
</script>

<template>
  <header class="sm-nav sg-surface-glass">
    <button v-if="showBack" type="button" class="sm-nav__side" @click="emit('back')">
      <SmIcon name="chevron-left" :size="18" />
      <span>返回</span>
    </button>
    <span v-else class="sm-nav__side" />
    <strong class="sm-nav__title">{{ title }}</strong>
    <button v-if="rightText" type="button" class="sm-nav__side is-right" @click="emit('right')">
      {{ rightText }}
    </button>
    <span v-else class="sm-nav__side" />
  </header>
</template>

<style scoped>
.sm-nav {
  height: 48px;
  padding: 0 12px;
  border-radius: 18px;
  display: grid;
  grid-template-columns: 72px 1fr 72px;
  align-items: center;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-sm);
}
.sm-nav__title {
  text-align: center;
  font-size: 15px;
  font-weight: 700;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sm-nav__side {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  border: none;
  background: transparent;
  color: var(--sg-primary-600);
  font-family: var(--sg-font-sans);
  font-size: 13px;
  font-weight: 600;
  padding: 4px;
  cursor: pointer;
}
.sm-nav__side.is-right {
  justify-content: flex-end;
}
</style>
