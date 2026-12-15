<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'surface' | 'forest' | 'amber' | 'subtle'
    padding?: 'none' | 'sm' | 'md'
    pressable?: boolean
  }>(),
  {
    variant: 'surface',
    padding: 'md',
    pressable: false,
  },
)
</script>

<template>
  <div
    class="sm-card"
    :class="[`sm-card--${variant}`, `sm-card--pad-${padding}`, { 'is-pressable': pressable }]"
  >
    <slot />
  </div>
</template>

<style scoped>
.sm-card {
  border-radius: 22px;
  transition: transform 180ms var(--sg-ease-spring), box-shadow 200ms;
}

.sm-card--surface {
  background: var(--sg-surface-grad);
  border: 1px solid var(--sg-border-subtle);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-sm);
}

.sm-card--subtle {
  background: var(--sg-bg-subtle);
  border: 1px solid var(--sg-border-subtle);
  box-shadow: inset 0 1px 0 var(--sg-rim-light);
}

.sm-card--forest {
  background:
    radial-gradient(110% 100% at 90% 0%, rgba(150, 212, 178, 0.25) 0%, transparent 58%),
    linear-gradient(155deg, #2D654A 0%, #1B4230 100%);
  color: #F4F7F3;
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.18),
    0 14px 30px -10px rgba(20, 52, 37, 0.44);
}

.sm-card--amber {
  background:
    radial-gradient(100% 100% at 100% 0%, rgba(198, 134, 66, 0.16) 0%, transparent 62%),
    var(--sg-bg-surface);
  border: 1px solid var(--sg-amber-border);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-sm);
}

.sm-card--pad-none { padding: 0; }
.sm-card--pad-sm { padding: 13px 14px; }
.sm-card--pad-md { padding: 17px 18px; }

.sm-card.is-pressable {
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.sm-card.is-pressable:active {
  transform: scale(0.98);
}
</style>
