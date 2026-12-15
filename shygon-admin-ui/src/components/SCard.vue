<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'surface' | 'subtle' | 'forest' | 'amber'
    padding?: 'none' | 'sm' | 'md' | 'lg'
    hoverable?: boolean
    title?: string
    subtitle?: string
  }>(),
  {
    variant: 'surface',
    padding: 'md',
    hoverable: false,
  },
)
</script>

<template>
  <section
    class="s-card"
    :class="[`s-card--${variant}`, `s-card--pad-${padding}`, { 'is-hoverable': hoverable }]"
  >
    <header v-if="title || $slots.header || $slots.extra" class="s-card__header">
      <div class="s-card__titles">
        <slot name="header">
          <h3 class="s-card__title">{{ title }}</h3>
          <p v-if="subtitle" class="s-card__subtitle">{{ subtitle }}</p>
        </slot>
      </div>
      <div v-if="$slots.extra" class="s-card__extra">
        <slot name="extra" />
      </div>
    </header>
    <div class="s-card__body">
      <slot />
    </div>
    <footer v-if="$slots.footer" class="s-card__footer">
      <slot name="footer" />
    </footer>
  </section>
</template>

<style scoped>
.s-card {
  position: relative;
  border-radius: var(--sg-radius-xl);
  transition:
    transform var(--sg-duration-normal) var(--sg-ease-tactile),
    box-shadow var(--sg-duration-normal) var(--sg-ease-tactile),
    border-color var(--sg-duration-fast) var(--sg-ease-tactile);
}

.s-card--surface {
  background: var(--sg-bg-surface);
  border: 1px solid var(--sg-border-subtle);
  box-shadow:
    inset 0 1px 0 var(--sg-rim-light),
    var(--sg-shadow-sm);
}

.s-card--subtle {
  background: var(--sg-bg-subtle);
  border: 1px solid var(--sg-border-subtle);
}

.s-card--forest {
  background:
    radial-gradient(120% 100% at 92% 0%, rgba(146, 206, 173, 0.24) 0%, transparent 55%),
    linear-gradient(155deg, #2B6248 0%, #1B4230 100%);
  color: #F4F7F3;
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.18),
    0 14px 32px -10px rgba(20, 52, 37, 0.42);
}

.s-card--amber {
  background:
    radial-gradient(100% 120% at 100% 0%, rgba(198, 134, 66, 0.14) 0%, transparent 60%),
    var(--sg-bg-surface);
  border: 1px solid var(--sg-amber-border);
  box-shadow:
    inset 0 1px 0 var(--sg-rim-light),
    var(--sg-shadow-sm);
}

.s-card.is-hoverable:hover {
  transform: translateY(-2px);
  border-color: var(--sg-border-default);
  box-shadow:
    inset 0 1px 0 var(--sg-rim-light),
    var(--sg-shadow-md);
}
.s-card--forest.is-hoverable:hover {
  border-color: rgba(255, 252, 244, 0.22);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.22),
    0 20px 38px -10px rgba(24, 52, 34, 0.52);
}

/* Padding */
.s-card--pad-none { padding: 0; }
.s-card--pad-sm { padding: 14px 16px; }
.s-card--pad-md { padding: 20px 22px; }
.s-card--pad-lg { padding: 26px 28px; }

.s-card__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}

.s-card__title {
  margin: 0;
  font-size: 15px;
  font-weight: 650;
  letter-spacing: -0.015em;
  line-height: 1.35;
}

.s-card__subtitle {
  margin: 3px 0 0;
  font-size: 12.5px;
  color: var(--sg-text-tertiary);
}

.s-card--forest .s-card__subtitle {
  color: rgba(246, 242, 232, 0.72);
}

.s-card__footer {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--sg-border-subtle);
}
</style>
