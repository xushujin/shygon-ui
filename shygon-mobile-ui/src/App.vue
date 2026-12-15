<script setup lang="ts">
import { ref, watch, onUnmounted } from 'vue'
import { SmTabBar, SmToast, SmSheet, SmButton, SmIcon, SmTag, SmBackTop } from '@/components'
import type { MobileTab } from '@/components/SmTabBar.vue'
import HomeView from '@/views/HomeView.vue'
import ExploreView from '@/views/ExploreView.vue'
import ComponentsView from '@/views/ComponentsView.vue'
import ProfileView from '@/views/ProfileView.vue'
import LoginView from '@/views/LoginView.vue'
import { useTheme } from '@/composables/useTheme'
import { useMobileToast } from '@/composables/useMobileToast'

const AUTH_KEY = 'shygon-mobile-auth'
const loadMobileAuth = () => {
  try {
    const persisted = window.localStorage.getItem(AUTH_KEY)
    if (persisted) {
      const parsed = JSON.parse(persisted) as { exp: number }
      if (parsed.exp > Date.now()) return true
      window.localStorage.removeItem(AUTH_KEY)
    }
    return window.sessionStorage.getItem(AUTH_KEY) !== 'logged-out'
  } catch {
    return true
  }
}

const isLoggedIn = ref(loadMobileAuth())
const mobileUser = ref({
  name: '林栖',
  bio: 'Warm Tea Forest × Sage Linen',
})
const activeTab = ref('home')
const compCategory = ref('basic')
const quickSheetOpen = ref(false)
const quickNote = ref('')
const fullScreenMode = ref(false)
const tabBarHidden = ref(false)
const scrollTop = ref(0)
const viewportRef = ref<HTMLElement | null>(null)
let scrollIdleTimer: number | null = null
let suppressHideUntil = 0

const onViewportScroll = () => {
  const el = viewportRef.value
  if (!el) return
  const y = el.scrollTop
  scrollTop.value = y

  // Ignore programmatic scroll resets during tab switching / rocket launch
  if (performance.now() < suppressHideUntil) {
    tabBarHidden.value = false
    return
  }

  // Hide tab bar ONLY while actively scrolling, auto-restore once scrolling stops
  if (y > 16) {
    tabBarHidden.value = true
    if (scrollIdleTimer) window.clearTimeout(scrollIdleTimer)
    scrollIdleTimer = window.setTimeout(() => {
      tabBarHidden.value = false
    }, 240)
  } else {
    if (scrollIdleTimer) window.clearTimeout(scrollIdleTimer)
    tabBarHidden.value = false
  }
}

const scrollToTop = () => {
  suppressHideUntil = performance.now() + 650
  if (scrollIdleTimer) window.clearTimeout(scrollIdleTimer)
  tabBarHidden.value = false
  viewportRef.value?.scrollTo({ top: 0, behavior: 'smooth' })
}

onUnmounted(() => {
  if (scrollIdleTimer) window.clearTimeout(scrollIdleTimer)
})

const { theme, toggleTheme } = useTheme()
const { show } = useMobileToast()

const tabs: MobileTab[] = [
  { id: 'home', label: '首页', icon: 'home' },
  { id: 'explore', label: '发现', icon: 'compass' },
  { id: 'components', label: '组件', icon: 'grid' },
  { id: 'profile', label: '我的', icon: 'user' },
]

const pageTransition = ref('sm-slide-left')
watch(activeTab, (next, prev) => {
  const nextIdx = tabs.findIndex((t) => t.id === next)
  const prevIdx = tabs.findIndex((t) => t.id === prev)
  pageTransition.value = nextIdx >= prevIdx ? 'sm-slide-left' : 'sm-slide-right'
  // Suppress scroll-hide during tab switch so tabbar slide + ripple + spin play cleanly
  suppressHideUntil = performance.now() + 520
  if (scrollIdleTimer) window.clearTimeout(scrollIdleTimer)
  tabBarHidden.value = false
  scrollTop.value = 0
  if (viewportRef.value) viewportRef.value.scrollTop = 0
})

const submitQuickNote = () => {
  quickSheetOpen.value = false
  show(quickNote.value.trim() ? `已记录灵感「${quickNote.value.trim()}」` : '已保存一条暖茶灵感草稿', 'forest')
  quickNote.value = ''
}

const handleMobileLogin = (user: {
  name: string
  bio: string
  remember?: boolean
  provider?: string
}) => {
  mobileUser.value = { name: user.name, bio: user.bio }
  isLoggedIn.value = true
  activeTab.value = 'home'
  tabBarHidden.value = false
  scrollTop.value = 0
  if (viewportRef.value) viewportRef.value.scrollTop = 0
  try {
    window.sessionStorage.setItem(AUTH_KEY, 'logged-in')
    if (user.remember) {
      window.localStorage.setItem(
        AUTH_KEY,
        JSON.stringify({ exp: Date.now() + 7 * 24 * 60 * 60 * 1000 }),
      )
    } else {
      window.localStorage.removeItem(AUTH_KEY)
    }
  } catch {
    // ignore
  }
  show(
    user.provider ? `已通过${user.provider}授权登录` : `欢迎回来，${user.name}`,
    'forest',
  )
}

const handleMobileLogout = () => {
  isLoggedIn.value = false
  tabBarHidden.value = false
  scrollTop.value = 0
  if (viewportRef.value) viewportRef.value.scrollTop = 0
  try {
    window.sessionStorage.setItem(AUTH_KEY, 'logged-out')
    window.localStorage.removeItem(AUTH_KEY)
  } catch {
    // ignore
  }
  show('已安全退出登录', 'amber')
}
</script>

<template>
  <div class="stage" :class="{ 'is-fullscreen': fullScreenMode }">
    <!-- Desktop Editorial Side Panel (hidden on real phones <= 720px) -->
    <aside v-if="!fullScreenMode" class="stage__aside">
      <div class="aside-brand">
        <span class="aside-seal">
          <SmIcon name="leaf-seal" :size="24" />
        </span>
        <div>
          <strong>Shygon Mobile UI</strong>
          <span>暖茶森绿 × 亚麻浅沙 · 扁平化 2.0</span>
        </div>
      </div>

      <h1 class="aside-headline">
        掌心间的<br />
        <span class="aside-serif">Warm Tactile</span> 质感
      </h1>
      <p class="aside-desc">
        专为移动端单手拇指热区打造的 Vue 3 组件体系：悬浮毛玻璃胶囊底栏、可拖拽阻尼底抽屉、弹性拉伸开关与自然微粒动效。在手机浏览器打开时自动全屏铺满。
      </p>

      <div class="aside-tags">
        <SmTag tone="primary">44px+ 触控热区</SmTag>
        <SmTag tone="amber">同心圆角几何</SmTag>
        <SmTag tone="moss">晨露 / 暮林双主题</SmTag>
      </div>

      <div class="aside-controls">
        <SmButton variant="primary" :icon="theme === 'light' ? 'moon' : 'sun'" @click="toggleTheme">
          切换为{{ theme === 'light' ? '暮林松烟 (暗色)' : '晨露亚麻 (浅色)' }}
        </SmButton>
        <SmButton variant="secondary" @click="fullScreenMode = true">
          纯移动视口预览
        </SmButton>
        <SmButton
          :variant="isLoggedIn ? 'danger' : 'soft'"
          :icon="isLoggedIn ? 'log-out' : 'sparkles'"
          @click="isLoggedIn ? handleMobileLogout() : handleMobileLogin(mobileUser)"
        >
          {{ isLoggedIn ? '预览登录页（退出）' : '快捷进入首页' }}
        </SmButton>
      </div>
    </aside>

    <!-- Tactile Phone Device Shell (Full-bleed on phones, Ceramic Bezel Frame on desktop) -->
    <div class="phone-shell">
      <button
        v-if="fullScreenMode"
        type="button"
        class="exit-full-btn"
        @click="fullScreenMode = false"
      >
        返回展台视图
      </button>

      <!-- Mock iOS Status Bar (visible inside desktop bezel) -->
      <div class="phone-status">
        <span class="sg-num">09:41</span>
        <span class="phone-island" />
        <span class="phone-signals">5G · 100%</span>
      </div>

      <!-- Scrollable App Viewport -->
      <main
        ref="viewportRef"
        class="phone-viewport"
        :class="{ 'is-auth': !isLoggedIn }"
        @scroll.passive="onViewportScroll"
      >
        <Transition :name="isLoggedIn ? pageTransition : 'sg-page'" mode="out-in">
          <LoginView v-if="!isLoggedIn" key="login" @success="handleMobileLogin" />
          <HomeView
            v-else-if="activeTab === 'home'"
            key="home"
            @open-quick-sheet="quickSheetOpen = true"
            @switch-tab="(t) => (activeTab = t)"
            @open-charts="
              compCategory = 'charts';
              activeTab = 'components'
            "
          />
          <ExploreView v-else-if="activeTab === 'explore'" key="explore" />
          <ComponentsView
            v-else-if="activeTab === 'components'"
            key="components"
            v-model:category="compCategory"
            @open-sheet="quickSheetOpen = true"
          />
          <ProfileView
            v-else
            key="profile"
            :user="mobileUser"
            @logout="handleMobileLogout"
          />
        </Transition>
      </main>

      <!-- Floating Organic Tab Bar (only shown when logged in; auto-hides while scrolling) -->
      <SmTabBar v-if="isLoggedIn" v-model="activeTab" :tabs="tabs" :hidden="tabBarHidden" />

      <!-- Overlay Host for Sheets / ActionSheets / Dialogs -->
      <div id="sm-overlay-host" class="sm-overlay-host" />

      <SmBackTop
        v-if="isLoggedIn"
        :visible="scrollTop > 80"
        :tab-bar-hidden="tabBarHidden"
        @launch="scrollToTop"
      />

      <!-- Floating Capsule Toast -->
      <SmToast />

      <!-- Spring Draggable Bottom Sheet -->
      <SmSheet
        v-model="quickSheetOpen"
        title="快速记录灵感"
        subtitle="可按住上方短横条向下拖动关闭"
      >
        <textarea
          v-model="quickNote"
          rows="3"
          class="sheet-textarea"
          placeholder="写下此刻关于温暖交互、细节或配色的想法…"
        />
        <div class="sheet-actions">
          <SmButton variant="secondary" block @click="quickSheetOpen = false">取消</SmButton>
          <SmButton variant="primary" block icon="check" @click="submitQuickNote">保存</SmButton>
        </div>
      </SmSheet>
    </div>
  </div>
</template>

<style scoped>
.stage {
  position: relative;
  z-index: 1;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 64px;
  padding: 28px 36px;
}

.stage__aside {
  max-width: 400px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.aside-brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.aside-seal {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  background: var(--sg-primary-gradient);
  color: var(--sg-text-on-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 1px 0 var(--sg-rim-primary), var(--sg-shadow-primary);
}

.aside-brand strong {
  display: block;
  font-size: 16px;
  font-weight: 750;
}
.aside-brand span {
  font-size: 12px;
  color: var(--sg-text-tertiary);
}

.aside-headline {
  margin: 4px 0 0;
  font-size: 36px;
  font-weight: 750;
  line-height: 1.18;
  letter-spacing: -0.03em;
}

.aside-serif {
  font-family: var(--sg-font-serif);
  font-style: italic;
  font-weight: 400;
  font-size: 42px;
  color: var(--sg-primary-500);
}

.aside-desc {
  margin: 0;
  font-size: 14px;
  line-height: 1.72;
  color: var(--sg-text-secondary);
}

.aside-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.aside-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 6px;
}

/* Desktop Tactile Phone Shell */
.phone-shell {
  position: relative;
  width: 390px;
  height: min(820px, calc(100vh - 48px));
  border-radius: 44px;
  background: var(--sg-bg-canvas);
  border: 8px solid var(--sg-bg-elevated);
  box-shadow:
    0 0 0 1px var(--sg-border-default),
    0 32px 72px -18px rgba(34, 30, 22, 0.28),
    0 10px 24px -8px rgba(34, 30, 22, 0.14);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}

.phone-status {
  height: 44px;
  padding: 0 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 700;
  color: var(--sg-text-primary);
  flex-shrink: 0;
}

.phone-island {
  width: 96px;
  height: 24px;
  border-radius: 999px;
  background: #1A1E18;
}

.phone-signals {
  font-size: 11px;
  color: var(--sg-text-secondary);
}

.phone-viewport {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 8px 16px 96px;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.phone-viewport.is-auth {
  padding-bottom: 24px;
}
.phone-viewport::-webkit-scrollbar {
  display: none;
}
.phone-shell :deep(*) {
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.phone-shell :deep(*::-webkit-scrollbar) {
  display: none;
}

.sm-overlay-host {
  position: absolute;
  inset: 0;
  z-index: 70;
  pointer-events: none;
}

/* Direction-aware mobile page transitions synced with SmTabBar */
.sm-slide-left-enter-active,
.sm-slide-right-enter-active {
  transition:
    opacity 240ms var(--sg-ease-out-expo),
    transform 280ms var(--sg-ease-out-expo);
}
.sm-slide-left-leave-active,
.sm-slide-right-leave-active {
  transition:
    opacity 140ms var(--sg-ease-tactile),
    transform 150ms var(--sg-ease-tactile);
}
.sm-slide-left-enter-from {
  opacity: 0;
  transform: translateX(22px);
}
.sm-slide-left-leave-to {
  opacity: 0;
  transform: translateX(-14px);
}
.sm-slide-right-enter-from {
  opacity: 0;
  transform: translateX(-22px);
}
.sm-slide-right-leave-to {
  opacity: 0;
  transform: translateX(14px);
}

.sheet-textarea {
  width: 100%;
  padding: 13px 14px;
  border-radius: 15px;
  border: 1px solid var(--sg-border-default);
  background: var(--sg-bg-surface);
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 14px;
  line-height: 1.55;
  resize: none;
  outline: none;
}
.sheet-textarea:focus {
  border-color: var(--sg-primary-500);
  box-shadow: 0 0 0 3px var(--sg-primary-ring);
}

.sheet-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 14px;
}

.exit-full-btn {
  position: fixed;
  top: 14px;
  right: 16px;
  z-index: 99;
  padding: 7px 13px;
  border-radius: 999px;
  border: 1px solid var(--sg-border-default);
  background: var(--sg-bg-elevated);
  color: var(--sg-text-primary);
  font-size: 12px;
  font-weight: 600;
  box-shadow: var(--sg-shadow-sm);
  cursor: pointer;
}

/* Fullscreen toggle or real mobile viewport */
.stage.is-fullscreen {
  padding: 0;
}
.stage.is-fullscreen .phone-shell {
  width: 100%;
  max-width: 480px;
  height: 100dvh;
  border-radius: 0;
  border: none;
  box-shadow: none;
}
.stage.is-fullscreen .phone-status {
  display: none;
}

@media (max-width: 920px) {
  .stage__aside {
    display: none;
  }
  .stage {
    padding: 0;
  }
  .phone-shell {
    width: 100%;
    height: 100dvh;
    border-radius: 0;
    border: none;
    box-shadow: none;
  }
  .phone-status {
    display: none;
  }
  .phone-viewport {
    padding-top: max(16px, env(safe-area-inset-top));
  }
}
</style>
