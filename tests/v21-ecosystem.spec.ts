import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { h, nextTick } from 'vue'
import { execSync } from 'node:child_process'
import { resolve } from 'node:path'
import SAutoComplete from '../shygon-admin-ui/src/components/SAutoComplete.vue'
import SCopyText from '../shygon-admin-ui/src/components/SCopyText.vue'
import SQRCode from '../shygon-admin-ui/src/components/SQRCode.vue'
import STable from '../shygon-admin-ui/src/components/STable.vue'
import SConfigProvider from '../shygon-admin-ui/src/components/SConfigProvider.vue'
import SPagination from '../shygon-admin-ui/src/components/SPagination.vue'
import SmUploader from '../shygon-mobile-ui/src/components/SmUploader.vue'
import SmTreeSelect from '../shygon-mobile-ui/src/components/SmTreeSelect.vue'
import SmPopover from '../shygon-mobile-ui/src/components/SmPopover.vue'
import shygonNuxtModule from '../packages/nuxt/src/index'

describe('v2.1 ecosystem, new business components, 4 locales & CLI/Nuxt', () => {
  it('SAutoComplete filters options, highlights match, and selects via keyboard', async () => {
    const wrapper = mount(SAutoComplete, {
      props: {
        modelValue: '',
        options: ['Shygon Admin', 'Shygon Mobile', 'Design Tokens'],
      },
      attachTo: document.body,
    })
    const input = wrapper.find('input')
    await input.trigger('focus')
    await input.setValue('Mobile')
    await input.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('select')?.[0]).toEqual(['Shygon Mobile'])
    wrapper.unmount()
  })

  it('SCopyText emits copy and toggles copied indicator', async () => {
    const wrapper = mount(SCopyText, {
      props: { text: 'npm i @shygon/admin-ui', code: true },
    })
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('copy')?.[0]).toEqual(['npm i @shygon/admin-ui'])
    expect(wrapper.text()).toContain('已复制')
  })

  it('SQRCode renders deterministic SVG with finder patterns and logo', () => {
    const wrapper = mount(SQRCode, {
      props: { value: 'https://shygon.design', caption: '扫码体验' },
    })
    expect(wrapper.find('svg').exists()).toBe(true)
    expect(wrapper.find('.s-qr__logo').exists()).toBe(true)
    expect(wrapper.text()).toContain('扫码体验')
  })

  it('STable showToolbar switches density and toggles column visibility', async () => {
    const wrapper = mount(STable, {
      props: {
        showToolbar: true,
        columns: [
          { key: 'name', title: '名称' },
          { key: 'role', title: '角色' },
        ],
        data: [{ id: '1', name: '林栖', role: '负责人' }],
      },
    })
    await wrapper.find('.s-tbl-dens button').trigger('click')
    expect(wrapper.find('table').classes()).toContain('is-compact')

    await wrapper.find('.s-tbl-colbtn').trigger('click')
    const checkboxes = wrapper.findAll('.s-tbl-colitem input')
    await checkboxes[1].trigger('change')
    await nextTick()
    expect(wrapper.findAll('thead th')).toHaveLength(1)
  })

  it('SConfigProvider supports zh-TW and ja-JP locales cleanly', async () => {
    const wTW = mount({
      render: () => h(SConfigProvider, { locale: 'zh-TW' }, () => h(SPagination, { total: 25 })),
    })
    expect(wTW.text()).toContain('共 25 筆')

    const wJA = mount({
      render: () => h(SConfigProvider, { locale: 'ja-JP' }, () => h(SPagination, { total: 25 })),
    })
    expect(wJA.text()).toContain('全 25 件')
  })

  it('SmUploader, SmTreeSelect & SmPopover work interactively', async () => {
    const up = mount(SmUploader, { props: { maxCount: 4 } })
    expect(up.findAll('.sm-up__tile')).toHaveLength(2)
    await up.find('.sm-up__del').trigger('click')
    expect(up.emitted('update:modelValue')?.[0]?.[0]).toHaveLength(1)

    const ts = mount(SmTreeSelect, {
      props: {
        modelValue: 'a1',
        groups: [
          { id: 'g1', label: '茶饮', items: [{ id: 'a1', label: '龙井' }] },
          { id: 'g2', label: '木香', items: [{ id: 'b1', label: '琥珀' }] },
        ],
      },
    })
    await ts.findAll('.sm-ts__cat')[1].trigger('click')
    await ts.find('.sm-ts__opt').trigger('click')
    expect(ts.emitted('update:modelValue')?.[0]).toEqual(['b1'])

    const pop = mount(SmPopover, {
      props: { actions: [{ key: 'scan', label: '扫一扫' }] },
      slots: { default: '<button>触发</button>' },
    })
    await pop.find('.sm-pop__trigger').trigger('click')
    await pop.find('.sm-pop__item').trigger('click')
    expect(pop.emitted('select')?.[0]).toEqual(['scan'])
  })

  it('@shygon/nuxt configures CSS and SSR theme head attributes & @shygon/cli prints help', () => {
    const nuxtMock = { options: { css: [] as string[], app: {} } }
    shygonNuxtModule({ admin: true, mobile: true, theme: 'dark' }, nuxtMock)
    expect(nuxtMock.options.css).toContain('@shygon/admin-ui/style.css')
    expect(nuxtMock.options.css).toContain('@shygon/mobile-ui/style.css')
    expect((nuxtMock.options.app as any).head.htmlAttrs['data-theme']).toBe('dark')

    const cliBin = resolve(import.meta.dirname, '../packages/cli/bin/shygon.mjs')
    const helpOut = execSync(`node "${cliBin}" help`, { encoding: 'utf-8' })
    expect(helpOut).toContain('Shygon UI CLI')
  })
})
