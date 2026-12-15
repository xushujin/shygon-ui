<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  SmCard,
  SmCellGroup,
  SmCell,
  SmSwitch,
  SmTag,
  SmIcon,
  SmButton,
  SmDialog,
} from '@/components'
import { useTheme } from '@/composables/useTheme'
import { useMobileToast } from '@/composables/useMobileToast'

defineProps<{
  user?: { name: string; bio: string }
}>()

const emit = defineEmits<{
  logout: []
}>()

const { theme, setTheme } = useTheme()
const { show } = useMobileToast()
const logoutDialogOpen = ref(false)

const isDark = computed({
  get: () => theme.value === 'dark',
  set: (v: boolean) => {
    setTheme(v ? 'dark' : 'light')
    show(v ? '已切换至暮林松烟 (暗色)' : '已切换至晨露亚麻 (浅色)', 'forest')
  },
})

const hapticVisual = ref(true)
const quietMode = ref(false)
</script>

<template>
  <div class="m-prof">
    <!-- Identity Card -->
    <SmCard variant="amber" padding="md" class="sg-stagger-in" style="--sg-index: 0">
      <div class="id-top">
        <div class="id-avatar">{{ (user?.name ?? '林栖').slice(0, 1) }}</div>
        <div class="id-meta">
          <div class="id-name-row">
            <h2>{{ user?.name ?? '林栖' }}</h2>
            <SmTag tone="primary">Shygon Pro</SmTag>
          </div>
          <p class="id-bio">{{ user?.bio ?? 'Warm Tea Forest × Sage Linen' }}</p>
        </div>
      </div>

      <div class="id-stats">
        <div class="id-stat">
          <strong class="sg-num">128</strong>
          <span>设计收藏</span>
        </div>
        <div class="id-stat">
          <strong class="sg-num">56</strong>
          <span>移动端组件</span>
        </div>
        <div class="id-stat">
          <strong class="sg-num">98%</strong>
          <span>体验指数</span>
        </div>
      </div>
    </SmCard>

    <!-- Appearance Group -->
    <SmCellGroup title="视觉与主题氛围" class="sg-stagger-in" style="--sg-index: 1">
      <SmCell
        title="暮林松烟暗色模式"
        subtitle="实时切换浅色亚麻与深松木炭"
        :icon="isDark ? 'moon' : 'sun'"
        icon-tone="primary"
      >
        <template #right>
          <SmSwitch v-model="isDark" />
        </template>
      </SmCell>
      <SmCell
        title="微动效触感反馈"
        subtitle="开启按钮按压缩放与粒子绽放"
        icon="sparkles"
        icon-tone="amber"
      >
        <template #right>
          <SmSwitch v-model="hapticVisual" />
        </template>
      </SmCell>
      <SmCell
        title="晚间静谧免打扰"
        subtitle="22:00 后自动收敛非核心通知"
        icon="clock"
        icon-tone="mist"
      >
        <template #right>
          <SmSwitch v-model="quietMode" />
        </template>
      </SmCell>
    </SmCellGroup>

    <!-- System Group -->
    <SmCellGroup title="Shygon 设计体系" class="sg-stagger-in" style="--sg-index: 2">
      <SmCell
        title="跨端共享 Design Tokens"
        value="@shygon/tokens"
        icon="layers"
        icon-tone="moss"
        chevron
        @click="show('与 shygon-admin-ui 共用同一套色彩与动效 Token', 'forest')"
      />
      <SmCell
        title="无障碍与对比度校验"
        value="WCAG AA"
        icon="shield"
        icon-tone="primary"
        chevron
        @click="show('文本与交互对比度均通过 AA 校验', 'forest')"
      />
    </SmCellGroup>

    <div class="sg-stagger-in" style="--sg-index: 3">
      <SmButton variant="danger" block icon="log-out" @click="logoutDialogOpen = true">
        退出当前账号
      </SmButton>
    </div>

    <div class="prof-foot sg-stagger-in" style="--sg-index: 4">
      <SmIcon name="leaf-seal" :size="16" />
      <span>Shygon Mobile UI · v1.0.0</span>
    </div>

    <SmDialog
      v-model="logoutDialogOpen"
      title="确认退出登录？"
      message="退出后将返回移动端登录页，您的主题偏好设置将为您保留。"
      confirm-text="确认退出"
      @confirm="emit('logout')"
    />
  </div>
</template>

<style scoped>
.m-prof {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.id-top {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 16px;
}

.id-avatar {
  width: 56px;
  height: 56px;
  border-radius: 20px;
  background: var(--sg-primary-gradient);
  color: var(--sg-text-on-primary);
  font-size: 21px;
  font-weight: 750;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 1px 0 var(--sg-rim-primary), var(--sg-shadow-primary);
}

.id-name-row {
  display: flex;
  align-items: center;
  gap: 8px;
}
.id-name-row h2 {
  margin: 0;
  font-size: 19px;
  font-weight: 750;
}

.id-bio {
  margin: 4px 0 0;
  font-family: var(--sg-font-serif);
  font-style: italic;
  font-size: 15px;
  color: var(--sg-text-secondary);
}

.id-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  padding-top: 14px;
  border-top: 1px solid var(--sg-border-subtle);
}

.id-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.id-stat strong {
  font-size: 18px;
  font-weight: 750;
}
.id-stat span {
  font-size: 11px;
  color: var(--sg-text-tertiary);
}

.prof-foot {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 6px 0 8px;
  font-size: 12px;
  color: var(--sg-text-tertiary);
}
</style>
