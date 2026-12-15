<script setup lang="ts">
import { computed } from 'vue'
import SIcon from './SIcon.vue'
import { useShygonConfig } from '../composables/useConfig'

const page = defineModel<number>({ default: 1 })
const { locale } = useShygonConfig()

const props = withDefaults(
  defineProps<{
    total: number
    pageSize?: number
  }>(),
  {
    pageSize: 10,
  },
)

const totalPages = computed(() => Math.max(1, Math.ceil(props.total / props.pageSize)))

const items = computed(() => {
  const n = totalPages.value
  const c = page.value
  if (n <= 7) return Array.from({ length: n }, (_, i) => i + 1)
  const list: (number | '...')[] = [1]
  if (c > 3) list.push('...')
  for (let i = Math.max(2, c - 1); i <= Math.min(n - 1, c + 1); i++) {
    list.push(i)
  }
  if (c < n - 2) list.push('...')
  list.push(n)
  return list
})

const go = (p: number) => {
  page.value = Math.min(totalPages.value, Math.max(1, p))
}
</script>

<template>
  <nav class="s-pager" aria-label="分页导航">
    <span class="s-pager__total sg-num">{{ locale.pagination.total(total) }}</span>
    <div class="s-pager__btns">
      <button
        type="button"
        class="s-pager__btn"
        :disabled="page <= 1"
        :aria-label="locale.pagination.prev"
        @click="go(page - 1)"
      >
        <SIcon name="chevron-left" :size="15" />
      </button>

      <template v-for="(it, idx) in items" :key="`${it}-${idx}`">
        <span v-if="it === '...'" class="s-pager__dots">···</span>
        <button
          v-else
          type="button"
          class="s-pager__btn sg-num"
          :class="{ 'is-active': it === page }"
          @click="go(it)"
        >
          {{ it }}
        </button>
      </template>

      <button
        type="button"
        class="s-pager__btn"
        :disabled="page >= totalPages"
        aria-label="下一页"
        @click="go(page + 1)"
      >
        <SIcon name="chevron-right" :size="15" />
      </button>
    </div>
  </nav>
</template>

<style scoped>
.s-pager {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}
.s-pager__total {
  font-size: 12.5px;
  color: var(--sg-text-tertiary);
}
.s-pager__btns {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.s-pager__btn {
  min-width: 32px;
  height: 32px;
  padding: 0 8px;
  border-radius: 9px;
  border: 1px solid var(--sg-border-subtle);
  background: var(--sg-bg-elevated);
  color: var(--sg-text-secondary);
  font-family: var(--sg-font-sans);
  font-size: 13px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: inset 0 1px 0 var(--sg-rim-light);
  transition: background-color 150ms, border-color 150ms, transform 150ms var(--sg-ease-spring);
}
.s-pager__btn:hover:not(:disabled):not(.is-active) {
  border-color: var(--sg-border-strong);
  color: var(--sg-text-primary);
}
.s-pager__btn.is-active {
  background: var(--sg-primary-gradient);
  color: var(--sg-text-on-primary);
  border-color: transparent;
  box-shadow: inset 0 1px 0 var(--sg-rim-primary), var(--sg-shadow-primary);
}
.s-pager__btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.s-pager__dots {
  padding: 0 4px;
  color: var(--sg-text-tertiary);
  font-size: 12px;
}
</style>
