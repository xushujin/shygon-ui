<script setup lang="ts">
import { computed } from 'vue'
import SmIcon, { type MobileIconName } from './SmIcon.vue'
import { resolveOverlayTarget } from '../utils/install'
import { useScrollLock } from '../utils/scrollLock'

const open = defineModel<boolean>({ default: false })
useScrollLock(open)
const props = defineProps<{ teleport?: string | HTMLElement }>()
const teleportTarget = computed(() => resolveOverlayTarget(props.teleport))
const emit = defineEmits<{ select: [name: string] }>()

const channels: { name: string; icon: MobileIconName; tone: string }[] = [
  { name: '微信好友', icon: 'share', tone: 'primary' },
  { name: '灵感海报', icon: 'sparkles', tone: 'amber' },
  { name: '复制链接', icon: 'layers', tone: 'mist' },
  { name: '加入收藏', icon: 'bookmark', tone: 'moss' },
  { name: '发送邮件', icon: 'feather', tone: 'clay' },
]

const pick = (name: string) => {
  open.value = false
  emit('select', name)
}
</script>

<template>
  <Teleport :to="teleportTarget">
    <Transition name="sg-fade">
      <div v-if="open" class="sm-sh-mask" @click.self="open = false">
        <Transition name="sg-sheet-up" appear>
          <div class="sm-sh">
            <div class="sm-sh__title">分享这份温暖设计</div>
            <div class="sm-sh__row">
              <button
                v-for="c in channels"
                :key="c.name"
                type="button"
                class="sm-sh__item"
                @click="pick(c.name)"
              >
                <span class="sm-sh__tile" :class="`is-${c.tone}`">
                  <SmIcon :name="c.icon" :size="21" />
                </span>
                <span>{{ c.name }}</span>
              </button>
            </div>
            <button type="button" class="sm-sh__cancel" @click="open = false">取消</button>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.sm-sh-mask {
  position: absolute;
  inset: 0;
  pointer-events: auto;
  z-index: 78;
  background: var(--sg-bg-overlay);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: flex-end;
}

.sm-sh {
  width: 100%;
  padding: 16px 16px max(18px, env(safe-area-inset-bottom));
  border-radius: 26px 26px 0 0;
  background: var(--sg-bg-elevated);
  border-top: 1px solid var(--sg-border-default);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), 0 -14px 36px rgba(20, 24, 18, 0.24);
}

.sm-sh__title {
  text-align: center;
  font-size: 13px;
  font-weight: 650;
  color: var(--sg-text-tertiary);
  margin-bottom: 16px;
}

.sm-sh__row {
  display: flex;
  gap: 14px;
  overflow-x: auto;
  scrollbar-width: none;
  padding-bottom: 16px;
}
.sm-sh__row::-webkit-scrollbar { display: none; }

.sm-sh__item {
  flex: 0 0 64px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 7px;
  border: none;
  background: transparent;
  color: var(--sg-text-secondary);
  font-family: var(--sg-font-sans);
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
}
.sm-sh__item:active { transform: scale(0.92); }

.sm-sh__tile {
  width: 52px;
  height: 52px;
  border-radius: 17px;
  border: 1px solid transparent;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 1px 0 var(--sg-rim-tint), var(--sg-shadow-xs);
}
.sm-sh__tile.is-primary { background: var(--sg-soft-grad); color: var(--sg-primary-600); border-color: rgba(60, 115, 81, 0.18); }
.sm-sh__tile.is-amber { background: var(--sg-amber-grad); color: var(--sg-amber-600); border-color: var(--sg-amber-border); }
.sm-sh__tile.is-mist { background: var(--sg-mist-soft); color: var(--sg-mist-600); border-color: var(--sg-mist-border); }
.sm-sh__tile.is-moss { background: var(--sg-moss-soft); color: var(--sg-moss-600); border-color: var(--sg-moss-border); }
.sm-sh__tile.is-clay { background: var(--sg-clay-grad); color: var(--sg-clay-600); border-color: var(--sg-clay-border); }

.sm-sh__cancel {
  width: 100%;
  height: 46px;
  border-radius: 15px;
  border: 1px solid var(--sg-border-default);
  background: var(--sg-elevated-grad);
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 14.5px;
  font-weight: 650;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  cursor: pointer;
}
</style>
