<script setup lang="ts" generic="T">
import { ref, computed } from 'vue'

const props = withDefaults(
  defineProps<{
    items: T[]
    itemHeight?: number
    height?: number
    overscan?: number
    keyField?: string
  }>(),
  {
    itemHeight: 46,
    height: 280,
    overscan: 4,
  },
)

const scrollTop = ref(0)

const totalHeight = computed(() => props.items.length * props.itemHeight)

const startIndex = computed(() =>
  Math.max(0, Math.floor(scrollTop.value / props.itemHeight) - props.overscan),
)

const visibleCount = computed(
  () => Math.ceil(props.height / props.itemHeight) + props.overscan * 2,
)

const endIndex = computed(() =>
  Math.min(props.items.length, startIndex.value + visibleCount.value),
)

const visibleItems = computed(() =>
  props.items.slice(startIndex.value, endIndex.value).map((item, offset) => ({
    item,
    index: startIndex.value + offset,
  })),
)

const offsetY = computed(() => startIndex.value * props.itemHeight)

const onScroll = (e: Event) => {
  scrollTop.value = (e.target as HTMLElement).scrollTop
}

const getKey = (item: T, idx: number) => {
  if (props.keyField && item && typeof item === 'object') {
    const val = (item as Record<string, unknown>)[props.keyField]
    if (val !== undefined) return String(val)
  }
  return String(idx)
}
</script>

<template>
  <div
    class="s-vl"
    :style="{ height: `${height}px` }"
    role="list"
    @scroll.passive="onScroll"
  >
    <div class="s-vl__phantom" :style="{ height: `${totalHeight}px` }">
      <div class="s-vl__viewport" :style="{ transform: `translateY(${offsetY}px)` }">
        <div
          v-for="entry in visibleItems"
          :key="getKey(entry.item, entry.index)"
          class="s-vl__row"
          :style="{ height: `${itemHeight}px` }"
          role="listitem"
        >
          <slot :item="entry.item" :index="entry.index" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.s-vl {
  position: relative;
  overflow-y: auto;
  border-radius: var(--sg-radius-lg);
  border: 1px solid var(--sg-border-subtle);
  background: var(--sg-bg-elevated);
  box-shadow: inset 0 1px 0 var(--sg-rim-light);
}

.s-vl__phantom {
  position: relative;
  width: 100%;
}

.s-vl__viewport {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  will-change: transform;
}

.s-vl__row {
  display: flex;
  align-items: center;
  padding: 0 14px;
  border-bottom: 1px solid var(--sg-border-subtle);
  box-sizing: border-box;
}
.s-vl__row:hover {
  background: var(--sg-primary-50);
}
</style>
