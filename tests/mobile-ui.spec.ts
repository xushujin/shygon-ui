import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createApp, defineComponent, h, nextTick } from 'vue'
import SmButton from '../shygon-mobile-ui/src/components/SmButton.vue'
import SmSwitch from '../shygon-mobile-ui/src/components/SmSwitch.vue'
import SmStepper from '../shygon-mobile-ui/src/components/SmStepper.vue'
import SmTabBar from '../shygon-mobile-ui/src/components/SmTabBar.vue'
import SmList from '../shygon-mobile-ui/src/components/SmList.vue'
import SmConfigProvider from '../shygon-mobile-ui/src/components/SmConfigProvider.vue'
import { confirmDialog } from '../shygon-mobile-ui/src/composables/useConfirmDialog'
import { ShygonMobileResolver } from '../shygon-mobile-ui/src/resolver'
import ShygonMobileUI from '../shygon-mobile-ui/src/index'

describe('@shygon/mobile-ui core components', () => {
  it('SmButton emits click and respects disabled state', async () => {
    const wrapper = mount(SmButton, {
      props: { variant: 'primary' },
      slots: { default: '立即登录' },
    })
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)

    await wrapper.setProps({ disabled: true })
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)
  })

  it('SmSwitch & SmStepper update v-model and clamp min/max boundaries', async () => {
    const sw = mount(SmSwitch, { props: { modelValue: true } })
    await sw.trigger('click')
    expect(sw.emitted('update:modelValue')?.[0]).toEqual([false])

    const st = mount(SmStepper, { props: { modelValue: 1, min: 1, max: 3 } })
    const [minusBtn, plusBtn] = st.findAll('button')
    expect(minusBtn.attributes('disabled')).toBeDefined()
    await plusBtn.trigger('click')
    expect(st.emitted('update:modelValue')?.[0]).toEqual([2])
  })

  it('SmTabBar switches active tab and supports hidden scroll-collapse state', async () => {
    const tabs = [
      { id: 'home', label: '首页', icon: 'home' as const },
      { id: 'me', label: '我的', icon: 'user' as const },
    ]
    const wrapper = mount(SmTabBar, {
      props: { modelValue: 'home', tabs, hidden: false },
    })
    await wrapper.findAll('.sm-dock__item')[1].trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['me'])

    await wrapper.setProps({ hidden: true })
    expect(wrapper.find('.sm-dock-wrap').classes()).toContain('is-hidden')
  })

  it('SmList renders localized finished text via SmConfigProvider and supports error retry', async () => {
    const onLoad = vi.fn()
    const Host = defineComponent({
      props: {
        lang: { type: String as () => 'zh-CN' | 'en-US', default: 'zh-CN' },
        finished: { type: Boolean, default: true },
        error: { type: Boolean, default: false },
      },
      render() {
        return h(SmConfigProvider, { locale: this.lang }, () =>
          h(SmList, { finished: this.finished, error: this.error, onLoad }),
        )
      },
    })

    const wrapper = mount(Host, { props: { lang: 'zh-CN', finished: true } })
    expect(wrapper.text()).toContain('已经到底啦')

    await wrapper.setProps({ lang: 'en-US' })
    expect(wrapper.text()).toContain('No more items')

    await wrapper.setProps({ finished: false, error: true })
    await wrapper.find('.sm-list__error').trigger('click')
    expect(onLoad).toHaveBeenCalledTimes(1)
  })

  it('confirmDialog resolves true when user taps confirm', async () => {
    const promise = confirmDialog({
      title: '退出确认',
      message: '确认退出当前账号？',
      confirmText: '确认退出',
    })
    await nextTick()
    const btns = Array.from(document.body.querySelectorAll('button'))
    const okBtn = btns.find((b) => b.textContent?.includes('确认退出'))
    expect(okBtn).toBeTruthy()
    okBtn!.click()
    expect(await promise).toBe(true)
  })

  it('ShygonMobileResolver resolves components and ShygonMobileUI installs plugin', () => {
    const resolver = ShygonMobileResolver()
    expect(resolver.resolve('SmList')).toEqual({
      name: 'SmList',
      from: '@shygon/mobile-ui',
      sideEffects: '@shygon/mobile-ui/style.css',
    })

    const app = createApp({ render: () => null })
    app.use(ShygonMobileUI)
    expect(app.component('SmTabBar')).toBeTruthy()
    expect(app.component('SmList')).toBeTruthy()
  })
})
