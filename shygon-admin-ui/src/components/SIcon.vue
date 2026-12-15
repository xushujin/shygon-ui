<script setup lang="ts">
export type IconName =
  | 'leaf-seal'
  | 'dashboard'
  | 'layers'
  | 'table'
  | 'sliders'
  | 'palette'
  | 'search'
  | 'sun'
  | 'moon'
  | 'bell'
  | 'plus'
  | 'minus'
  | 'check'
  | 'x'
  | 'chevron-right'
  | 'chevron-down'
  | 'chevron-left'
  | 'chevron-up'
  | 'arrow-up-right'
  | 'arrow-down-right'
  | 'sparkles'
  | 'filter'
  | 'download'
  | 'upload'
  | 'copy'
  | 'trash'
  | 'edit'
  | 'eye'
  | 'heart'
  | 'star'
  | 'clock'
  | 'calendar'
  | 'users'
  | 'zap'
  | 'shield'
  | 'compass'
  | 'panel-left'
  | 'command'
  | 'info'
  | 'alert'
  | 'check-circle'
  | 'inbox'
  | 'file'
  | 'folder'
  | 'more'
  | 'help'
  | 'refresh'
  | 'zoom-in'
  | 'zoom-out'
  | 'rotate'
  | 'image'
  | 'grip'
  | 'arrow-up'
  | 'arrow-down'
  | 'log-out'
  | 'lock'
  | 'phone'
  | 'eye-off'

withDefaults(
  defineProps<{
    name: IconName
    size?: number
    strokeWidth?: number
    filled?: boolean
  }>(),
  {
    size: 18,
    strokeWidth: 1.75,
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
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="s-icon"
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
        stroke-width="1.8"
        fill="none"
      />
      <path d="M12 7.2V17.4" stroke="currentColor" stroke-width="1.65" />
      <path d="M12 11.8L15.2 9.4" stroke="currentColor" stroke-width="1.55" />
      <path d="M12 14.3L8.9 12.1" stroke="currentColor" stroke-width="1.55" />
    </template>

    <template v-else-if="name === 'dashboard'">
      <rect x="3.5" y="3.5" width="7" height="8" rx="2.2" />
      <rect x="13.5" y="3.5" width="7" height="5" rx="2.2" />
      <rect x="13.5" y="11.5" width="7" height="9" rx="2.2" />
      <rect x="3.5" y="14.5" width="7" height="6" rx="2.2" />
    </template>

    <template v-else-if="name === 'layers'">
      <path d="M12 3.5L3.5 8L12 12.5L20.5 8L12 3.5Z" />
      <path d="M3.5 12.2L12 16.7L20.5 12.2" />
      <path d="M3.5 16.3L12 20.8L20.5 16.3" />
    </template>

    <template v-else-if="name === 'table'">
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
      <path d="M3.5 9.5H20.5" />
      <path d="M9.5 9.5V19.5" />
      <path d="M3.5 14.5H20.5" />
    </template>

    <template v-else-if="name === 'sliders'">
      <path d="M4 7H10M14 7H20M4 17H8M12 17H20M4 12H14M18 12H20" />
      <circle cx="12" cy="7" r="2.2" />
      <circle cx="10" cy="17" r="2.2" />
      <circle cx="16" cy="12" r="2.2" />
    </template>

    <template v-else-if="name === 'palette'">
      <path d="M12 3.5C7.3 3.5 3.5 7.2 3.5 11.8C3.5 16.4 7.2 20 11.8 20H13.4C14.7 20 15.6 19 15.6 17.8C15.6 17.2 15.4 16.6 15 16.2C14.6 15.8 14.4 15.3 14.4 14.7C14.4 13.6 15.3 12.8 16.4 12.8H18C19.6 12.8 20.8 11.5 20.8 9.9C20.8 6.3 16.9 3.5 12 3.5Z" />
      <circle cx="8" cy="10.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="11.2" cy="7.8" r="1" fill="currentColor" stroke="none" />
      <circle cx="15.2" cy="8.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="8.6" cy="14.5" r="1" fill="currentColor" stroke="none" />
    </template>

    <template v-else-if="name === 'search'">
      <circle cx="11" cy="11" r="6.8" />
      <path d="M16.2 16.2L20.5 20.5" />
    </template>

    <template v-else-if="name === 'sun'">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3V5M12 19V21M5.64 5.64L7.05 7.05M16.95 16.95L18.36 18.36M3 12H5M19 12H21M5.64 18.36L7.05 16.95M16.95 7.05L18.36 5.64" />
    </template>

    <template v-else-if="name === 'moon'">
      <path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5A7.5 7.5 0 1 0 19.5 14.5Z" />
    </template>

    <template v-else-if="name === 'bell'">
      <path d="M6.5 10A5.5 5.5 0 0 1 17.5 10C17.5 14.8 19.5 16.2 19.5 16.2H4.5C4.5 16.2 6.5 14.8 6.5 10Z" />
      <path d="M10.2 19.3A2 2 0 0 0 13.8 19.3" />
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

    <template v-else-if="name === 'chevron-right'">
      <path d="M9.5 6.5L15 12L9.5 17.5" fill="none" />
    </template>

    <template v-else-if="name === 'chevron-left'">
      <path d="M14.5 6.5L9 12L14.5 17.5" fill="none" />
    </template>

    <template v-else-if="name === 'chevron-down'">
      <path d="M6.5 9.5L12 15L17.5 9.5" fill="none" />
    </template>

    <template v-else-if="name === 'chevron-up'">
      <path d="M6.5 14.5L12 9L17.5 14.5" fill="none" />
    </template>

    <template v-else-if="name === 'arrow-up-right'">
      <path d="M7 17L17 7M9 7H17V15" fill="none" />
    </template>

    <template v-else-if="name === 'arrow-down-right'">
      <path d="M7 7L17 17M17 9V17H9" fill="none" />
    </template>

    <template v-else-if="name === 'sparkles'">
      <path d="M12 3L13.7 8.3L19 10L13.7 11.7L12 17L10.3 11.7L5 10L10.3 8.3L12 3Z" />
      <path d="M18.5 16.5L19.2 18.8L21.5 19.5L19.2 20.2L18.5 22.5L17.8 20.2L15.5 19.5L17.8 18.8L18.5 16.5Z" />
    </template>

    <template v-else-if="name === 'filter'">
      <path d="M4 6H20L14 13.2V18.5L10 20V13.2L4 6Z" />
    </template>

    <template v-else-if="name === 'download'">
      <path d="M12 4.5V15M8 11.5L12 15.5L16 11.5M5 19H19" fill="none" />
    </template>

    <template v-else-if="name === 'upload'">
      <path d="M12 15.5V5M8 9L12 5L16 9M5 19H19" fill="none" />
    </template>

    <template v-else-if="name === 'copy'">
      <rect x="9" y="9" width="11" height="11" rx="2.2" />
      <path d="M15 9V6.2A2.2 2.2 0 0 0 12.8 4H6.2A2.2 2.2 0 0 0 4 6.2V12.8A2.2 2.2 0 0 0 6.2 15H9" />
    </template>

    <template v-else-if="name === 'trash'">
      <path d="M4.5 7H19.5M9.5 4H14.5M6.5 7L7.4 18.8A2 2 0 0 0 9.4 20.5H14.6A2 2 0 0 0 16.6 18.8L17.5 7M10 11V16.5M14 11V16.5" fill="none" />
    </template>

    <template v-else-if="name === 'edit'">
      <path d="M15.5 4.8L19.2 8.5L9.5 18.2L5 19.5L6.3 15L15.5 4.8Z" />
    </template>

    <template v-else-if="name === 'eye'">
      <path d="M2.5 12C4.5 7.8 8 5.8 12 5.8C16 5.8 19.5 7.8 21.5 12C19.5 16.2 16 18.2 12 18.2C8 18.2 4.5 16.2 2.5 12Z" fill="none" />
      <circle cx="12" cy="12" r="2.8" />
    </template>

    <template v-else-if="name === 'heart'">
      <path d="M12 20C12 20 4 14.8 4 9.2A4.5 4.5 0 0 1 12 6.4A4.5 4.5 0 0 1 20 9.2C20 14.8 12 20 12 20Z" />
    </template>

    <template v-else-if="name === 'star'">
      <path d="M12 3.5L14.6 8.8L20.5 9.6L16.2 13.8L17.2 19.6L12 16.8L6.8 19.6L7.8 13.8L3.5 9.6L9.4 8.8L12 3.5Z" />
    </template>

    <template v-else-if="name === 'clock'">
      <circle cx="12" cy="12" r="8.5" fill="none" />
      <path d="M12 7.5V12L15 14" fill="none" />
    </template>

    <template v-else-if="name === 'calendar'">
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" fill="none" />
      <path d="M3.5 10H20.5M8 3.2V6.8M16 3.2V6.8" fill="none" />
    </template>

    <template v-else-if="name === 'users'">
      <circle cx="9.2" cy="8.5" r="3.2" />
      <path d="M3.5 19C3.5 15.8 6 14 9.2 14C12.4 14 14.9 15.8 14.9 19" fill="none" />
      <circle cx="16.5" cy="9.5" r="2.5" />
      <path d="M16.5 14.5C18.8 14.5 20.6 15.9 20.6 18.5" fill="none" />
    </template>

    <template v-else-if="name === 'zap'">
      <path d="M13 3L5.5 13.5H12L11 21L18.5 10.5H12L13 3Z" />
    </template>

    <template v-else-if="name === 'shield'">
      <path d="M12 3.5L19 6.5V11.8C19 16.3 16 19.3 12 20.8C8 19.3 5 16.3 5 11.8V6.5L12 3.5Z" fill="none" />
      <path d="M9.2 12.2L11.2 14.2L15.2 10" fill="none" />
    </template>

    <template v-else-if="name === 'compass'">
      <circle cx="12" cy="12" r="8.5" fill="none" />
      <path d="M15.4 8.6L13.5 13.5L8.6 15.4L10.5 10.5L15.4 8.6Z" />
    </template>

    <template v-else-if="name === 'panel-left'">
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" fill="none" />
      <path d="M9 4.5V19.5" />
    </template>

    <template v-else-if="name === 'command'">
      <path d="M7.5 14.5A2.5 2.5 0 1 0 10 17V7A2.5 2.5 0 1 0 7.5 9.5H16.5A2.5 2.5 0 1 0 14 7V17A2.5 2.5 0 1 0 16.5 14.5H7.5Z" fill="none" />
    </template>

    <template v-else-if="name === 'info'">
      <circle cx="12" cy="12" r="8.5" fill="none" />
      <path d="M12 11V16" />
      <circle cx="12" cy="8.2" r="0.7" fill="currentColor" stroke="none" />
    </template>

    <template v-else-if="name === 'alert'">
      <path d="M12 4L20.5 19H3.5L12 4Z" fill="none" />
      <path d="M12 10V13.8" />
      <circle cx="12" cy="16.5" r="0.7" fill="currentColor" stroke="none" />
    </template>

    <template v-else-if="name === 'check-circle'">
      <circle cx="12" cy="12" r="8.5" fill="none" />
      <path d="M8.5 12.2L11 14.6L15.8 9.6" fill="none" />
    </template>

    <template v-else-if="name === 'inbox'">
      <path d="M4 13.5L6.5 5.5H17.5L20 13.5V18.5A1.5 1.5 0 0 1 18.5 20H5.5A1.5 1.5 0 0 1 4 18.5V13.5Z" fill="none" />
      <path d="M4 13.5H8.5L10 16H14L15.5 13.5H20" fill="none" />
    </template>

    <template v-else-if="name === 'file'">
      <path d="M6.5 3.5H14L18.5 8V19A1.5 1.5 0 0 1 17 20.5H6.5A1.5 1.5 0 0 1 5 19V5A1.5 1.5 0 0 1 6.5 3.5Z" fill="none" />
      <path d="M14 3.5V8H18.5" fill="none" />
    </template>

    <template v-else-if="name === 'folder'">
      <path d="M3.5 7A2 2 0 0 1 5.5 5H9.6L11.6 7.5H18.5A2 2 0 0 1 20.5 9.5V17.5A2 2 0 0 1 18.5 19.5H5.5A2 2 0 0 1 3.5 17.5V7Z" fill="none" />
    </template>

    <template v-else-if="name === 'more'">
      <circle cx="6" cy="12" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="18" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </template>

    <template v-else-if="name === 'help'">
      <circle cx="12" cy="12" r="8.5" fill="none" />
      <path d="M9.5 9.4A2.6 2.6 0 0 1 14.5 10.2C14.5 11.7 12.2 12 12 13.6" fill="none" />
      <circle cx="12" cy="16.7" r="0.7" fill="currentColor" stroke="none" />
    </template>

    <template v-else-if="name === 'refresh'">
      <path d="M19.5 12A7.5 7.5 0 1 1 17.3 6.7M19.5 4.5V8.5H15.5" fill="none" />
    </template>

    <template v-else-if="name === 'zoom-in'">
      <circle cx="11" cy="11" r="6.8" fill="none" />
      <path d="M16.2 16.2L20.5 20.5M8.5 11H13.5M11 8.5V13.5" fill="none" />
    </template>

    <template v-else-if="name === 'zoom-out'">
      <circle cx="11" cy="11" r="6.8" fill="none" />
      <path d="M16.2 16.2L20.5 20.5M8.5 11H13.5" fill="none" />
    </template>

    <template v-else-if="name === 'rotate'">
      <path d="M19 12A7 7 0 1 1 14 5.3M19 5V9.5H14.5" fill="none" />
    </template>

    <template v-else-if="name === 'image'">
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" fill="none" />
      <circle cx="9" cy="9.5" r="1.5" />
      <path d="M20.5 15.5L15.5 11L7 19.5" fill="none" />
    </template>

    <template v-else-if="name === 'grip'">
      <circle cx="9" cy="6.5" r="1.25" fill="currentColor" stroke="none" />
      <circle cx="15" cy="6.5" r="1.25" fill="currentColor" stroke="none" />
      <circle cx="9" cy="12" r="1.25" fill="currentColor" stroke="none" />
      <circle cx="15" cy="12" r="1.25" fill="currentColor" stroke="none" />
      <circle cx="9" cy="17.5" r="1.25" fill="currentColor" stroke="none" />
      <circle cx="15" cy="17.5" r="1.25" fill="currentColor" stroke="none" />
    </template>

    <template v-else-if="name === 'arrow-up'">
      <path d="M12 18V6M7 11L12 6L17 11" fill="none" />
    </template>

    <template v-else-if="name === 'arrow-down'">
      <path d="M12 6V18M7 13L12 18L17 13" fill="none" />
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

    <template v-else-if="name === 'eye-off'">
      <path d="M3.5 3.5L20.5 20.5" fill="none" />
      <path d="M10.2 6C10.8 5.9 11.4 5.8 12 5.8C16 5.8 19.5 7.8 21.5 12C20.7 13.7 19.6 15.1 18.3 16.1" fill="none" />
      <path d="M6.4 8.2C4.7 9.2 3.4 10.5 2.5 12C4.5 16.2 8 18.2 12 18.2C13.6 18.2 15.1 17.9 16.4 17.2" fill="none" />
    </template>
  </svg>
</template>

<style scoped>
.s-icon {
  display: inline-block;
  flex-shrink: 0;
  vertical-align: middle;
}
</style>
