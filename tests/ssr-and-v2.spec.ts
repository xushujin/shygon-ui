import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import SVirtualList from '../shygon-admin-ui/src/components/SVirtualList.vue'
import SDateRangePicker from '../shygon-admin-ui/src/components/SDateRangePicker.vue'
import SConfigProvider from '../shygon-admin-ui/src/components/SConfigProvider.vue'
import SEmpty from '../shygon-admin-ui/src/components/SEmpty.vue'
import SButton from '../shygon-admin-ui/src/components/SButton.vue'
import SCard from '../shygon-admin-ui/src/components/SCard.vue'
import SChartArea from '../shygon-admin-ui/src/components/SChartArea.vue'
import SmButton from '../shygon-mobile-ui/src/components/SmButton.vue'
import SmCard from '../shygon-mobile-ui/src/components/SmCard.vue'
import SmAreaChart from '../shygon-mobile-ui/src/components/SmAreaChart.vue'
import SmPickerGroup from '../shygon-mobile-ui/src/components/SmPickerGroup.vue'
import SmConfigProvider from '../shygon-mobile-ui/src/components/SmConfigProvider.vue'
import SmEmpty from '../shygon-mobile-ui/src/components/SmEmpty.vue'

describe('v2.0 production components, i18n, RTL & SSR safety', () => {
  it('SVirtualList renders only a tiny windowed slice out of 10,000 items', async () => {
    const items = Array.from({ length: 10000 }, (_, i) => ({ id: i + 1, label: `Row #${i + 1}` }))
    const wrapper = mount(SVirtualList, {
      props: { items, itemHeight: 40, height: 200, overscan: 2, keyField: 'id' },
      slots: {
        default: ({ item }: { item: { label: string } }) => item.label,
      },
    })
    const renderedRows = wrapper.findAll('[role="listitem"]')
    expect(renderedRows.length).toBeLessThan(20)
    expect(renderedRows[0].text()).toBe('Row #1')
    expect(wrapper.find('.s-vl__phantom').attributes('style')).toContain('400000px')
  })

  it('SDateRangePicker opens dual-month panel and applies quick 7-day preset', async () => {
    const wrapper = mount(SDateRangePicker, {
      props: { modelValue: ['', ''], label: '统计区间' },
      attachTo: document.body,
    })
    await wrapper.find('button.s-drp__trigger').trigger('click')
    const presetBtn = Array.from(document.body.querySelectorAll('.s-drp__presets button')).find(
      (b) => b.textContent?.includes('近 7 天'),
    ) as HTMLButtonElement | undefined
    expect(presetBtn).toBeTruthy()
    presetBtn!.click()
    const emitted = wrapper.emitted('update:modelValue')?.[0]?.[0] as [string, string]
    expect(emitted).toHaveLength(2)
    expect(emitted[0]).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    expect(emitted[1]).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    wrapper.unmount()
  })

  it('SmPickerGroup selects across multiple columns and emits combined array', async () => {
    const wrapper = mount(SmPickerGroup, {
      props: {
        open: true,
        modelValue: ['2026年', '12月'],
        columns: [
          { label: '年份', options: ['2025年', '2026年', '2027年'] },
          { label: '月份', options: ['11月', '12月'] },
        ],
      },
      attachTo: document.body,
    })
    const opt2027 = Array.from(document.body.querySelectorAll('.sm-pg__opt')).find(
      (b) => b.textContent?.trim() === '2027年',
    ) as HTMLButtonElement | undefined
    expect(opt2027).toBeTruthy()
    opt2027!.click()

    const confirmBtn = Array.from(document.body.querySelectorAll('.sm-sheet button')).find(
      (b) => b.textContent?.includes('确认'),
    ) as HTMLButtonElement | undefined
    confirmBtn!.click()
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['2027年', '12月']])
    wrapper.unmount()
  })

  it('SEmpty & SmEmpty respect SConfigProvider / SmConfigProvider locale and dir="rtl"', async () => {
    const w = mount({
      render: () => h(SConfigProvider, { locale: 'en-US', dir: 'rtl' }, () => h(SEmpty)),
    })
    expect(w.text()).toContain('No data yet')
    expect(document.documentElement.getAttribute('dir')).toBe('rtl')
    document.documentElement.setAttribute('dir', 'ltr')

    const m = mount({
      render: () => h(SmConfigProvider, { locale: 'en-US' }, () => h(SmEmpty)),
    })
    expect(m.text()).toContain('No data yet')
  })

  it('renders both Web and Mobile components cleanly via Vue SSR renderToString', async () => {
    const webApp = createSSRApp({
      render: () =>
        h(SCard, { title: 'SSR Web Card' }, () => [
          h(SButton, { variant: 'primary' }, () => 'SSR Button'),
          h(SChartArea, {
            data: [
              { label: 'A', primary: 20, secondary: 10 },
              { label: 'B', primary: 40, secondary: 25 },
            ],
          }),
        ]),
    })
    const webHtml = await renderToString(webApp)
    expect(webHtml).toContain('SSR Web Card')
    expect(webHtml).toContain('SSR Button')
    expect(webHtml).toContain('<svg')

    const mobileApp = createSSRApp({
      render: () =>
        h(SmCard, {}, () => [
          h(SmButton, { variant: 'primary' }, () => 'SSR Mobile'),
          h(SmAreaChart, {
            data: [
              { label: '一', value: 50 },
              { label: '二', value: 80 },
            ],
          }),
        ]),
    })
    const mobileHtml = await renderToString(mobileApp)
    expect(mobileHtml).toContain('SSR Mobile')
    expect(mobileHtml).toContain('<svg')
  })
})
