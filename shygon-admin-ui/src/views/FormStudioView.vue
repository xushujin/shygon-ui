<script setup lang="ts">
import { ref } from 'vue'
import { SCard, SButton, SBadge, SInput, SSwitch, SSegmented, SIcon } from '@/components'
import { useToast } from '@/composables/useToast'

const { push } = useToast()

const workspaceName = ref('Shygon 林间工作坊')
const domain = ref('studio.shygon.design')
const density = ref('comfortable')
const tier = ref<'tea' | 'amber' | 'forest'>('tea')
const enableGrain = ref(true)
const enableSpring = ref(true)
const enableDigest = ref(false)
const nameError = ref('')

const densityOptions = [
  { label: '舒展呼吸', value: 'spacious' },
  { label: '平衡标准', value: 'comfortable' },
  { label: '高效紧凑', value: 'compact' },
]

const tiers = [
  { id: 'tea' as const, name: '晨露亚麻', tag: '默认推荐', desc: '温和米沙画布配暖茶森绿，全天候舒适阅读' },
  { id: 'amber' as const, name: '暖杉琥珀', tag: '人文雅致', desc: '提高暖木琥珀权重，更适合内容与消费品牌' },
  { id: 'forest' as const, name: '深林静谧', tag: '专注沉浸', desc: '强化深苔绿焦点模块，适合数据运营工作台' },
]

const saveForm = () => {
  if (!workspaceName.value.trim()) {
    nameError.value = '工作空间名称不能为空'
    return
  }
  nameError.value = ''
  push({
    title: '工作空间配置已保存',
    description: `已为「${workspaceName.value}」应用 ${densityOptions.find((d) => d.value === density.value)?.label} 布局节奏。`,
    tone: 'success',
  })
}
</script>

<template>
  <div class="form-page">
    <header class="sg-stagger-in" style="--sg-index: 0">
      <SBadge tone="moss" size="sm">Form & Preferences</SBadge>
      <h1 class="form-page__title">精致表单与实时预览</h1>
      <p class="form-page__desc">
        右侧实时名片随表单输入与开关状态同步变化，体现细腻的视觉反馈与控件节奏。
      </p>
    </header>

    <div class="form-layout">
      <!-- Left Form -->
      <SCard
        title="空间基础与视觉偏好"
        subtitle="所有更改会即时反映至右侧实时卡片"
        padding="lg"
        class="sg-stagger-in"
        style="--sg-index: 1"
      >
        <form class="form-stack" @submit.prevent="saveForm">
          <div class="form-row-2">
            <SInput
              v-model="workspaceName"
              label="空间名称"
              icon="leaf-seal"
              clearable
              :error="nameError"
              placeholder="例如：Shygon 林间工作坊"
            />
            <SInput
              v-model="domain"
              label="访问域名"
              icon="compass"
              placeholder="studio.shygon.design"
            />
          </div>

          <div class="form-group">
            <label class="form-label">信息密度节奏</label>
            <SSegmented v-model="density" :options="densityOptions" block />
          </div>

          <div class="form-group">
            <label class="form-label">视觉温度倾向</label>
            <div class="tier-grid">
              <button
                v-for="item in tiers"
                :key="item.id"
                type="button"
                class="tier-card"
                :class="{ 'is-active': tier === item.id }"
                @click="tier = item.id"
              >
                <div class="tier-card__top">
                  <strong>{{ item.name }}</strong>
                  <span class="tier-card__check">
                    <SIcon v-if="tier === item.id" name="check" :size="12" :stroke-width="2.6" />
                  </span>
                </div>
                <span class="tier-card__tag">{{ item.tag }}</span>
                <p>{{ item.desc }}</p>
              </button>
            </div>
          </div>

          <div class="form-switches">
            <SSwitch
              v-model="enableGrain"
              label="启用 2.4% 亚麻纸纹微噪点"
              description="让纯色表面拥有接近美术纸张的温润呼吸感"
            />
            <SSwitch
              v-model="enableSpring"
              label="启用有机弹簧物理动效"
              description="控件按压、滑块与抽屉采用真实阻尼曲线"
            />
            <SSwitch
              v-model="enableDigest"
              label="每日晨间发送体验洞察摘要"
              description="上午 09:00 自动推送昨日双端交互指标"
            />
          </div>

          <div class="form-actions">
            <SButton
              variant="ghost"
              @click="
                workspaceName = 'Shygon 林间工作坊';
                domain = 'studio.shygon.design';
                density = 'comfortable';
                tier = 'tea';
                nameError = ''
              "
            >
              恢复默认
            </SButton>
            <SButton type="submit" variant="primary" icon="check">保存工作台配置</SButton>
          </div>
        </form>
      </SCard>

      <!-- Right Live Preview -->
      <div class="preview-col sg-stagger-in" style="--sg-index: 2">
        <SCard
          :variant="tier === 'forest' ? 'forest' : tier === 'amber' ? 'amber' : 'surface'"
          padding="lg"
          hoverable
        >
          <div class="preview-badge-row">
            <SBadge :tone="tier === 'amber' ? 'amber' : 'primary'" dot pulse size="sm">
              实时联动预览
            </SBadge>
            <span class="preview-density">{{ density }}</span>
          </div>
          <div class="preview-seal">
            <SIcon name="leaf-seal" :size="26" />
          </div>
          <h3 class="preview-title">{{ workspaceName || '未命名工作空间' }}</h3>
          <p class="preview-domain">{{ domain || '—' }}</p>

          <div class="preview-pills">
            <span class="preview-pill" :class="{ 'is-on': enableGrain }">
              纸纹质感：{{ enableGrain ? '开启' : '关闭' }}
            </span>
            <span class="preview-pill" :class="{ 'is-on': enableSpring }">
              弹簧动效：{{ enableSpring ? '开启' : '关闭' }}
            </span>
            <span class="preview-pill" :class="{ 'is-on': enableDigest }">
              晨间摘要：{{ enableDigest ? '开启' : '关闭' }}
            </span>
          </div>
        </SCard>
      </div>
    </div>
  </div>
</template>

<style scoped>
.form-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-page__title {
  margin: 8px 0 6px;
  font-size: 26px;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.form-page__desc {
  margin: 0;
  font-size: 13.5px;
  color: var(--sg-text-secondary);
}

.form-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(290px, 1fr);
  gap: 20px;
  align-items: start;
}

.form-stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-row-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--sg-text-secondary);
}

.tier-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.tier-card {
  text-align: left;
  padding: 13px 14px;
  border-radius: var(--sg-radius-lg);
  background: var(--sg-bg-subtle);
  border: 1.5px solid transparent;
  cursor: pointer;
  font-family: var(--sg-font-sans);
  transition:
    background-color 180ms,
    border-color 180ms,
    transform 200ms var(--sg-ease-tactile),
    box-shadow 180ms;
}

.tier-card:hover {
  background: var(--sg-bg-elevated);
  transform: translateY(-1px);
}

.tier-card.is-active {
  background: var(--sg-bg-elevated);
  border-color: var(--sg-primary-500);
  box-shadow: 0 0 0 3px var(--sg-primary-ring);
}

.tier-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 4px;
}

.tier-card__top strong {
  font-size: 13.5px;
  color: var(--sg-text-primary);
}

.tier-card__check {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 1.5px solid var(--sg-border-strong);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--sg-text-on-primary);
}
.tier-card.is-active .tier-card__check {
  background: var(--sg-primary-500);
  border-color: var(--sg-primary-500);
}

.tier-card__tag {
  display: inline-block;
  font-size: 11px;
  color: var(--sg-primary-600);
  margin-bottom: 6px;
}

.tier-card p {
  margin: 0;
  font-size: 11.5px;
  line-height: 1.5;
  color: var(--sg-text-tertiary);
}

.form-switches {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-top: 6px;
  border-top: 1px solid var(--sg-border-subtle);
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding-top: 6px;
}

.preview-col {
  position: sticky;
  top: 84px;
}

.preview-badge-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}

.preview-density {
  font-family: var(--sg-font-mono);
  font-size: 11.5px;
  opacity: 0.72;
}

.preview-seal {
  width: 48px;
  height: 48px;
  border-radius: 15px;
  background: var(--sg-primary-soft);
  color: var(--sg-primary-500);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 14px;
}

.preview-title {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
}

.preview-domain {
  margin: 4px 0 18px;
  font-family: var(--sg-font-mono);
  font-size: 12.5px;
  opacity: 0.72;
}

.preview-pills {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.preview-pill {
  padding: 9px 12px;
  border-radius: var(--sg-radius-md);
  font-size: 12.5px;
  background: rgba(128, 128, 128, 0.1);
  border: 1px solid rgba(128, 128, 128, 0.14);
}
.preview-pill.is-on {
  border-color: rgba(60, 115, 81, 0.35);
}

@media (max-width: 980px) {
  .form-layout,
  .form-row-2,
  .tier-grid {
    grid-template-columns: 1fr;
  }
}
</style>
