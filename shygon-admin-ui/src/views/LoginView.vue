<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import {
  SButton,
  SInput,
  SSegmented,
  SCheckbox,
  SBadge,
  SIcon,
  SModal,
  STooltip,
} from '@/components'
import { useTheme } from '@/composables/useTheme'
import { useToast } from '@/composables/useToast'

export interface AuthUser {
  name: string
  role: string
  email: string
  tone: 'tea' | 'amber'
  remember?: boolean
  provider?: string
}

interface OAuthProvider {
  id: 'wechat' | 'dingtalk' | 'feishu'
  name: string
  tip: string
  accent: string
  softBg: string
}

const emit = defineEmits<{
  success: [user: AuthUser]
}>()

const { theme, toggleTheme } = useTheme()
const { push } = useToast()

const mode = ref('password')
const email = ref('linqi@shygon.design')
const password = ref('shygon2026')
const showPwd = ref(false)
const remember = ref(true)

const phone = ref('138 0013 8000')
const smsCode = ref('')
const countdown = ref(0)
let timer: number | null = null

const errorMsg = ref('')
const loading = ref(false)

// Third-party OAuth (WeChat / DingTalk / Feishu)
const oauthProviders: OAuthProvider[] = [
  {
    id: 'wechat',
    name: '微信',
    tip: '请使用微信「扫一扫」确认授权登录 Shygon 工作台',
    accent: '#2B8A56',
    softBg: 'rgba(43, 138, 86, 0.11)',
  },
  {
    id: 'dingtalk',
    name: '钉钉',
    tip: '请使用钉钉客户端扫码验证企业成员身份',
    accent: '#2F76B8',
    softBg: 'rgba(47, 118, 184, 0.11)',
  },
  {
    id: 'feishu',
    name: '飞书',
    tip: '请使用飞书扫码完成企业 SSO 一键授权',
    accent: '#2B9399',
    softBg: 'rgba(43, 147, 153, 0.11)',
  },
]

const oauthModalOpen = ref(false)
const activeProvider = ref<OAuthProvider>(oauthProviders[0])
const oauthLoading = ref(false)

const openOAuth = (p: OAuthProvider) => {
  activeProvider.value = p
  oauthModalOpen.value = true
}

const confirmOAuth = () => {
  oauthLoading.value = true
  window.setTimeout(() => {
    oauthLoading.value = false
    oauthModalOpen.value = false
    emit('success', {
      name: '林栖',
      role: `${activeProvider.value.name}企业认证 · 负责人`,
      email: 'linqi@shygon.design',
      tone: 'tea',
      remember: remember.value,
      provider: activeProvider.value.name,
    })
  }, 480)
}

const sendCode = () => {
  if (countdown.value > 0) return
  if (phone.value.replace(/\s/g, '').length < 11) {
    errorMsg.value = '请输入 11 位有效手机号'
    return
  }
  errorMsg.value = ''
  countdown.value = 60
  smsCode.value = '628491'
  push({
    title: '验证码已发送',
    description: '演示环境已自动填入验证码 628491',
    tone: 'primary',
  })
  timer = window.setInterval(() => {
    countdown.value--
    if (countdown.value <= 0 && timer) {
      window.clearInterval(timer)
      timer = null
    }
  }, 1000)
}

const submit = () => {
  errorMsg.value = ''
  if (mode.value === 'password') {
    if (!email.value.trim() || password.value.length < 4) {
      errorMsg.value = '请输入有效账号与至少 4 位密码'
      return
    }
  } else {
    if (phone.value.replace(/\s/g, '').length < 11 || smsCode.value.trim().length < 4) {
      errorMsg.value = '请输入手机号及验证码（可点「获取验证码」）'
      return
    }
  }

  loading.value = true
  window.setTimeout(() => {
    loading.value = false
    const isDesigner = email.value.includes('shenyan')
    emit('success', {
      name: isDesigner ? '沈砚' : '林栖',
      role: isDesigner ? '资深交互设计师' : '设计系统负责人',
      email: email.value.trim() || 'linqi@shygon.design',
      tone: isDesigner ? 'amber' : 'tea',
      remember: remember.value,
    })
  }, 560)
}

onUnmounted(() => {
  if (timer) window.clearInterval(timer)
})
</script>

<template>
  <div class="login">
    <!-- Top Floating Theme Pill -->
    <button
      type="button"
      class="login__theme"
      :aria-label="theme === 'light' ? '切换至暮林暗色' : '切换至晨露浅色'"
      @click="toggleTheme"
    >
      <SIcon :name="theme === 'light' ? 'moon' : 'sun'" :size="15" />
      <span>{{ theme === 'light' ? '晨露亚麻' : '暮林松烟' }}</span>
    </button>

    <div class="login__frame sg-stagger-in" style="--sg-index: 0">
      <!-- Left Editorial Forest Showcase -->
      <section class="login__brand">
        <div class="login__brand-top">
          <div class="login__seal">
            <SIcon name="leaf-seal" :size="24" />
          </div>
          <div>
            <strong>Shygon UI</strong>
            <span>Design System · v1.0</span>
          </div>
        </div>

        <div class="login__brand-mid">
          <span class="login__pill">
            <SIcon name="sparkles" :size="13" />
            暖茶森绿 × 清润亚麻 · Flat 2.0
          </span>
          <h1 class="login__headline">
            让中后台界面<br />
            <span class="login__serif">Warm & Crafted.</span>
          </h1>
          <p class="login__copy">
            融合 1px 顶部暖光描边、松烟微绿投影与有机弹簧动效，打造低视觉疲劳的企业级跨端工作空间。
          </p>
        </div>

        <div class="login__stats">
          <div class="login__stat">
            <strong class="sg-num">62+</strong>
            <span>Web 管理组件</span>
          </div>
          <div class="login__stat">
            <strong class="sg-num">8 类</strong>
            <span>零依赖 SVG 图表</span>
          </div>
          <div class="login__stat">
            <strong class="sg-num">2 套</strong>
            <span>晨露 / 暮林主题</span>
          </div>
        </div>
      </section>

      <!-- Right Warm Ceramic Form Panel -->
      <section class="login__panel">
        <header class="login__head">
          <SBadge tone="primary" dot pulse size="sm">安全登录</SBadge>
          <h2>欢迎回到工作台</h2>
          <p>支持账号密码、短信验证码及第三方企业授权登录</p>
        </header>

        <SSegmented
          v-model="mode"
          :options="[
            { label: '账号密码登录', value: 'password' },
            { label: '手机验证码', value: 'sms' },
          ]"
          block
        />

        <form class="login__form" @submit.prevent="submit">
          <template v-if="mode === 'password'">
            <SInput
              v-model="email"
              label="工作邮箱 / 账号"
              icon="users"
              clearable
              placeholder="name@shygon.design"
            />
            <SInput
              v-model="password"
              label="登录密码"
              icon="lock"
              :type="showPwd ? 'text' : 'password'"
              placeholder="请输入密码"
              :error="errorMsg"
            >
              <template #suffix>
                <button
                  type="button"
                  class="pwd-eye"
                  :aria-label="showPwd ? '隐藏密码' : '显示密码'"
                  @click="showPwd = !showPwd"
                >
                  <SIcon :name="showPwd ? 'eye-off' : 'eye'" :size="15" />
                </button>
              </template>
            </SInput>
          </template>

          <template v-else>
            <SInput
              v-model="phone"
              label="手机号码"
              icon="phone"
              clearable
              placeholder="请输入 11 位手机号"
            />
            <div class="sms-row">
              <SInput
                v-model="smsCode"
                label="短信验证码"
                icon="shield"
                placeholder="6 位验证码"
                :error="errorMsg"
                style="flex: 1"
              />
              <SButton
                variant="soft"
                :disabled="countdown > 0"
                style="margin-top: 22px; min-width: 112px"
                @click="sendCode"
              >
                {{ countdown > 0 ? `${countdown}s 后重发` : '获取验证码' }}
              </SButton>
            </div>
          </template>

          <!-- Shared across both Password & SMS modes -->
          <div class="login__row">
            <SCheckbox v-model="remember" label="7 天内保持登录" />
            <button
              v-if="mode === 'password'"
              type="button"
              class="login__link"
              @click="
                push({
                  title: '演示账号提示',
                  description: '直接点击「进入工作台」或使用下方微信/钉钉/飞书授权登录。',
                  tone: 'info',
                })
              "
            >
              忘记密码？
            </button>
          </div>

          <SButton type="submit" variant="primary" size="lg" block :loading="loading" icon="sparkles">
            {{ loading ? '正在进入工作台…' : '进入 Shygon 工作台' }}
          </SButton>
        </form>

        <!-- Third-Party OAuth: Icon-Only Refined Squircle Buttons -->
        <div class="login__oauth">
          <div class="login__oauth-line"><span>第三方授权登录</span></div>
          <div class="oauth-row">
            <STooltip v-for="p in oauthProviders" :key="p.id" :content="`${p.name}授权登录`" placement="top">
              <button
                type="button"
                class="oauth-icon-btn"
                :style="{ '--oauth-color': p.accent, '--oauth-soft': p.softBg }"
                :aria-label="`${p.name}授权登录`"
                @click="openOAuth(p)"
              >
                <!-- WeChat Icon -->
                <svg v-if="p.id === 'wechat'" width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9.2 4.5C5.2 4.5 2 7.2 2 10.6c0 1.9 1 3.6 2.6 4.7l-.7 2.2 2.4-1.2c.9.3 1.9.4 2.9.4.3 0 .6 0 .9-.1-.2-.6-.3-1.2-.3-1.9 0-3.2 3-5.8 6.8-5.8.3 0 .7 0 1 .1C16.8 6.4 13.3 4.5 9.2 4.5zm-2.4 5a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm4.8 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/>
                  <path d="M16.5 10.2c-3.1 0-5.5 2.1-5.5 4.7s2.4 4.7 5.5 4.7c.7 0 1.4-.1 2-.3l1.9 1-.5-1.7c1.3-.9 2.1-2.2 2.1-3.7 0-2.6-2.4-4.7-5.5-4.7zm-1.8 4a.85.85 0 1 1 0-1.7.85.85 0 0 1 0 1.7zm3.6 0a.85.85 0 1 1 0-1.7.85.85 0 0 1 0 1.7z"/>
                </svg>
                <!-- DingTalk Icon -->
                <svg v-else-if="p.id === 'dingtalk'" width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.8 6.2c-.6-.3-2.6-.9-5.6-1.4C10.5 4.1 6.7 3.7 5.2 4c-.7.1-1 .8-.6 1.5.7 1.4 2.5 3.1 4.2 3.8-1.6-.1-3.1-.3-3.9-.3-.7 0-1 .7-.6 1.3.9 1.4 3.1 2.9 5.3 3.4-.9.1-1.7.1-2.2.2-.6.1-.8.7-.4 1.2 1.2 1.4 3.3 2.2 5.4 2.2l-.8 3.2 4.3-4.6c.4-.4.3-1-.2-1.1h-1.8l2.5-3.4c.4-.5.2-1.1-.4-1.2l-1.9-.3 3.9-2.4c.8-.5 1-1.4.8-2.3-.2-.6-.5-.9-.8-1z"/>
                </svg>
                <!-- Feishu Icon -->
                <svg v-else width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4.2 5.2l8.1 3.7c1.6.7 2.8 2.2 3.1 4l.3 1.8-6.4-2.5c-2.8-1.1-4.8-3.7-5.1-7z" opacity="0.72"/>
                  <path d="M20.2 8.4l-9.6 6.2c-1.5 1-2.5 2.5-2.7 4.3l-.1.9 5.5-2.1c3.8-1.5 6.5-5 6.9-9.3z"/>
                  <path d="M8.6 13.9l7.1-4.6c-.7 2.8-2.8 5.1-5.6 6.1l-3.7 1.4c.3-1.2 1.1-2.2 2.2-2.9z" opacity="0.45"/>
                </svg>
              </button>
            </STooltip>
          </div>
        </div>
      </section>
    </div>

    <!-- Interactive OAuth QR Confirmation Modal -->
    <SModal
      v-model="oauthModalOpen"
      :title="`${activeProvider.name}安全授权登录`"
      :subtitle="activeProvider.tip"
      width="380px"
    >
      <div class="qr-box">
        <div class="qr-card" :style="{ borderColor: activeProvider.softBg }">
          <svg width="144" height="144" viewBox="0 0 120 120" fill="none" aria-hidden="true">
            <rect x="6" y="6" width="32" height="32" rx="7" stroke="var(--sg-text-primary)" stroke-width="5" />
            <rect x="15" y="15" width="14" height="14" rx="3" :fill="activeProvider.accent" />
            <rect x="82" y="6" width="32" height="32" rx="7" stroke="var(--sg-text-primary)" stroke-width="5" />
            <rect x="91" y="15" width="14" height="14" rx="3" :fill="activeProvider.accent" />
            <rect x="6" y="82" width="32" height="32" rx="7" stroke="var(--sg-text-primary)" stroke-width="5" />
            <rect x="15" y="91" width="14" height="14" rx="3" :fill="activeProvider.accent" />
            <rect x="48" y="8" width="10" height="10" rx="2.5" fill="var(--sg-text-primary)" />
            <rect x="64" y="8" width="10" height="10" rx="2.5" fill="var(--sg-text-primary)" />
            <rect x="48" y="24" width="10" height="16" rx="2.5" fill="var(--sg-text-primary)" />
            <rect x="64" y="26" width="10" height="10" rx="2.5" :fill="activeProvider.accent" />
            <rect x="8" y="48" width="16" height="10" rx="2.5" fill="var(--sg-text-primary)" />
            <rect x="30" y="48" width="10" height="24" rx="2.5" fill="var(--sg-text-primary)" />
            <rect x="8" y="64" width="14" height="10" rx="2.5" :fill="activeProvider.accent" />
            <rect x="82" y="48" width="14" height="10" rx="2.5" fill="var(--sg-text-primary)" />
            <rect x="102" y="48" width="10" height="26" rx="2.5" fill="var(--sg-text-primary)" />
            <rect x="82" y="64" width="14" height="16" rx="2.5" :fill="activeProvider.accent" />
            <rect x="48" y="84" width="24" height="10" rx="2.5" fill="var(--sg-text-primary)" />
            <rect x="48" y="100" width="12" height="12" rx="2.5" fill="var(--sg-text-primary)" />
            <rect x="66" y="100" width="14" height="12" rx="2.5" :fill="activeProvider.accent" />
            <rect x="86" y="88" width="26" height="10" rx="2.5" fill="var(--sg-text-primary)" />
            <rect x="92" y="102" width="20" height="10" rx="2.5" fill="var(--sg-text-primary)" />
            <rect x="46" y="46" width="28" height="28" rx="8" fill="var(--sg-bg-elevated)" :stroke="activeProvider.accent" stroke-width="2" />
            <circle cx="60" cy="60" r="6" :fill="activeProvider.accent" />
          </svg>
        </div>
        <p class="qr-note">
          将获取您的{{ activeProvider.name }}基础昵称、头像及企业组织身份
          <span v-if="remember">（已启用 7 天内保持登录）</span>
        </p>
      </div>
      <template #footer>
        <SButton variant="ghost" @click="oauthModalOpen = false">取消</SButton>
        <SButton variant="primary" :loading="oauthLoading" icon="check" @click="confirmOAuth">
          模拟扫码并确认授权
        </SButton>
      </template>
    </SModal>
  </div>
</template>

<style scoped>
.login {
  position: relative;
  z-index: 1;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 28px 20px;
}

.login__theme {
  position: fixed;
  top: 20px;
  right: 24px;
  z-index: 10;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 36px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid var(--sg-border-default);
  background: var(--sg-elevated-grad);
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
}

.login__frame {
  width: 100%;
  max-width: 960px;
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  border-radius: 28px;
  background: var(--sg-surface-grad);
  border: 1px solid var(--sg-border-default);
  box-shadow:
    inset 0 1px 0 var(--sg-rim-light),
    var(--sg-shadow-lg);
  overflow: hidden;
}

.login__brand {
  padding: 36px 34px;
  background:
    radial-gradient(120% 100% at 90% 5%, rgba(154, 214, 180, 0.25) 0%, transparent 56%),
    radial-gradient(80% 80% at 10% 95%, rgba(196, 131, 63, 0.20) 0%, transparent 60%),
    linear-gradient(155deg, #2C6449 0%, #193E2D 100%);
  color: #F4F7F3;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 32px;
}

.login__brand-top {
  display: flex;
  align-items: center;
  gap: 12px;
}

.login__seal {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.22);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28);
}

.login__brand-top strong { display: block; font-size: 17px; font-weight: 750; }
.login__brand-top span { font-size: 11.5px; opacity: 0.72; }

.login__pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.18);
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 16px;
}

.login__headline {
  margin: 0 0 12px;
  font-size: 32px;
  font-weight: 750;
  line-height: 1.22;
  letter-spacing: -0.025em;
}

.login__serif {
  font-family: var(--sg-font-serif);
  font-style: italic;
  font-weight: 400;
  font-size: 38px;
  color: #E7C792;
}

.login__copy {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.72;
  color: rgba(244, 247, 243, 0.8);
}

.login__stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.login__stat {
  padding: 12px 10px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.14);
}
.login__stat strong { display: block; font-size: 18px; font-weight: 750; color: #E7C792; }
.login__stat span { font-size: 11px; opacity: 0.78; }

.login__panel {
  padding: 34px 38px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.login__head h2 {
  margin: 10px 0 4px;
  font-size: 24px;
  font-weight: 750;
  letter-spacing: -0.02em;
}
.login__head p {
  margin: 0;
  font-size: 13px;
  color: var(--sg-text-tertiary);
}

.login__form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.pwd-eye {
  border: none;
  background: transparent;
  color: var(--sg-text-tertiary);
  padding: 4px;
  cursor: pointer;
  display: inline-flex;
}
.pwd-eye:hover { color: var(--sg-text-primary); }

.login__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.login__link {
  border: none;
  background: transparent;
  color: var(--sg-primary-600);
  font-family: var(--sg-font-sans);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}
.login__link:hover { text-decoration: underline; }

.sms-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.login__oauth {
  padding-top: 4px;
}

.login__oauth-line {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--sg-text-tertiary);
}
.login__oauth-line::before,
.login__oauth-line::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--sg-border-subtle);
}

.oauth-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
}

.oauth-icon-btn {
  width: 46px;
  height: 46px;
  border-radius: 15px;
  border: 1px solid var(--sg-border-default);
  background: var(--sg-elevated-grad);
  color: var(--oauth-color);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  transition:
    transform 200ms var(--sg-ease-spring),
    background-color 180ms,
    border-color 180ms,
    box-shadow 180ms;
}
.oauth-icon-btn:hover {
  background: var(--oauth-soft);
  border-color: var(--oauth-color);
  transform: translateY(-2.5px) scale(1.04);
  box-shadow: inset 0 1px 0 var(--sg-rim-tint), var(--sg-shadow-sm);
}
.oauth-icon-btn:active {
  transform: scale(0.93);
}

.qr-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding: 8px 0 4px;
}

.qr-card {
  padding: 16px;
  border-radius: 20px;
  background: var(--sg-surface-grad);
  border: 2px solid var(--sg-border-subtle);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-sm);
}

.qr-note {
  margin: 0;
  font-size: 12.5px;
  text-align: center;
  color: var(--sg-text-secondary);
  line-height: 1.55;
}

@media (max-width: 820px) {
  .login__frame {
    grid-template-columns: 1fr;
    max-width: 460px;
  }
  .login__brand { padding: 26px 24px; gap: 18px; }
  .login__headline { font-size: 24px; }
  .login__serif { font-size: 28px; }
  .login__panel { padding: 28px 24px; }
}
</style>
