<script setup lang="ts">
import { ref } from 'vue'
import {
  SmCard,
  SmButton,
  SmTag,
  SmProgressRing,
  SmLikeButton,
  SmAreaChart,
  SmSparkline,
  SmIcon,
} from '@/components'
import type { MobileIconName } from '@/components/SmIcon.vue'
import { useMobileToast } from '@/composables/useMobileToast'

const emit = defineEmits<{
  openQuickSheet: []
  switchTab: [tab: string]
  openCharts: []
}>()

const { show } = useMobileToast()

const focusScore = ref(86)
const boostFocus = () => {
  focusScore.value = focusScore.value >= 100 ? 64 : Math.min(100, focusScore.value + 7)
  show(`专注节奏更新至 ${focusScore.value}%`, 'forest')
}

const quickActions: { label: string; icon: MobileIconName; tone: string; run: () => void }[] = [
  { label: '数据图表', icon: 'sparkles', tone: 'primary', run: () => emit('openCharts') },
  { label: '体验组件', icon: 'grid', tone: 'amber', run: () => emit('switchTab', 'components') },
  { label: '发现精选', icon: 'compass', tone: 'mist', run: () => emit('switchTab', 'explore') },
  { label: '新建灵感', icon: 'feather', tone: 'moss', run: () => emit('openQuickSheet') },
]

const weeklyTrend = [
  { label: '周一', value: 64 },
  { label: '周二', value: 78 },
  { label: '周三', value: 72 },
  { label: '周四', value: 91 },
  { label: '周五', value: 108 },
  { label: '周六', value: 99 },
  { label: '周日', value: 124 },
]

const notes = ref([
  {
    id: 1,
    tag: '扁平化 2.0',
    tone: 'primary' as const,
    title: '让光影留在 1px 的内沿里',
    desc: '在亚麻浅沙表面加入极克制的顶部高光与暖橄榄柔影，既轻盈又有陶瓷温润触感。',
    time: '12 分钟前',
    liked: true,
    likes: 48,
  },
  {
    id: 2,
    tag: '微动效细节',
    tone: 'amber' as const,
    title: '点赞按钮的自然茶芽粒子',
    desc: '轻点右侧爱心，体验 6 枚陶土红与暖茶绿微粒的有机弹簧绽放。',
    time: '1 小时前',
    liked: false,
    likes: 31,
  },
])
</script>

<template>
  <div class="m-home">
    <!-- Top Greeting -->
    <header class="m-home__top sg-stagger-in" style="--sg-index: 0">
      <div>
        <span class="m-home__hello">12 月 14 日 · 晴暖</span>
        <h1 class="m-home__title">林间午安，<span class="m-serif">Shygon</span></h1>
      </div>
      <button
        type="button"
        class="m-bell"
        aria-label="通知"
        @click="show('暂无未读提醒，保持今日静谧节奏', 'forest')"
      >
        <SmIcon name="bell" :size="19" />
        <span class="m-bell__dot" />
      </button>
    </header>

    <!-- Signature Warm Tea Forest Hero Card -->
    <SmCard variant="forest" padding="md" pressable class="m-hero sg-stagger-in" style="--sg-index: 1" @click="boostFocus">
      <div class="m-hero__row">
        <div class="m-hero__left">
          <span class="m-hero__chip">
            <SmIcon name="leaf-seal" :size="14" />
            暖茶节奏 · 点击推进
          </span>
          <h2>今日轻盈专注环</h2>
          <p>已完成 4 项跨端微交互打磨，距今日目标仅差一步。</p>
        </div>
        <SmProgressRing :value="focusScore" :size="80" :stroke="6.5" on-dark label="达成" />
      </div>
    </SmCard>

    <!-- 4-Column Quick Action Squircles -->
    <section class="m-quick sg-stagger-in" style="--sg-index: 2">
      <button
        v-for="item in quickActions"
        :key="item.label"
        type="button"
        class="m-quick__btn"
        @click="item.run()"
      >
        <span class="m-quick__icon" :class="`is-${item.tone}`">
          <SmIcon :name="item.icon" :size="20" />
        </span>
        <span>{{ item.label }}</span>
      </button>
    </section>

    <!-- Two Mini Sparkline KPI Cards -->
    <section class="m-kpi-2 sg-stagger-in" style="--sg-index: 3">
      <SmCard padding="sm" pressable @click="emit('openCharts')">
        <span class="m-kpi__lbl">周活跃用户</span>
        <div class="m-kpi__row">
          <strong class="sg-num">12.8k</strong>
          <SmSparkline :data="[42, 51, 49, 64, 72, 80, 94]" :width="64" :height="24" />
        </div>
      </SmCard>
      <SmCard padding="sm" pressable @click="emit('openCharts')">
        <span class="m-kpi__lbl">自然留存率</span>
        <div class="m-kpi__row">
          <strong class="sg-num">94.6%</strong>
          <SmSparkline
            :data="[82, 85, 84, 88, 91, 93, 95]"
            color="var(--sg-amber-500)"
            :width="64"
            :height="24"
          />
        </div>
      </SmCard>
    </section>

    <!-- Tactile Mobile Chart Card right on Home -->
    <SmCard padding="md" class="sg-stagger-in" style="--sg-index: 4">
      <SmAreaChart :data="weeklyTrend" title="本周体验活力曲线" unit=" 分" />
      <div class="m-chart-more">
        <button type="button" class="m-link" @click="emit('openCharts')">
          查看全部 8 套移动端图表 →
        </button>
      </div>
    </SmCard>

    <!-- Warm Feed Cards -->
    <section class="m-sec sg-stagger-in" style="--sg-index: 5">
      <div class="m-sec__head">
        <h3>手记与设计细节</h3>
        <button type="button" class="m-link" @click="emit('switchTab', 'explore')">全部</button>
      </div>

      <div class="m-feed">
        <SmCard v-for="n in notes" :key="n.id" padding="md" pressable>
          <div class="feed-top">
            <SmTag :tone="n.tone">{{ n.tag }}</SmTag>
            <span class="feed-time">{{ n.time }}</span>
          </div>
          <h4 class="feed-title">{{ n.title }}</h4>
          <p class="feed-desc">{{ n.desc }}</p>
          <div class="feed-foot">
            <span class="feed-author">Shygon Studio</span>
            <SmLikeButton v-model="n.liked" :count="n.likes" />
          </div>
        </SmCard>
      </div>
    </section>

    <!-- Quick Action CTA -->
    <div class="sg-stagger-in" style="--sg-index: 4">
      <SmButton variant="secondary" block icon="plus" @click="emit('openQuickSheet')">
        拉起底部弹性抽屉 (SmSheet)
      </SmButton>
    </div>
  </div>
</template>

<style scoped>
.m-home {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.m-home__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.m-home__hello {
  font-size: 12px;
  color: var(--sg-text-tertiary);
}

.m-home__title {
  margin: 2px 0 0;
  font-size: 23px;
  font-weight: 750;
  letter-spacing: -0.025em;
}

.m-serif {
  font-family: var(--sg-font-serif);
  font-style: italic;
  font-weight: 400;
  font-size: 27px;
  color: var(--sg-primary-500);
}

.m-bell {
  position: relative;
  width: 42px;
  height: 42px;
  border-radius: 15px;
  border: 1px solid var(--sg-border-subtle);
  background: var(--sg-bg-elevated);
  color: var(--sg-text-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  cursor: pointer;
}
.m-bell:active {
  transform: scale(0.94);
}
.m-bell__dot {
  position: absolute;
  top: 9px;
  right: 10px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--sg-clay-500);
  border: 1.5px solid var(--sg-bg-elevated);
}

.m-hero__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}

.m-hero__chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 600;
  padding: 4px 9px;
  border-radius: var(--sg-radius-pill);
  background: rgba(255, 252, 244, 0.14);
  margin-bottom: 9px;
}

.m-hero__left h2 {
  margin: 0 0 5px;
  font-size: 17px;
  font-weight: 700;
}

.m-hero__left p {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  color: rgba(246, 242, 232, 0.78);
}

.m-quick {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.m-quick__btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 7px;
  padding: 12px 6px;
  border-radius: 18px;
  border: 1px solid var(--sg-border-subtle);
  background: var(--sg-surface-grad);
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 11.5px;
  font-weight: 600;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-sm);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: transform 160ms var(--sg-ease-spring);
}
.m-quick__btn:active {
  transform: scale(0.94);
}

.m-quick__icon {
  width: 38px;
  height: 38px;
  border-radius: 13px;
  border: 1px solid transparent;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 1px 0 var(--sg-rim-tint), var(--sg-shadow-xs);
}
.m-quick__icon.is-primary { background: var(--sg-soft-grad); color: var(--sg-primary-600); border-color: rgba(60, 115, 81, 0.18); }
.m-quick__icon.is-amber { background: var(--sg-amber-grad); color: var(--sg-amber-600); border-color: var(--sg-amber-border); }
.m-quick__icon.is-mist { background: var(--sg-mist-soft); color: var(--sg-mist-600); border-color: var(--sg-mist-border); }
.m-quick__icon.is-moss { background: var(--sg-moss-soft); color: var(--sg-moss-600); border-color: var(--sg-moss-border); }

.m-kpi-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.m-kpi__lbl {
  display: block;
  font-size: 11px;
  font-weight: 600;
  color: var(--sg-text-tertiary);
  margin-bottom: 6px;
}
.m-kpi__row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 6px;
}
.m-kpi__row strong {
  font-size: 17px;
  font-weight: 750;
  line-height: 1;
}
.m-chart-more {
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--sg-border-subtle);
  text-align: right;
}

.m-sec__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.m-sec__head h3 {
  margin: 0;
  font-size: 15.5px;
  font-weight: 700;
}

.m-link {
  border: none;
  background: transparent;
  color: var(--sg-primary-600);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.m-feed {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.feed-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 9px;
}

.feed-time {
  font-size: 11.5px;
  color: var(--sg-text-tertiary);
}

.feed-title {
  margin: 0 0 5px;
  font-size: 15px;
  font-weight: 700;
}

.feed-desc {
  margin: 0 0 13px;
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--sg-text-secondary);
}

.feed-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.feed-author {
  font-size: 12px;
  color: var(--sg-text-tertiary);
}
</style>
