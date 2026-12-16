<script setup lang="ts">
import { ref } from 'vue'
import { SCard, SButton, SInput, SSwitch, SSegmented, SIcon } from '@/components'
import { useToast } from '@/composables/useToast'

const { push } = useToast()

const workspaceName = ref('Shygon 林间工作坊')
const domain = ref('studio.shygon.design')
const density = ref<'spacious' | 'comfortable' | 'compact'>('comfortable')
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
  {
    id: 'tea' as const,
    name: '晨露亚麻',
    tag: '清润默认',
    swatches: ['#F3F4EE', '#2F6E51', '#87BD9F'],
    desc: '清润米白画布配暖茶森绿，全天候清爽阅读',
  },
  {
    id: 'amber' as const,
    name: '暖杉琥珀',
    tag: '温润木质',
    swatches: ['#FBF2E3', '#C4833F', '#DFB371'],
    desc: '暖木纸感底色配焦糖琥珀，更具人文温度与消费质感',
  },
  {
    id: 'forest' as const,
    name: '深林静谧',
    tag: '深邃专注',
    swatches: ['#1B4230', '#2D6248', '#E7C792'],
    desc: '深松林底色配月白暖金字，高对比沉浸聚焦',
  },
]

const saveForm = () => {
  if (!workspaceName.value.trim()) {
    nameError.value = '工作空间名称不能为空'
    return
  }
  nameError.value = ''
  push({
    title: '工作空间配置已保存',
    description: `已为「${workspaceName.value}」应用 ${tiers.find((t) => t.id === tier.value)?.name} · ${densityOptions.find((d) => d.value === density.value)?.label} 风格。`,
    tone: 'success',
  })
}
</script>

<template>
  <div class="form-page">
    <div class="form-layout">
      <!-- Left Form -->
      <SCard
        title="空间基础与视觉偏好"
        subtitle="所有更改会即时反映至右侧实时预览卡片"
        padding="lg"
        class="sg-stagger-in"
        style="--sg-index: 0"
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
                <div class="tier-card__meta">
                  <span class="tier-card__swatches">
                    <i v-for="c in item.swatches" :key="c" :style="{ background: c }" />
                  </span>
                  <span class="tier-card__tag">{{ item.tag }}</span>
                </div>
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

      <!-- Right Live Preview: 3 Distinct, High-Contrast Visual Moods -->
      <div class="preview-col sg-stagger-in" style="--sg-index: 1">
        <section
          class="preview-card"
          :class="[`is-tier-${tier}`, `is-density-${density}`, { 'has-grain': enableGrain }]"
        >
          <div class="preview-badge-row">
            <span class="preview-chip">
              <i class="preview-chip__dot" />
              {{ tiers.find((t) => t.id === tier)?.name }} · 实时预览
            </span>
            <span class="preview-density">{{ density }}</span>
          </div>

          <div class="preview-seal">
            <SIcon name="leaf-seal" :size="24" />
          </div>

          <h3 class="preview-title">{{ workspaceName || '未命名工作空间' }}</h3>
          <p class="preview-domain">{{ domain || '—' }}</p>

          <div class="preview-pills">
            <div class="preview-pill" :class="{ 'is-on': enableGrain }">
              <span class="preview-pill__dot" />
              <span>纸纹质感</span>
              <strong>{{ enableGrain ? '开启' : '关闭' }}</strong>
            </div>
            <div class="preview-pill" :class="{ 'is-on': enableSpring }">
              <span class="preview-pill__dot" />
              <span>弹簧动效</span>
              <strong>{{ enableSpring ? '开启' : '关闭' }}</strong>
            </div>
            <div class="preview-pill" :class="{ 'is-on': enableDigest }">
              <span class="preview-pill__dot" />
              <span>晨间摘要</span>
              <strong>{{ enableDigest ? '开启' : '关闭' }}</strong>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.form-page {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.form-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(290px, 1fr);
  gap: 10px;
  align-items: start;
}

.form-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.form-row-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--sg-text-secondary);
}

.tier-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.tier-card {
  text-align: left;
  padding: 10px 11px;
  border-radius: var(--sg-radius-lg);
  background: var(--sg-bg-subtle);
  border: 1.5px solid transparent;
  cursor: pointer;
  font-family: var(--sg-font-sans);
  transition:
    background-color 180ms,
    border-color 180ms,
    transform 180ms var(--sg-ease-tactile),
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
  margin-bottom: 5px;
}

.tier-card__top strong {
  font-size: 13px;
  color: var(--sg-text-primary);
}

.tier-card__check {
  width: 17px;
  height: 17px;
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

.tier-card__meta {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 6px;
}

.tier-card__swatches {
  display: inline-flex;
  gap: 3px;
}
.tier-card__swatches i {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  border: 1px solid rgba(0, 0, 0, 0.12);
}

.tier-card__tag {
  font-size: 11px;
  font-weight: 600;
  color: var(--sg-text-secondary);
}

.tier-card p {
  margin: 0;
  font-size: 11px;
  line-height: 1.45;
  color: var(--sg-text-tertiary);
}

.form-switches {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 8px;
  border-top: 1px solid var(--sg-border-subtle);
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 4px;
}

.preview-col {
  position: sticky;
  top: 92px;
}

/* ── Live Preview Card: 3 Distinct Visual Temperatures ─────────────────── */
.preview-card {
  position: relative;
  border-radius: var(--sg-radius-xl);
  padding: 18px;
  overflow: hidden;
  transition:
    background 280ms var(--sg-ease-tactile),
    border-color 240ms,
    padding 220ms var(--sg-ease-out-expo),
    box-shadow 260ms;
}

.preview-card.is-density-spacious { padding: 24px 22px; }
.preview-card.is-density-compact { padding: 13px 14px; }

/* 1) 晨露亚麻 (Crisp Sage-Linen Ceramic) */
.preview-card.is-tier-tea {
  background:
    radial-gradient(95% 95% at 100% 0%, var(--sg-primary-100) 0%, transparent 62%),
    var(--sg-surface-grad);
  color: var(--sg-text-primary);
  border: 1px solid var(--sg-primary-border);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-sm);
}

/* 2) 暖杉琥珀 (Warm Sunlit Honey-Cedar Washi) */
.preview-card.is-tier-amber {
  background:
    radial-gradient(110% 100% at 96% 0%, rgba(212, 148, 78, 0.30) 0%, transparent 62%),
    linear-gradient(160deg, #FFFBF3 0%, #F6E6CE 100%);
  color: #2C1E10;
  border: 1.5px solid rgba(196, 131, 63, 0.42);
  box-shadow:
    inset 0 1px 0 rgba(255, 253, 248, 0.92),
    0 10px 26px -8px rgba(164, 105, 44, 0.22);
}

[data-theme="dark"] .preview-card.is-tier-amber {
  background:
    radial-gradient(100% 90% at 96% 0%, rgba(223, 160, 91, 0.24) 0%, transparent 60%),
    linear-gradient(160deg, #2D2318 0%, #201810 100%);
  color: #F6ECDC;
  border-color: rgba(223, 160, 91, 0.38);
}

/* 3) 深林静谧 (Deep Pine Forest with High-Contrast Ivory & Warm Gold) */
.preview-card.is-tier-forest {
  background:
    radial-gradient(100% 90% at 95% 0%, rgba(231, 199, 146, 0.22) 0%, transparent 56%),
    var(--sg-forest-grad);
  color: #F4F7F3;
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.20),
    0 16px 34px -10px rgba(15, 34, 24, 0.48);
}

.preview-badge-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.preview-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 650;
}
.preview-chip__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.is-tier-tea .preview-chip {
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
  border: 1px solid var(--sg-primary-border);
}
.is-tier-amber .preview-chip {
  background: rgba(196, 131, 63, 0.16);
  color: #9A5E21;
  border: 1px solid rgba(196, 131, 63, 0.34);
}
[data-theme="dark"] .is-tier-amber .preview-chip {
  color: #F0BC7B;
}
.is-tier-forest .preview-chip {
  background: rgba(255, 255, 255, 0.14);
  color: #F4F7F3;
  border: 1px solid rgba(255, 255, 255, 0.24);
}

.preview-density {
  font-family: var(--sg-font-mono);
  font-size: 11px;
  opacity: 0.72;
}

.preview-seal {
  width: 44px;
  height: 44px;
  border-radius: 13px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
}
.is-tier-tea .preview-seal {
  background: var(--sg-primary-gradient);
  color: #FCFCF9;
  box-shadow: inset 0 1px 0 var(--sg-rim-primary), var(--sg-shadow-primary);
}
.is-tier-amber .preview-seal {
  background: linear-gradient(180deg, #D5944E 0%, #B2712C 100%);
  color: #FFFDF8;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.3), 0 4px 12px -2px rgba(180, 113, 44, 0.36);
}
.is-tier-forest .preview-seal {
  background: rgba(255, 255, 255, 0.14);
  color: #E7C792;
  border: 1px solid rgba(231, 199, 146, 0.34);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

.preview-title {
  margin: 0;
  font-size: 18px;
  font-weight: 750;
  letter-spacing: -0.02em;
}

.preview-domain {
  margin: 3px 0 14px;
  font-family: var(--sg-font-mono);
  font-size: 12px;
  opacity: 0.76;
}
.is-tier-forest .preview-domain {
  color: #E7C792;
  opacity: 0.92;
}

.preview-pills {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.is-density-spacious .preview-pills { gap: 10px; }
.is-density-compact .preview-pills { gap: 4px; }

.preview-pill {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 11px;
  border-radius: var(--sg-radius-md);
  font-size: 12px;
  border: 1px solid transparent;
}
.is-density-compact .preview-pill { padding: 6px 9px; }

.preview-pill strong {
  margin-left: auto;
  font-weight: 650;
}

.preview-pill__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.32;
}
.preview-pill.is-on .preview-pill__dot {
  opacity: 1;
}

.is-tier-tea .preview-pill {
  background: var(--sg-bg-subtle);
  color: var(--sg-text-secondary);
}
.is-tier-tea .preview-pill.is-on {
  background: var(--sg-primary-50);
  border-color: var(--sg-primary-border);
  color: var(--sg-primary-600);
}

.is-tier-amber .preview-pill {
  background: rgba(196, 131, 63, 0.09);
  color: #7D5529;
}
.is-tier-amber .preview-pill.is-on {
  background: rgba(255, 253, 248, 0.78);
  border-color: rgba(196, 131, 63, 0.36);
  color: #8F5419;
}
[data-theme="dark"] .is-tier-amber .preview-pill {
  background: rgba(255, 244, 224, 0.06);
  color: #C4A989;
}
[data-theme="dark"] .is-tier-amber .preview-pill.is-on {
  background: rgba(223, 160, 91, 0.16);
  border-color: rgba(223, 160, 91, 0.38);
  color: #F3C48A;
}

.is-tier-forest .preview-pill {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.12);
  color: rgba(244, 247, 243, 0.74);
}
.is-tier-forest .preview-pill.is-on {
  background: rgba(255, 255, 255, 0.16);
  border-color: rgba(231, 199, 146, 0.44);
  color: #FCFCF9;
}
.is-tier-forest .preview-pill.is-on .preview-pill__dot {
  background: #E7C792;
}

@media (max-width: 980px) {
  .form-layout,
  .form-row-2,
  .tier-grid {
    grid-template-columns: 1fr;
  }
}
</style>
