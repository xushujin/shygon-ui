<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import AdminShell, { type NavMenuGroup, type NavLeaf } from '@/layout/AdminShell.vue'
import DashboardView from '@/views/DashboardView.vue'
import ChartsView from '@/views/ChartsView.vue'
import ComponentsView from '@/views/ComponentsView.vue'
import DataTableView from '@/views/DataTableView.vue'
import FormStudioView from '@/views/FormStudioView.vue'
import TokensView from '@/views/TokensView.vue'
import LoginView, { type AuthUser } from '@/views/LoginView.vue'
import {
  SToastContainer,
  SNotificationContainer,
  SCommandPalette,
  SBackTop,
  SThemeCustomizer,
  STour,
  SModal,
  SButton,
} from '@/components'
import type { CommandAction } from '@/components/SCommandPalette.vue'
import type { WorkspaceTab } from '@/components/SPageTabs.vue'
import { useTheme } from '@/composables/useTheme'
import { useToast } from '@/composables/useToast'

const STORAGE_KEY = 'shygon-admin-menu-order-v1'

const createDefaultMenus = (): NavMenuGroup[] => [
  {
    id: 'g-workspace',
    label: '工作台与分析',
    icon: 'dashboard',
    children: [
      { id: 'dashboard', label: '暖意概览', en: 'Dashboard', icon: 'dashboard', affix: true },
      { id: 'charts', label: '数据图表中心', en: 'Charts & Viz', icon: 'sparkles', badge: '8' },
    ],
  },
  {
    id: 'g-business',
    label: '业务示范页',
    icon: 'table',
    children: [
      { id: 'table', label: '数据管理表格', en: 'Data Table', icon: 'table' },
      { id: 'form', label: '表单工作台', en: 'Form Studio', icon: 'sliders' },
    ],
  },
  {
    id: 'g-design',
    label: '设计系统',
    icon: 'palette',
    children: [
      { id: 'components', label: '组件全景库', en: 'Components', icon: 'layers', badge: '72' },
      { id: 'tokens', label: '设计规范板', en: 'Tokens', icon: 'palette' },
    ],
  },
]

const loadSavedMenus = (): NavMenuGroup[] => {
  const defaults = createDefaultMenus()
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaults
    const saved = JSON.parse(raw) as { id: string; children: string[] }[]
    const groupMap = new Map(defaults.map((g) => [g.id, g]))
    const rebuilt: NavMenuGroup[] = []

    for (const s of saved) {
      const base = groupMap.get(s.id)
      if (!base) continue
      // Only reorder children that belong to this directory itself
      const ownMap = new Map(base.children.map((c) => [c.id, c]))
      const children: NavLeaf[] = []
      for (const cid of s.children) {
        const leaf = ownMap.get(cid)
        if (leaf) {
          children.push({ ...leaf })
          ownMap.delete(cid)
        }
      }
      ownMap.forEach((leaf) => children.push({ ...leaf }))
      rebuilt.push({ id: base.id, label: base.label, icon: base.icon, children })
      groupMap.delete(s.id)
    }
    groupMap.forEach((g) => rebuilt.push(g))
    return rebuilt.length ? rebuilt : defaults
  } catch {
    return defaults
  }
}

const menuGroups = ref<NavMenuGroup[]>(loadSavedMenus())

const persistMenus = () => {
  try {
    const payload = menuGroups.value.map((g) => ({
      id: g.id,
      children: g.children.map((c) => c.id),
    }))
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  } catch {
    // ignore storage errors
  }
}

const allLeaves = computed<NavLeaf[]>(() => menuGroups.value.flatMap((g) => g.children))
const findLeaf = (id: string) => allLeaves.value.find((l) => l.id === id)

const activeView = ref('dashboard')
const pageTransition = ref('s-slide-left')
const openedTabs = ref<WorkspaceTab[]>([
  { id: 'dashboard', label: '暖意概览', icon: 'dashboard', affix: true },
  { id: 'charts', label: '数据图表中心', icon: 'sparkles' },
  { id: 'components', label: '组件全景库', icon: 'layers' },
])
const refreshSeed = ref<Record<string, number>>({})

watch(activeView, (next, prev) => {
  const nIdx = openedTabs.value.findIndex((t) => t.id === next)
  const pIdx = openedTabs.value.findIndex((t) => t.id === prev)
  pageTransition.value = nIdx >= pIdx ? 's-slide-left' : 's-slide-right'
})

const cmdOpen = ref(false)
const tuneOpen = ref(false)
const tourOpen = ref(false)
const logoutConfirmOpen = ref(false)

const AUTH_KEY = 'shygon-admin-auth'
const loadAuth = () => {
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
const isLoggedIn = ref(loadAuth())
const currentUser = ref<AuthUser>({
  name: '林栖',
  role: '设计系统负责人',
  email: 'linqi@shygon.design',
  tone: 'tea',
})

const handleLoginSuccess = (user: AuthUser) => {
  currentUser.value = user
  isLoggedIn.value = true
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
  push({
    title: user.provider ? `已通过${user.provider}授权登录` : `欢迎回来，${user.name}`,
    description: `${user.role}${user.remember ? ' · 已开启 7 天免登录' : ' · 仅本次会话有效'}`,
    tone: 'success',
  })
}

const confirmLogout = () => {
  logoutConfirmOpen.value = false
  isLoggedIn.value = false
  try {
    window.sessionStorage.setItem(AUTH_KEY, 'logged-out')
    window.localStorage.removeItem(AUTH_KEY)
  } catch {
    // ignore
  }
  push({
    title: '已安全退出登录',
    description: '您的主题偏好与菜单次序仍为您妥善保留。',
    tone: 'info',
  })
}

const { theme, toggleTheme } = useTheme()
const { push } = useToast()

// ── Menu Reordering Actions (within own level/directory only) ─────────────
const reorderGroup = (fromId: string, toId: string, position: 'before' | 'after') => {
  const list = [...menuGroups.value]
  const fromIdx = list.findIndex((g) => g.id === fromId)
  if (fromIdx < 0) return
  const [moved] = list.splice(fromIdx, 1)
  const toIdx = list.findIndex((g) => g.id === toId)
  if (toIdx < 0) return
  list.splice(position === 'after' ? toIdx + 1 : toIdx, 0, moved)
  menuGroups.value = list
  persistMenus()
}

const reorderChild = (payload: {
  groupId: string
  fromChildId: string
  toChildId: string
  position: 'before' | 'after'
}) => {
  const list = menuGroups.value.map((g) => ({ ...g, children: [...g.children] }))
  const grp = list.find((g) => g.id === payload.groupId)
  if (!grp) return
  const fromIdx = grp.children.findIndex((c) => c.id === payload.fromChildId)
  if (fromIdx < 0) return
  const [moved] = grp.children.splice(fromIdx, 1)
  const toIdx = grp.children.findIndex((c) => c.id === payload.toChildId)
  if (toIdx < 0) return
  grp.children.splice(payload.position === 'after' ? toIdx + 1 : toIdx, 0, moved)
  menuGroups.value = list
  persistMenus()
}

// ── Multi-Tab Actions ──────────────────────────────────────────────────────
const openView = (id: string) => {
  const leaf = findLeaf(id)
  if (leaf && !openedTabs.value.some((t) => t.id === id)) {
    openedTabs.value.push({
      id: leaf.id,
      label: leaf.label,
      icon: leaf.icon,
      affix: leaf.affix,
    })
  }
  activeView.value = id
}

const closeTab = (id: string) => {
  const idx = openedTabs.value.findIndex((t) => t.id === id)
  if (idx < 0 || openedTabs.value[idx].affix) return
  openedTabs.value.splice(idx, 1)
  if (activeView.value === id) {
    const fallback = openedTabs.value[Math.max(0, idx - 1)]
    activeView.value = fallback?.id ?? 'dashboard'
  }
}

const reorderTab = (fromId: string, toId: string) => {
  const list = [...openedTabs.value]
  const fromIdx = list.findIndex((t) => t.id === fromId)
  const toIdx = list.findIndex((t) => t.id === toId)
  if (fromIdx < 0 || toIdx < 0 || list[fromIdx].affix || list[toIdx].affix) return
  const [moved] = list.splice(fromIdx, 1)
  list.splice(toIdx, 0, moved)
  openedTabs.value = list
}

const refreshTab = (id: string) => {
  refreshSeed.value[id] = (refreshSeed.value[id] ?? 0) + 1
  const leaf = findLeaf(id)
  push({
    title: `已刷新「${leaf?.label ?? id}」`,
    description: '当前标签页组件状态已重新挂载。',
    tone: 'primary',
    duration: 2000,
  })
}

const closeOthers = (id: string) => {
  openedTabs.value = openedTabs.value.filter((t) => t.affix || t.id === id)
  activeView.value = id
}

const closeRight = (id: string) => {
  const idx = openedTabs.value.findIndex((t) => t.id === id)
  if (idx < 0) return
  openedTabs.value = openedTabs.value.filter((t, i) => t.affix || i <= idx)
  if (!openedTabs.value.some((t) => t.id === activeView.value)) {
    activeView.value = id
  }
}

const closeAll = () => {
  openedTabs.value = openedTabs.value.filter((t) => t.affix)
  activeView.value = openedTabs.value[0]?.id ?? 'dashboard'
}

const tourSteps = [
  {
    selector: '[data-tour="sidebar"]',
    title: '可拖拽排序的二级侧边栏',
    description: '支持折叠/展开，悬停菜单即可直接拖拽调整同级目录与当前目录下子菜单的次序。',
  },
  {
    selector: '[data-tour="cmd"]',
    title: '⌘K 全局指令面板',
    description: '随时按下 ⌘K 快速跳转页面、打开调音台或进入菜单排序模式。',
  },
  {
    selector: '[data-tour="tune"]',
    title: '实时设计系统调音台',
    description: '实时切换 4 套温暖主色、3 档同心圆角与 2.4% 亚麻纸纹，全部 72 枚 Web 组件瞬时联动。',
  },
  {
    selector: '[data-tour="theme"]',
    title: '晨露亚麻 ↔ 暮林松烟',
    description: '一键平滑过渡亮/暖暗双主题，多标签栏与 8 套数据图表同步校准。',
  },
]

const commandActions = computed<CommandAction[]>(() => [
  ...allLeaves.value.map((n) => ({
    id: `nav-${n.id}`,
    label: `打开「${n.label}」`,
    hint: `切换或新建 ${n.en} 标签页`,
    group: '页面与标签',
    icon: n.icon,
    run: () => openView(n.id),
  })),
  {
    id: 'open-tune',
    label: '打开实时设计系统调音台',
    hint: '实时切换品牌主色、圆角与亚麻纸纹',
    group: '外观主题',
    icon: 'sliders',
    run: () => (tuneOpen.value = true),
  },
  {
    id: 'start-tour',
    label: '开启聚光灯漫游指引 (STour)',
    hint: '4 步了解侧栏二级菜单、多标签栏与调音台',
    group: '交互体验',
    icon: 'compass',
    run: () => (tourOpen.value = true),
  },
  {
    id: 'toggle-theme',
    label: theme.value === 'light' ? '切换至暮林松烟 (暗色模式)' : '切换至晨露亚麻 (浅色模式)',
    hint: '全局语义 Token 实时过渡',
    group: '外观主题',
    icon: theme.value === 'light' ? 'moon' : 'sun',
    run: () => {
      toggleTheme()
      push({
        title: theme.value === 'dark' ? '已切换至暮林松烟' : '已切换至晨露亚麻',
        description: '所有表面高光与暖调阴影已自动校准。',
        tone: 'primary',
      })
    },
  },
  {
    id: 'logout',
    label: '退出登录',
    hint: '安全登出当前账号并返回登录页',
    group: '账号安全',
    icon: 'log-out',
    run: () => (logoutConfirmOpen.value = true),
  },
])
</script>

<template>
  <Transition name="sg-page" mode="out-in">
    <LoginView v-if="!isLoggedIn" key="login" @success="handleLoginSuccess" />

    <div v-else key="workbench">
      <AdminShell
        :menu-groups="menuGroups"
        :active-view="activeView"
        :tabs="openedTabs"
        :user="currentUser"
        @update:active-view="openView"
        @open-command="cmdOpen = true"
        @open-customizer="tuneOpen = true"
        @start-tour="tourOpen = true"
        @logout="logoutConfirmOpen = true"
        @close-tab="closeTab"
        @refresh-tab="refreshTab"
        @close-others="closeOthers"
        @close-right="closeRight"
        @close-all="closeAll"
        @reorder-tab="reorderTab"
        @reorder-group="reorderGroup"
        @reorder-child="reorderChild"
      >
        <Transition :name="pageTransition" mode="out-in">
          <KeepAlive>
            <DashboardView
              v-if="activeView === 'dashboard'"
              :key="`dashboard-${refreshSeed.dashboard ?? 0}`"
              @navigate="openView"
            />
            <ChartsView
              v-else-if="activeView === 'charts'"
              :key="`charts-${refreshSeed.charts ?? 0}`"
            />
            <ComponentsView
              v-else-if="activeView === 'components'"
              :key="`components-${refreshSeed.components ?? 0}`"
              @open-customizer="tuneOpen = true"
              @start-tour="tourOpen = true"
            />
            <DataTableView
              v-else-if="activeView === 'table'"
              :key="`table-${refreshSeed.table ?? 0}`"
            />
            <FormStudioView
              v-else-if="activeView === 'form'"
              :key="`form-${refreshSeed.form ?? 0}`"
            />
            <TokensView v-else :key="`tokens-${refreshSeed.tokens ?? 0}`" />
          </KeepAlive>
        </Transition>
      </AdminShell>

      <SCommandPalette v-model="cmdOpen" :actions="commandActions" />
      <SThemeCustomizer v-model="tuneOpen" />
      <STour v-model="tourOpen" :steps="tourSteps" />
      <SBackTop />

      <SModal
        v-model="logoutConfirmOpen"
        title="确认退出当前账号？"
        :subtitle="`当前登录：${currentUser.name} (${currentUser.email})`"
        width="420px"
      >
        <p style="margin: 0; line-height: 1.7">
          退出后将安全返回 Shygon 登录页。您已调整的侧栏宽度、菜单顺序与主题偏好均会本地保留。
        </p>
        <template #footer>
          <SButton variant="ghost" @click="logoutConfirmOpen = false">取消</SButton>
          <SButton variant="danger" icon="log-out" @click="confirmLogout">确认退出</SButton>
        </template>
      </SModal>
    </div>
  </Transition>

  <SToastContainer />
  <SNotificationContainer />
</template>

<style>
.s-slide-left-enter-active,
.s-slide-right-enter-active {
  transition:
    opacity 240ms var(--sg-ease-out-expo),
    transform 300ms var(--sg-ease-out-expo);
}
.s-slide-left-leave-active,
.s-slide-right-leave-active {
  transition:
    opacity 140ms var(--sg-ease-tactile),
    transform 160ms var(--sg-ease-tactile);
}
.s-slide-left-enter-from {
  opacity: 0;
  transform: translateX(20px);
}
.s-slide-left-leave-to {
  opacity: 0;
  transform: translateX(-12px);
}
.s-slide-right-enter-from {
  opacity: 0;
  transform: translateX(-20px);
}
.s-slide-right-leave-to {
  opacity: 0;
  transform: translateX(12px);
}
</style>
