<script setup lang="ts">
export type MobileIconName =
  | 'leaf-seal'
  | 'home'
  | 'compass'
  | 'grid'
  | 'user'
  | 'bell'
  | 'search'
  | 'heart'
  | 'bookmark'
  | 'sparkles'
  | 'sun'
  | 'moon'
  | 'chevron-right'
  | 'chevron-left'
  | 'chevron-down'
  | 'plus'
  | 'minus'
  | 'check'
  | 'x'
  | 'sliders'
  | 'zap'
  | 'clock'
  | 'shield'
  | 'feather'
  | 'layers'
  | 'star'
  | 'trash'
  | 'edit'
  | 'volume'
  | 'calendar'
  | 'share'
  | 'log-out'
  | 'lock'
  | 'phone'

withDefaults(
  defineProps<{
    name: MobileIconName
    size?: number
    filled?: boolean
  }>(),
  {
    size: 20,
    filled: false,
  },
)
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    :fill="filled ? 'currentColor' : 'none'"
    :stroke="name === 'leaf-seal' ? 'none' : 'currentColor'"
    stroke-width="1.85"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="sm-icon"
    aria-hidden="true"
  >
    <template v-if="name === 'leaf-seal'">
      <path
        d="M12 2.5C7.2 2.5 3.5 6.3 3.5 11.4C3.5 16.8 7.8 21.2 12 21.5C16.2 21.2 20.5 16.8 20.5 11.4C20.5 6.3 16.8 2.5 12 2.5Z"
        fill="currentColor"
        opacity="0.16"
      />
      <path
        d="M12 3.8C15.8 5.2 18.4 8.2 18.4 12.1C18.4 16 15.5 19.2 12 20.2C8.5 19.2 5.6 16 5.6 12.1C5.6 8.2 8.2 5.2 12 3.8Z"
        stroke="currentColor"
        stroke-width="1.85"
        fill="none"
      />
      <path d="M12 7.2V17.4" stroke="currentColor" stroke-width="1.65" />
      <path d="M12 11.8L15.2 9.4" stroke="currentColor" stroke-width="1.55" />
      <path d="M12 14.3L8.9 12.1" stroke="currentColor" stroke-width="1.55" />
    </template>

    <template v-else-if="name === 'home'">
      <path d="M4 10.6L12 4L20 10.6V19A1.8 1.8 0 0 1 18.2 20.8H5.8A1.8 1.8 0 0 1 4 19V10.6Z" />
      <path d="M9.5 20.8V14.5A1.5 1.5 0 0 1 11 13H13A1.5 1.5 0 0 1 14.5 14.5V20.8" fill="none" />
    </template>

    <template v-else-if="name === 'compass'">
      <circle cx="12" cy="12" r="8.5" fill="none" />
      <path d="M15.4 8.6L13.5 13.5L8.6 15.4L10.5 10.5L15.4 8.6Z" />
    </template>

    <template v-else-if="name === 'grid'">
      <rect x="4" y="4" width="6.5" height="6.5" rx="2" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="2" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="2" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2" />
    </template>

    <template v-else-if="name === 'user'">
      <circle cx="12" cy="8.2" r="3.6" />
      <path d="M5 19.6C5 16.1 8.1 14 12 14C15.9 14 19 16.1 19 19.6" fill="none" />
    </template>

    <template v-else-if="name === 'bell'">
      <path d="M6.5 10A5.5 5.5 0 0 1 17.5 10C17.5 14.8 19.5 16.2 19.5 16.2H4.5C4.5 16.2 6.5 14.8 6.5 10Z" />
      <path d="M10.2 19.3A2 2 0 0 0 13.8 19.3" fill="none" />
    </template>

    <template v-else-if="name === 'search'">
      <circle cx="11" cy="11" r="6.8" fill="none" />
      <path d="M16.2 16.2L20.5 20.5" />
    </template>

    <template v-else-if="name === 'heart'">
      <path d="M12 20.2C12 20.2 3.8 14.8 3.8 9.2A4.6 4.6 0 0 1 12 6.3A4.6 4.6 0 0 1 20.2 9.2C20.2 14.8 12 20.2 12 20.2Z" />
    </template>

    <template v-else-if="name === 'bookmark'">
      <path d="M6.5 4.5H17.5A1 1 0 0 1 18.5 5.5V20L12 16L5.5 20V5.5A1 1 0 0 1 6.5 4.5Z" />
    </template>

    <template v-else-if="name === 'sparkles'">
      <path d="M12 3L13.7 8.3L19 10L13.7 11.7L12 17L10.3 11.7L5 10L10.3 8.3L12 3Z" />
      <path d="M18.5 16.5L19.2 18.8L21.5 19.5L19.2 20.2L18.5 22.5L17.8 20.2L15.5 19.5L17.8 18.8L18.5 16.5Z" />
    </template>

    <template v-else-if="name === 'sun'">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3V5M12 19V21M5.64 5.64L7.05 7.05M16.95 16.95L18.36 18.36M3 12H5M19 12H21M5.64 18.36L7.05 16.95M16.95 7.05L18.36 5.64" />
    </template>

    <template v-else-if="name === 'moon'">
      <path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5A7.5 7.5 0 1 0 19.5 14.5Z" />
    </template>

    <template v-else-if="name === 'chevron-right'">
      <path d="M9.5 6.5L15 12L9.5 17.5" fill="none" />
    </template>

    <template v-else-if="name === 'chevron-left'">
      <path d="M14.5 6.5L9 12L14.5 17.5" fill="none" />
    </template>

    <template v-else-if="name === 'chevron-down'">
      <path d="M6.5 9.5L12 15L17.5 9.5" fill="none" />
    </template>

    <template v-else-if="name === 'plus'">
      <path d="M12 5V19M5 12H19" />
    </template>

    <template v-else-if="name === 'minus'">
      <path d="M5 12H19" />
    </template>

    <template v-else-if="name === 'check'">
      <path d="M5 12.5L9.5 17L19 7.5" fill="none" />
    </template>

    <template v-else-if="name === 'x'">
      <path d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5" />
    </template>

    <template v-else-if="name === 'sliders'">
      <path d="M4 7H10M14 7H20M4 17H8M12 17H20M4 12H14M18 12H20" fill="none" />
      <circle cx="12" cy="7" r="2.2" fill="none" />
      <circle cx="10" cy="17" r="2.2" fill="none" />
      <circle cx="16" cy="12" r="2.2" fill="none" />
    </template>

    <template v-else-if="name === 'zap'">
      <path d="M13 3L5.5 13.5H12L11 21L18.5 10.5H12L13 3Z" />
    </template>

    <template v-else-if="name === 'clock'">
      <circle cx="12" cy="12" r="8.5" fill="none" />
      <path d="M12 7.5V12L15 14" fill="none" />
    </template>

    <template v-else-if="name === 'shield'">
      <path d="M12 3.5L19 6.5V11.8C19 16.3 16 19.3 12 20.8C8 19.3 5 16.3 5 11.8V6.5L12 3.5Z" fill="none" />
      <path d="M9.2 12.2L11.2 14.2L15.2 10" fill="none" />
    </template>

    <template v-else-if="name === 'feather'">
      <path d="M19.5 4.5C15 4.5 10.2 7.5 7.5 12.5L5.5 18.5L11.5 16.5C16.5 13.8 19.5 9 19.5 4.5Z" fill="none" />
      <path d="M5.5 18.5L14 10" fill="none" />
    </template>

    <template v-else-if="name === 'layers'">
      <path d="M12 3.5L3.5 8L12 12.5L20.5 8L12 3.5Z" fill="none" />
      <path d="M3.5 12.2L12 16.7L20.5 12.2" fill="none" />
      <path d="M3.5 16.3L12 20.8L20.5 16.3" fill="none" />
    </template>

    <template v-else-if="name === 'star'">
      <path d="M12 3.5L14.6 8.8L20.5 9.6L16.2 13.8L17.2 19.6L12 16.8L6.8 19.6L7.8 13.8L3.5 9.6L9.4 8.8L12 3.5Z" />
    </template>

    <template v-else-if="name === 'trash'">
      <path d="M4.5 7H19.5M9.5 4H14.5M6.5 7L7.4 18.8A2 2 0 0 0 9.4 20.5H14.6A2 2 0 0 0 16.6 18.8L17.5 7M10 11V16.5M14 11V16.5" fill="none" />
    </template>

    <template v-else-if="name === 'edit'">
      <path d="M15.5 4.8L19.2 8.5L9.5 18.2L5 19.5L6.3 15L15.5 4.8Z" fill="none" />
    </template>

    <template v-else-if="name === 'volume'">
      <path d="M5 9.5H8.5L13.5 5.5V18.5L8.5 14.5H5A1 1 0 0 1 4 13.5V10.5A1 1 0 0 1 5 9.5Z" fill="none" />
      <path d="M16.5 8.8A4.2 4.2 0 0 1 16.5 15.2M19 6.5A7.5 7.5 0 0 1 19 17.5" fill="none" />
    </template>

    <template v-else-if="name === 'calendar'">
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" fill="none" />
      <path d="M3.5 10H20.5M8 3.2V6.8M16 3.2V6.8" fill="none" />
    </template>

    <template v-else-if="name === 'share'">
      <path d="M12 15V4.5M8 8.5L12 4.5L16 8.5" fill="none" />
      <path d="M5 13.5V18A1.5 1.5 0 0 0 6.5 19.5H17.5A1.5 1.5 0 0 0 19 18V13.5" fill="none" />
    </template>

    <template v-else-if="name === 'log-out'">
      <path d="M9 20H5.5A1.5 1.5 0 0 1 4 18.5V5.5A1.5 1.5 0 0 1 5.5 4H9" fill="none" />
      <path d="M15.5 16.5L20 12L15.5 7.5M20 12H9.5" fill="none" />
    </template>

    <template v-else-if="name === 'lock'">
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="none" />
      <path d="M8.5 10.5V7.5A3.5 3.5 0 0 1 15.5 7.5V10.5" fill="none" />
    </template>

    <template v-else-if="name === 'phone'">
      <rect x="6.5" y="3" width="11" height="18" rx="2.5" fill="none" />
      <path d="M10.5 17.5H13.5" fill="none" />
    </template>
  </svg>
</template>

<style scoped>
.sm-icon {
  display: inline-block;
  flex-shrink: 0;
}
</style>
