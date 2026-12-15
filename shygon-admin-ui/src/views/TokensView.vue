<script setup lang="ts">
import { ref } from 'vue'
import { SHYGON_PALETTE, SHYGON_MOTION, type ColorSwatch } from '@shygon/tokens'
import { SCard, SButton, SBadge, SIcon } from '@/components'
import { useToast } from '@/composables/useToast'

const { push } = useToast()

const motionPlaying = ref(false)

const replayMotion = () => {
  motionPlaying.value = false
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      motionPlaying.value = true
    })
  })
}

const copyToken = async (swatch: ColorSwatch) => {
  const snippet = `var(${swatch.token})`
  try {
    await navigator.clipboard.writeText(snippet)
  } catch {
    // clipboard may be blocked in non-https contexts
  }
  push({
    title: `已复制 ${swatch.cnName}`,
    description: `${snippet} (${swatch.lightHex})`,
    tone: 'primary',
  })
}
</script>

<template>
  <div class="tok">
    <header class="sg-stagger-in" style="--sg-index: 0">
      <SBadge tone="primary" size="sm">@shygon/tokens</SBadge>
      <h1 class="tok__title">暖茶森绿 × 亚麻浅沙 · 设计规范</h1>
      <p class="tok__desc">
        点击任意色块即可复制 CSS Token；下方可实时对比扁平化 2.0 质感层次与三条核心弹簧动效曲线。
      </p>
    </header>

    <!-- Color Palette Sections -->
    <div class="tok__groups">
      <SCard
        v-for="(swatches, key, idx) in SHYGON_PALETTE"
        :key="key"
        :title="
          key === 'brand'
            ? '品牌主色 · 暖茶森绿 (Warm Tea Forest)'
            : key === 'linen'
              ? '承载与画布 · 亚麻浅沙 (Linen Sand)'
              : '自然语义色 · 琥珀 / 陶土 / 嫩苔 / 远山青'
        "
        padding="md"
        class="sg-stagger-in"
        :style="{ '--sg-index': idx + 1 }"
      >
        <div class="swatch-grid">
          <button
            v-for="s in swatches"
            :key="s.token"
            type="button"
            class="swatch"
            @click="copyToken(s)"
          >
            <span class="swatch__chip" :style="{ background: `var(${s.token})` }">
              <span class="swatch__copy"><SIcon name="copy" :size="13" /></span>
            </span>
            <div class="swatch__info">
              <strong>{{ s.cnName }}</strong>
              <code>{{ s.token }}</code>
              <small>{{ s.usage }}</small>
            </div>
          </button>
        </div>
      </SCard>
    </div>

    <!-- Flat 2.0 vs Flat 1.0 Comparison + Motion Lab -->
    <div class="tok__bottom">
      <SCard
        title="Flat 2.0 质感差异剖析"
        subtitle="为什么 Shygon 看起来比普通扁平风更有温度与呼吸感"
        padding="md"
        class="sg-stagger-in"
        style="--sg-index: 4"
      >
        <div class="compare-grid">
          <div class="compare-box compare-box--flat1">
            <span class="compare-tag">普通扁平 1.0</span>
            <strong>纯平白块 + 冷灰边框</strong>
            <p>缺少光影层次与内沿高光，界面容易显得单薄冰冷。</p>
          </div>
          <div class="compare-box compare-box--flat2">
            <span class="compare-tag compare-tag--good">Shygon Flat 2.0</span>
            <strong>暖瓷表面 + 1px 暖光顶沿 + 双层暖影</strong>
            <p>克制的微立体触感与暖橄榄环境投影，精致耐看、毫无厚重拟物感。</p>
          </div>
        </div>
      </SCard>

      <SCard
        title="有机动效物理演示器"
        subtitle="点击播放按钮，直观对比三条核心贝塞尔曲线的加速度与回弹特征"
        padding="md"
        class="sg-stagger-in"
        style="--sg-index: 5"
      >
        <template #extra>
          <SButton variant="primary" size="sm" icon="zap" @click="replayMotion">
            播放对比
          </SButton>
        </template>
        <div class="motion-tracks">
          <div v-for="m in SHYGON_MOTION" :key="m.token" class="motion-row">
            <div class="motion-meta">
              <strong>{{ m.cnName }} · {{ m.name }}</strong>
              <code>{{ m.bezier }}</code>
            </div>
            <div class="motion-rail">
              <div
                class="motion-carrier"
                :class="{ 'is-end': motionPlaying }"
                :style="{
                  transitionTimingFunction: m.bezier,
                  transitionDuration: '780ms',
                }"
              >
                <span class="motion-bead" />
              </div>
            </div>
          </div>
        </div>
      </SCard>
    </div>
  </div>
</template>

<style scoped>
.tok {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.tok__title {
  margin: 8px 0 6px;
  font-size: 26px;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.tok__desc {
  margin: 0;
  font-size: 13.5px;
  color: var(--sg-text-secondary);
}

.tok__groups {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.swatch-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 12px;
}

.swatch {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px;
  border-radius: var(--sg-radius-lg);
  border: 1px solid var(--sg-border-subtle);
  background: var(--sg-bg-elevated);
  text-align: left;
  cursor: pointer;
  font-family: var(--sg-font-sans);
  transition: transform 180ms var(--sg-ease-tactile), box-shadow 180ms, border-color 180ms;
}

.swatch:hover {
  transform: translateY(-2px);
  border-color: var(--sg-border-default);
  box-shadow: var(--sg-shadow-sm);
}

.swatch__chip {
  position: relative;
  height: 58px;
  border-radius: 10px;
  border: 1px solid rgba(58, 50, 36, 0.1);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28);
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  padding: 7px;
}

.swatch__copy {
  width: 24px;
  height: 24px;
  border-radius: 7px;
  background: rgba(255, 253, 248, 0.85);
  color: #21251E;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transform: scale(0.88);
  transition: opacity 160ms, transform 200ms var(--sg-ease-spring);
}
.swatch:hover .swatch__copy {
  opacity: 1;
  transform: scale(1);
}

.swatch__info {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.swatch__info strong {
  font-size: 13.5px;
  color: var(--sg-text-primary);
}
.swatch__info code {
  font-family: var(--sg-font-mono);
  font-size: 11px;
  color: var(--sg-primary-600);
}
.swatch__info small {
  font-size: 11.5px;
  color: var(--sg-text-tertiary);
}

.tok__bottom {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.compare-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.compare-box {
  padding: 16px;
  border-radius: var(--sg-radius-lg);
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.compare-box strong {
  font-size: 13.5px;
}
.compare-box p {
  margin: 0;
  font-size: 12px;
  line-height: 1.55;
  color: var(--sg-text-secondary);
}

.compare-box--flat1 {
  background: var(--sg-bg-subtle);
  border: 1px solid var(--sg-border-default);
}

.compare-box--flat2 {
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  box-shadow:
    inset 0 1px 0 var(--sg-rim-light),
    var(--sg-shadow-md);
}

.compare-tag {
  align-self: flex-start;
  font-size: 11px;
  font-weight: 650;
  padding: 3px 8px;
  border-radius: 999px;
  background: var(--sg-bg-inset);
  color: var(--sg-text-secondary);
}
.compare-tag--good {
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
}

.motion-tracks {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.motion-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
  font-size: 12.5px;
}
.motion-meta code {
  font-family: var(--sg-font-mono);
  font-size: 11px;
  color: var(--sg-text-tertiary);
}

.motion-rail {
  position: relative;
  height: 28px;
  border-radius: var(--sg-radius-pill);
  background: var(--sg-bg-inset);
  box-shadow: var(--sg-shadow-inset);
  padding: 4px;
}

.motion-carrier {
  width: 100%;
  height: 20px;
  transform: translateX(0);
  transition-property: transform;
}
.motion-carrier.is-end {
  transform: translateX(calc(100% - 20px));
}

.motion-bead {
  display: block;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--sg-primary-gradient);
  box-shadow:
    inset 0 1px 0 var(--sg-rim-primary),
    var(--sg-shadow-primary);
}

@media (max-width: 980px) {
  .tok__bottom,
  .compare-grid {
    grid-template-columns: 1fr;
  }
}
</style>
