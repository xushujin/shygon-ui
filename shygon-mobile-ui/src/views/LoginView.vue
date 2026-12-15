<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import {
  SmCard,
  SmButton,
  SmField,
  SmSegmented,
  SmCheckbox,
  SmPasscodeInput,
  SmSheet,
  SmIcon,
  SmTag,
} from '@/components'
import { useTheme } from '@/composables/useTheme'
import { useMobileToast } from '@/composables/useMobileToast'

interface MobileOAuthProvider {
  id: 'wechat' | 'dingtalk' | 'feishu'
  name: string
  desc: string
  accent: string
  softBg: string
}

const emit = defineEmits<{
  success: [user: { name: string; bio: string; remember: boolean; provider?: string }]
}>()

const { theme, toggleTheme } = useTheme()
const { show } = useMobileToast()

const mode = ref('sms')
const phone = ref('138 0013 8000')
const otp = ref('')
const account = ref('linqi@shygon.design')
const pwd = ref('shygon2026')
const remember = ref(true)
const agreed = ref(true)
const errMsg = ref('')
const loading = ref(false)
const countdown = ref(0)
let timer: number | null = null

const providers: MobileOAuthProvider[] = [
  {
    id: 'wechat',
    name: '微信',
    desc: '通过微信客户端一键安全授权登录',
    accent: '#2B8A56',
    softBg: 'rgba(43, 138, 86, 0.12)',
  },
  {
    id: 'dingtalk',
    name: '钉钉',
    desc: '同步钉钉组织身份与企业工作区权限',
    accent: '#2F76B8',
    softBg: 'rgba(47, 118, 184, 0.12)',
  },
  {
    id: 'feishu',
    name: '飞书',
    desc: '通过飞书企业 SSO 快速授权登录',
    accent: '#2B9399',
    softBg: 'rgba(43, 147, 153, 0.12)',
  },
]

const oauthSheetOpen = ref(false)
const activeProvider = ref<MobileOAuthProvider>(providers[0])

const sendCode = () => {
  if (countdown.value > 0) return
  countdown.value = 60
  otp.value = '628491'
  show('演示验证码 628491 已自动填入', 'forest')
  timer = window.setInterval(() => {
    countdown.value--
    if (countdown.value <= 0 && timer) {
      window.clearInterval(timer)
      timer = null
    }
  }, 1000)
}

const doLogin = () => {
  errMsg.value = ''
  if (!agreed.value) {
    show('请先勾选同意用户协议与隐私政策', 'amber')
    return
  }
  if (mode.value === 'sms') {
    if (otp.value.length < 6) {
      show('请输入 6 位验证码或点击「获取验证码」', 'clay')
      return
    }
  } else if (!account.value.trim() || pwd.value.length < 4) {
    errMsg.value = '请输入有效账号及至少 4 位密码'
    return
  }

  loading.value = true
  window.setTimeout(() => {
    loading.value = false
    emit('success', {
      name: '林栖',
      bio: 'Warm Tea Forest × Sage Linen',
      remember: remember.value,
    })
  }, 500)
}

const openOAuthSheet = (p: MobileOAuthProvider) => {
  if (!agreed.value) {
    show('请先勾选同意用户协议与隐私政策', 'amber')
    return
  }
  activeProvider.value = p
  oauthSheetOpen.value = true
}

const confirmOAuth = () => {
  oauthSheetOpen.value = false
  emit('success', {
    name: '林栖',
    bio: `${activeProvider.value.name}授权 · Shygon Pro`,
    remember: remember.value,
    provider: activeProvider.value.name,
  })
}

onUnmounted(() => {
  if (timer) window.clearInterval(timer)
})
</script>

<template>
  <div class="m-login">
    <!-- Top Bar with Theme Switch -->
    <header class="m-login__top">
      <SmTag tone="primary">Shygon Mobile · v1.0</SmTag>
      <button
        type="button"
        class="m-login__theme"
        :aria-label="theme === 'light' ? '暗色模式' : '浅色模式'"
        @click="toggleTheme"
      >
        <SmIcon :name="theme === 'light' ? 'moon' : 'sun'" :size="17" />
      </button>
    </header>

    <!-- Brand Hero -->
    <section class="m-login__hero sg-stagger-in" style="--sg-index: 0">
      <div class="m-login__seal">
        <SmIcon name="leaf-seal" :size="28" />
      </div>
      <h1>欢迎回到 <span class="m-login__serif">Shygon</span></h1>
      <p>暖茶森绿 × 清润亚麻 · 掌心间的温润体验</p>
    </section>

    <!-- Tactile Auth Card -->
    <SmCard padding="md" class="m-login__card sg-stagger-in" style="--sg-index: 1">
      <SmSegmented
        v-model="mode"
        :options="[
          { label: '验证码登录', value: 'sms' },
          { label: '账号密码', value: 'pwd' },
        ]"
      />

      <div v-if="mode === 'sms'" class="m-login__fields">
        <SmField v-model="phone" label="手机号" placeholder="请输入 11 位手机号" />
        <div class="m-login__otp-head">
          <span>6 位安全验证码</span>
          <button
            type="button"
            class="m-login__send"
            :disabled="countdown > 0"
            @click="sendCode"
          >
            {{ countdown > 0 ? `${countdown}s 后重发` : '获取验证码' }}
          </button>
        </div>
        <SmPasscodeInput v-model="otp" @complete="doLogin" />
      </div>

      <div v-else class="m-login__fields">
        <SmField v-model="account" label="账号 / 邮箱" placeholder="请输入账号" />
        <SmField
          v-model="pwd"
          label="登录密码"
          placeholder="请输入密码"
          :error="errMsg"
        />
      </div>

      <!-- Shared across all login modes on mobile too -->
      <div class="m-login__checks">
        <SmCheckbox v-model="remember" label="7 天内保持登录状态" />
        <SmCheckbox v-model="agreed" label="已阅读并同意《用户协议》与《隐私政策》" />
      </div>

      <SmButton variant="primary" size="lg" block :loading="loading" icon="sparkles" @click="doLogin">
        {{ loading ? '正在进入…' : '立即登录' }}
      </SmButton>
    </SmCard>

    <!-- Third-Party OAuth: Clean Icon-Only Squircle Buttons -->
    <section class="m-login__other sg-stagger-in" style="--sg-index: 2">
      <div class="m-login__other-line"><span>第三方授权登录</span></div>
      <div class="m-login__channels">
        <button
          v-for="p in providers"
          :key="p.id"
          type="button"
          class="ch-icon-btn"
          :style="{ color: p.accent, background: p.softBg }"
          :aria-label="`${p.name}授权登录`"
          :title="`${p.name}授权登录`"
          @click="openOAuthSheet(p)"
        >
          <svg v-if="p.id === 'wechat'" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9.2 4.5C5.2 4.5 2 7.2 2 10.6c0 1.9 1 3.6 2.6 4.7l-.7 2.2 2.4-1.2c.9.3 1.9.4 2.9.4.3 0 .6 0 .9-.1-.2-.6-.3-1.2-.3-1.9 0-3.2 3-5.8 6.8-5.8.3 0 .7 0 1 .1C16.8 6.4 13.3 4.5 9.2 4.5zm-2.4 5a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm4.8 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/>
            <path d="M16.5 10.2c-3.1 0-5.5 2.1-5.5 4.7s2.4 4.7 5.5 4.7c.7 0 1.4-.1 2-.3l1.9 1-.5-1.7c1.3-.9 2.1-2.2 2.1-3.7 0-2.6-2.4-4.7-5.5-4.7zm-1.8 4a.85.85 0 1 1 0-1.7.85.85 0 0 1 0 1.7zm3.6 0a.85.85 0 1 1 0-1.7.85.85 0 0 1 0 1.7z"/>
          </svg>
          <svg v-else-if="p.id === 'dingtalk'" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.8 6.2c-.6-.3-2.6-.9-5.6-1.4C10.5 4.1 6.7 3.7 5.2 4c-.7.1-1 .8-.6 1.5.7 1.4 2.5 3.1 4.2 3.8-1.6-.1-3.1-.3-3.9-.3-.7 0-1 .7-.6 1.3.9 1.4 3.1 2.9 5.3 3.4-.9.1-1.7.1-2.2.2-.6.1-.8.7-.4 1.2 1.2 1.4 3.3 2.2 5.4 2.2l-.8 3.2 4.3-4.6c.4-.4.3-1-.2-1.1h-1.8l2.5-3.4c.4-.5.2-1.1-.4-1.2l-1.9-.3 3.9-2.4c.8-.5 1-1.4.8-2.3-.2-.6-.5-.9-.8-1z"/>
          </svg>
          <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M4.2 5.2l8.1 3.7c1.6.7 2.8 2.2 3.1 4l.3 1.8-6.4-2.5c-2.8-1.1-4.8-3.7-5.1-7z" opacity="0.72"/>
            <path d="M20.2 8.4l-9.6 6.2c-1.5 1-2.5 2.5-2.7 4.3l-.1.9 5.5-2.1c3.8-1.5 6.5-5 6.9-9.3z"/>
            <path d="M8.6 13.9l7.1-4.6c-.7 2.8-2.8 5.1-5.6 6.1l-3.7 1.4c.3-1.2 1.1-2.2 2.2-2.9z" opacity="0.45"/>
          </svg>
        </button>
      </div>
    </section>

    <!-- Mobile OAuth Authorization Sheet -->
    <SmSheet
      v-model="oauthSheetOpen"
      :title="`${activeProvider.name}账号授权`"
      :subtitle="activeProvider.desc"
    >
      <div class="auth-scope">
        <div class="auth-scope__item">
          <SmIcon name="check" :size="15" />
          <span>获取您的{{ activeProvider.name }}昵称、头像等基础信息</span>
        </div>
        <div class="auth-scope__item">
          <SmIcon name="check" :size="15" />
          <span>同步当前组织成员身份与工作空间权限</span>
        </div>
        <div v-if="remember" class="auth-scope__item">
          <SmIcon name="shield" :size="15" />
          <span>本次授权将开启 7 天内自动保持登录</span>
        </div>
      </div>
      <div class="auth-sheet-acts">
        <SmButton variant="secondary" block @click="oauthSheetOpen = false">拒绝</SmButton>
        <SmButton variant="primary" block icon="check" @click="confirmOAuth">同意并登录</SmButton>
      </div>
    </SmSheet>
  </div>
</template>

<style scoped>
.m-login {
  min-height: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 6px 2px 24px;
}

.m-login__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.m-login__theme {
  width: 38px;
  height: 38px;
  border-radius: 13px;
  border: 1px solid var(--sg-border-default);
  background: var(--sg-elevated-grad);
  color: var(--sg-text-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  cursor: pointer;
}
.m-login__theme:active { transform: scale(0.92); }

.m-login__hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 4px 0 0;
}

.m-login__seal {
  width: 54px;
  height: 54px;
  border-radius: 18px;
  background: var(--sg-primary-gradient);
  color: #FCFCF9;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
  box-shadow: inset 0 1px 0 var(--sg-rim-primary), var(--sg-shadow-primary);
}

.m-login__hero h1 {
  margin: 0;
  font-size: 23px;
  font-weight: 750;
  letter-spacing: -0.02em;
}

.m-login__serif {
  font-family: var(--sg-font-serif);
  font-style: italic;
  font-weight: 400;
  font-size: 28px;
  color: var(--sg-primary-500);
}

.m-login__hero p {
  margin: 4px 0 0;
  font-size: 12px;
  color: var(--sg-text-tertiary);
}

.m-login__card {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.m-login__fields {
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.m-login__otp-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 600;
  color: var(--sg-text-secondary);
}

.m-login__send {
  border: none;
  background: transparent;
  color: var(--sg-primary-600);
  font-family: var(--sg-font-sans);
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}
.m-login__send:disabled { color: var(--sg-text-tertiary); cursor: not-allowed; }

.m-login__checks {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.m-login__other {
  margin-top: auto;
  padding-top: 4px;
}

.m-login__other-line {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
  font-size: 11.5px;
  color: var(--sg-text-tertiary);
}
.m-login__other-line::before,
.m-login__other-line::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--sg-border-subtle);
}

.m-login__channels {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
}

.ch-icon-btn {
  width: 48px;
  height: 48px;
  border-radius: 16px;
  border: 1px solid var(--sg-border-subtle);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: inset 0 1px 0 var(--sg-rim-tint), var(--sg-shadow-xs);
  -webkit-tap-highlight-color: transparent;
  transition: transform 180ms var(--sg-ease-spring), box-shadow 180ms;
}
.ch-icon-btn:active {
  transform: scale(0.91);
}

.auth-scope {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 15px;
  background: var(--sg-bg-subtle);
  border: 1px solid var(--sg-border-subtle);
  margin-bottom: 14px;
}

.auth-scope__item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  color: var(--sg-text-secondary);
}
.auth-scope__item :deep(svg) {
  color: var(--sg-primary-500);
}

.auth-sheet-acts {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
</style>
