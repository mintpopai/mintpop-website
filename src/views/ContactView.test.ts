import { createHead } from '@unhead/vue/client'
import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'

import { Locale } from '@/config/locale'
import { createAppI18n } from '@/locales'
import { routes } from '@/router'
import ContactView from '@/views/ContactView.vue'

// 组件级守护：联系页并列暴露邮件支持、Discord 社区、飞书群与微信（企业与团队）四个渠道；
// 个人账号 @Mintpop_Jack 已按需求移除，断言防止回潮
async function mountAt(path: string) {
  const router = createRouter({ history: createMemoryHistory(), routes })
  await router.push(path)
  await router.isReady()
  // 生产环境由路由守卫按 meta.locale 同步语言（main.ts），测试无守卫，这里手动同步
  const i18n = createAppI18n()
  i18n.global.locale.value = router.currentRoute.value.meta.locale ?? Locale.EN
  return mount(ContactView, {
    global: { plugins: [router, i18n, createHead()] },
  })
}

describe('ContactView 联系渠道', () => {
  it('渲染邮件支持的 mailto 链接', async () => {
    const wrapper = await mountAt('/contact')
    const mail = wrapper.find('a.email')
    expect(mail.attributes('href')).toBe('mailto:support@mintpop.ai')
    expect(mail.text()).toBe('support@mintpop.ai')
  })

  it('Discord 卡片是指向社区邀请链接的新窗口外链', async () => {
    const wrapper = await mountAt('/contact')
    const dc = wrapper.find('a.discord-link')
    expect(dc.attributes('href')).toBe('https://discord.gg/DGzCSb8MjY')
    expect(dc.attributes('target')).toBe('_blank')
    expect(dc.attributes('rel')).toBe('noopener')
  })

  it('飞书群与微信二维码同时并列展示，不再有切换按钮', async () => {
    const wrapper = await mountAt('/contact')
    expect(wrapper.findAll('button.im-tab')).toHaveLength(0)
    const feishu = wrapper.find('img.qr-img--feishu')
    expect(feishu.attributes('src')).toContain('feishu-qr')
    expect(feishu.attributes('alt')).toBe('MintPop Feishu group QR code')
    const wechat = wrapper.find('img.qr-img--wechat')
    expect(wechat.attributes('src')).toContain('wechat-qr')
    expect(wechat.attributes('alt')).toBe('MintPop WeChat QR code')
  })

  it('Telegram 与 QQ 渠道已移除', async () => {
    const wrapper = await mountAt('/zh/contact')
    expect(wrapper.html()).not.toContain('t.me/')
    expect(wrapper.text()).not.toContain('Telegram')
    expect(wrapper.text()).not.toContain('QQ')
  })

  it('微信卡片标明企业与团队用途，并提示添加好友时备注企业或团队名称', async () => {
    const wrapper = await mountAt('/zh/contact')
    const card = wrapper.find('.card--wechat')
    expect(card.find('.tag').text()).toBe('企业与团队')
    expect(card.find('.note').text()).toBe('添加好友时请备注企业或团队名称')
  })

  it('微信说明里展示可点击复制的微信号', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    const wrapper = await mountAt('/zh/contact')
    const btn = wrapper.find('button.copy-id')
    expect(btn.text()).toContain('Mintpop_ai')
    expect(btn.attributes('aria-label')).toBe('复制微信号')
    await btn.trigger('click')
    await flushPromises()
    expect(writeText).toHaveBeenCalledWith('Mintpop_ai')
    expect(btn.classes()).toContain('copy-id--done')
  })

  it('页面不出现个人账号 Mintpop_Jack', async () => {
    const wrapper = await mountAt('/contact')
    expect(wrapper.text()).not.toContain('Mintpop_Jack')
  })

  it('中文路由下渲染中文标题', async () => {
    const wrapper = await mountAt('/zh/contact')
    expect(wrapper.find('h1.title').text()).toBe('联系我们')
  })
})
