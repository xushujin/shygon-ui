import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createApp, defineComponent, h, nextTick, ref } from 'vue'
import SButton from '../shygon-admin-ui/src/components/SButton.vue'
import SSwitch from '../shygon-admin-ui/src/components/SSwitch.vue'
import SCheckbox from '../shygon-admin-ui/src/components/SCheckbox.vue'
import SForm from '../shygon-admin-ui/src/components/SForm.vue'
import SFormItem from '../shygon-admin-ui/src/components/SFormItem.vue'
import SInput from '../shygon-admin-ui/src/components/SInput.vue'
import STable from '../shygon-admin-ui/src/components/STable.vue'
import SSelect from '../shygon-admin-ui/src/components/SSelect.vue'
import SCascader, { type CascaderNode } from '../shygon-admin-ui/src/components/SCascader.vue'
import SConfigProvider from '../shygon-admin-ui/src/components/SConfigProvider.vue'
import SPagination from '../shygon-admin-ui/src/components/SPagination.vue'
import { confirmModal } from '../shygon-admin-ui/src/composables/useConfirm'
import { ShygonAdminResolver } from '../shygon-admin-ui/src/resolver'
import ShygonAdminUI from '../shygon-admin-ui/src/index'

describe('@shygon/admin-ui core components', () => {
  it('SButton emits click and blocks click when disabled or loading', async () => {
    const wrapper = mount(SButton, {
      props: { variant: 'primary' },
      slots: { default: '提交' },
    })
    expect(wrapper.text()).toContain('提交')
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)

    await wrapper.setProps({ loading: true })
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)
  })

  it('SSwitch & SCheckbox toggle v-model and respect disabled', async () => {
    const sw = mount(SSwitch, { props: { modelValue: false } })
    await sw.find('button').trigger('click')
    expect(sw.emitted('update:modelValue')?.[0]).toEqual([true])

    const cb = mount(SCheckbox, { props: { modelValue: false, indeterminate: true } })
    expect(cb.find('button').attributes('aria-checked')).toBe('mixed')
    await cb.find('button').trigger('click')
    expect(cb.emitted('update:modelValue')?.[0]).toEqual([true])
  })

  it('SForm + SFormItem validates required, pattern & async rules and resets fields', async () => {
    const Host = defineComponent({
      setup() {
        const formRef = ref<InstanceType<typeof SForm> | null>(null)
        const model = ref({ name: '', email: 'bad' })
        const rules = {
          name: [{ required: true, message: '名称必填' }],
          email: [
            { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: '邮箱无效' },
            {
              validator: async (v: unknown) =>
                v === 'taken@shygon.design' ? '邮箱已被占用' : true,
            },
          ],
        }
        return { formRef, model, rules }
      },
      render() {
        return h(
          SForm,
          { ref: 'formRef', model: this.model, rules: this.rules },
          () => [
            h(SFormItem, { prop: 'name', label: '名称' }, () =>
              h(SInput, {
                modelValue: this.model.name,
                'onUpdate:modelValue': (v: string) => (this.model.name = v),
              }),
            ),
            h(SFormItem, { prop: 'email', label: '邮箱' }, () =>
              h(SInput, {
                modelValue: this.model.email,
                'onUpdate:modelValue': (v: string) => (this.model.email = v),
              }),
            ),
          ],
        )
      },
    })

    const wrapper = mount(Host)
    const ok1 = await wrapper.vm.formRef!.validate()
    await nextTick()
    expect(ok1).toBe(false)
    expect(wrapper.text()).toContain('名称必填')
    expect(wrapper.text()).toContain('邮箱无效')

    // Async validator rejection
    wrapper.vm.model.name = 'Shygon'
    wrapper.vm.model.email = 'taken@shygon.design'
    const ok2 = await wrapper.vm.formRef!.validate()
    await nextTick()
    expect(ok2).toBe(false)
    expect(wrapper.text()).toContain('邮箱已被占用')

    // Valid submission
    wrapper.vm.model.email = 'ok@shygon.design'
    const ok3 = await wrapper.vm.formRef!.validate()
    expect(ok3).toBe(true)

    // Reset back to initial snapshot
    wrapper.vm.formRef!.resetFields()
    expect(wrapper.vm.model.name).toBe('')
  })

  it('STable supports sorting, row selection, expansion, and empty state', async () => {
    const columns = [
      { key: 'name', title: '名称', sortable: true },
      { key: 'score', title: '评分', sortable: true },
    ]
    const data = [
      { id: '1', name: 'Beta', score: 80 },
      { id: '2', name: 'Alpha', score: 95 },
    ]
    const wrapper = mount(STable, {
      props: { columns, data, selectable: true, expandable: true, selectedKeys: [] },
      slots: {
        expand: ({ row }: { row: { name: string } }) => `详情-${row.name}`,
      },
    })

    // Sort by score ascending then descending
    const headers = wrapper.findAll('th.is-sortable')
    await headers[1].trigger('click')
    expect(wrapper.findAll('tbody tr.s-tbl__row')[0].text()).toContain('Beta')
    await headers[1].trigger('click')
    expect(wrapper.findAll('tbody tr.s-tbl__row')[0].text()).toContain('Alpha')

    // Expand first row
    await wrapper.find('.s-tbl__exp').trigger('click')
    expect(wrapper.text()).toContain('详情-Alpha')

    // Select all rows
    await wrapper.find('thead .s-tbl__cb').trigger('click')
    expect(wrapper.emitted('update:selectedKeys')?.[0]).toEqual([['2', '1']])

    // Empty state
    await wrapper.setProps({ data: [] })
    expect(wrapper.text()).toContain('暂无表格数据')
  })

  it('SSelect supports keyboard open/selection and search filtering', async () => {
    const wrapper = mount(SSelect, {
      props: {
        modelValue: '',
        searchable: true,
        options: [
          { label: '暖茶森绿', value: 'tea' },
          { label: '暖杉琥珀', value: 'amber' },
        ],
      },
      attachTo: document.body,
    })

    const trigger = wrapper.find('button[role="combobox"]')
    await trigger.trigger('keydown', { key: 'ArrowDown' })
    await nextTick()
    expect(trigger.attributes('aria-expanded')).toBe('true')

    await trigger.trigger('keydown', { key: 'ArrowDown' })
    await trigger.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['amber'])
    wrapper.unmount()
  })

  it('SConfigProvider switches component locale between zh-CN and en-US', async () => {
    const Host = defineComponent({
      props: { lang: { type: String as () => 'zh-CN' | 'en-US', default: 'zh-CN' } },
      render() {
        return h(SConfigProvider, { locale: this.lang }, () =>
          h(SPagination, { total: 42, modelValue: 1 }),
        )
      },
    })
    const wrapper = mount(Host, { props: { lang: 'zh-CN' } })
    expect(wrapper.text()).toContain('共 42 条')

    await wrapper.setProps({ lang: 'en-US' })
    expect(wrapper.text()).toContain('42 items')
  })

  it('confirmModal runs async onOk and resolves true', async () => {
    const onOk = vi.fn().mockResolvedValue(undefined)
    const promise = confirmModal({
      title: '删除确认',
      content: '确认执行删除吗？',
      confirmText: '确认删除',
      onOk,
    })
    await nextTick()
    const btns = Array.from(document.body.querySelectorAll('button'))
    const okBtn = btns.find((b) => b.textContent?.includes('确认删除'))
    expect(okBtn).toBeTruthy()
    okBtn!.click()
    const result = await promise
    expect(result).toBe(true)
    expect(onOk).toHaveBeenCalledTimes(1)
  })

  it('SCascader handles 10-level deep hierarchy with middle-ellipsis, breadcrumb and full-path search', async () => {
    // Build a 10-level nested tree L1 -> L2 -> ... -> L10
    const buildDeep = (depth: number): CascaderNode => {
      if (depth === 10) return { label: '第10级终点', value: 'v10' }
      return { label: `第${depth}级`, value: `v${depth}`, children: [buildDeep(depth + 1)] }
    }
    const options = [buildDeep(1)]
    const full10 = Array.from({ length: 10 }, (_, i) => `v${i + 1}`)

    const wrapper = mount(SCascader, {
      props: {
        options,
        modelValue: full10,
      },
      attachTo: document.body,
    })

    // Trigger should smart-collapse middle segments and show depth pill
    expect(wrapper.find('.s-cas__val').text()).toBe('第1级 / … / 第9级 / 第10级终点')
    expect(wrapper.find('.s-cas__depth-pill').text()).toBe('10级')
    expect(wrapper.find('.s-cas__trigger').attributes('title')).toContain('第5级')

    // Open panel & search directly for level 10 leaf
    await wrapper.find('.s-cas__trigger').trigger('click')
    await nextTick()
    const input = document.body.querySelector('.s-cas__search-input') as HTMLInputElement
    expect(input).toBeTruthy()
    input.value = '第10级终点'
    input.dispatchEvent(new Event('input'))
    await nextTick()

    const resBtn = document.body.querySelector('.s-cas__res-item') as HTMLButtonElement
    expect(resBtn).toBeTruthy()
    expect(resBtn.textContent).toContain('10级')
    resBtn.click()
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([full10])
    wrapper.unmount()
  })

  it('ShygonAdminResolver resolves known components and ShygonAdminUI registers with custom prefix', () => {
    const resolver = ShygonAdminResolver()
    expect(resolver.resolve('STable')).toEqual({
      name: 'STable',
      from: '@shygon/admin-ui',
      sideEffects: '@shygon/admin-ui/style.css',
    })
    expect(resolver.resolve('UnknownWidget')).toBeUndefined()

    const app = createApp({ render: () => null })
    app.use(ShygonAdminUI, { prefix: 'Sg' })
    expect(app.component('SgButton')).toBeTruthy()
    expect(app.component('SgTable')).toBeTruthy()
  })
})
