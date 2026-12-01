<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import feishuQrUrl from '@/assets/feishu-qr.png'
import wechatQrUrl from '@/assets/wechat-qr.jpg'
import AppFooter from '@/components/AppFooter.vue'
import AppHeader from '@/components/AppHeader.vue'
import CopyIdButton from '@/components/CopyIdButton.vue'
import { useSeo } from '@/composables/useSeo'
import { DISCORD_INVITE_URL, SUPPORT_EMAIL, WECHAT_ID } from '@/config/site'

// 联系页：邮件支持 + Discord 社区 + 飞书社区群 + 微信（企业与团队）。
// 飞书群与微信各司其职（社区交流 / 商务对接），并列展示而非二选一切换；
// 个人账号已按需求移除，见组件测试守护
useSeo('CONTACT')
const { t } = useI18n()
</script>

<template>
  <AppHeader />
  <main class="contact">
    <div class="inner">
      <h1 class="title">{{ t('contact.title') }}</h1>
      <p class="intro">{{ t('contact.intro') }}</p>

      <!-- 上排：书面支持（邮件）+ 线上社区（Discord） -->
      <div class="cards cards--top">
        <article class="card card--email">
          <span class="icon icon--email" aria-hidden="true">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </span>
          <p class="label label--accent">{{ t('contact.emailLabel') }}</p>
          <a :href="`mailto:${SUPPORT_EMAIL}`" class="email">{{ SUPPORT_EMAIL }}</a>
          <p class="desc">{{ t('contact.emailDesc') }}</p>
        </article>

        <article class="card card--discord">
          <span class="icon icon--discord" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .078-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.009c.12.099.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"
              />
            </svg>
          </span>
          <p class="label">{{ t('contact.discordLabel') }}</p>
          <p class="desc">{{ t('contact.discordDesc') }}</p>
          <a :href="DISCORD_INVITE_URL" target="_blank" rel="noopener" class="discord-link">
            {{ t('contact.discordJoin') }}
            <span aria-hidden="true">→</span>
          </a>
        </article>
      </div>

      <!-- 下排：两个扫码渠道并列，各司其职——飞书群做社区交流，微信对接企业与团队 -->
      <div class="cards cards--qr">
        <article class="card card--qr card--feishu">
          <div class="qr-head">
            <span class="icon icon--feishu" aria-hidden="true">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </span>
            <div class="qr-title">
              <p class="label">{{ t('contact.feishuLabel') }}</p>
              <span class="tag tag--feishu">{{ t('contact.feishuTag') }}</span>
            </div>
          </div>
          <img :src="feishuQrUrl" :alt="t('contact.feishuQrAlt')" class="qr-img qr-img--feishu" />
          <p class="desc desc--center">{{ t('contact.feishuDesc') }}</p>
        </article>

        <article class="card card--qr card--wechat">
          <!-- 网点纹理：与 Hero 的波普 halftone 同一母题——二维码本身就是点阵 -->
          <div class="qr-dots" aria-hidden="true" />
          <div class="qr-head">
            <span class="icon icon--wechat" aria-hidden="true">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z" />
                <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" />
              </svg>
            </span>
            <div class="qr-title">
              <p class="label">{{ t('contact.wechatLabel') }}</p>
              <span class="tag tag--wechat">{{ t('contact.wechatTag') }}</span>
            </div>
          </div>
          <img :src="wechatQrUrl" :alt="t('contact.wechatQrAlt')" class="qr-img qr-img--wechat" />
          <!-- i18n-t 具名插槽把「可点击复制的微信号」嵌进译文 -->
          <i18n-t keypath="contact.wechatDesc" tag="p" scope="global" class="desc desc--center">
            <template #n>
              <CopyIdButton
                :value="WECHAT_ID"
                :label="t('contact.wechatCopyAria')"
                :copied-label="t('contact.copied')"
              />
            </template>
          </i18n-t>
          <p class="note">{{ t('contact.wechatNote') }}</p>
        </article>
      </div>
    </div>
  </main>
  <AppFooter />
</template>

<style scoped>
.contact {
  background: var(--bg);
  padding: 96px 44px 120px;
  min-height: calc(100vh - 74px);
}

.inner {
  max-width: 1140px;
  margin: 0 auto;
}

.title {
  margin: 0;
  font: 500 64px var(--font-serif);
  letter-spacing: -0.015em;
  color: var(--text);
}

.intro {
  margin: 26px 0 0;
  max-width: 560px;
  font: 400 18px var(--font-sans);
  line-height: 1.65;
  color: var(--text2);
}

/* 两排网格：上排邮件主卡（宽）+ Discord，下排两张二维码卡等宽并列 */
.cards {
  display: grid;
  gap: 28px;
}

.cards--top {
  margin-top: 56px;
  grid-template-columns: 1.55fr 1fr;
}

.cards--qr {
  margin-top: 28px;
  grid-template-columns: 1fr 1fr;
}

.card {
  border-radius: 20px;
  padding: 40px 36px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}

.card--email {
  background: var(--accent-soft);
  border: 1px solid var(--accent-border);
  justify-content: center;
}

.card--discord {
  background: var(--card);
  border: 1px solid var(--border);
  justify-content: center;
}

.icon {
  width: 46px;
  height: 46px;
  border-radius: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
}

.icon--email {
  background: var(--accent-soft2);
  color: var(--accent);
}

/* 各渠道品牌色：局部固定色，不随主题变量走 */
.icon--discord {
  color: #5865f2;
  background: rgba(88, 101, 242, 0.1);
}

.icon--feishu {
  color: #3370ff;
  background: rgba(51, 112, 255, 0.1);
}

.icon--wechat {
  color: #07c160;
  background: rgba(7, 193, 96, 0.1);
}

.discord-link {
  margin-top: 4px;
  font: 600 17px var(--font-sans);
  color: #5865f2;
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.discord-link:hover {
  text-decoration: underline;
}

.card--qr {
  position: relative;
  overflow: hidden;
  background: var(--card);
  border: 1px solid var(--border);
  align-items: center;
  text-align: center;
  gap: 20px;
}

/* 签名装饰：薄荷网点纹理，复用 Hero 的 halftone 手法（QR 码即点阵，同一视觉语言） */
.qr-dots {
  position: absolute;
  right: -90px;
  top: -70px;
  width: 300px;
  height: 300px;
  background: linear-gradient(150deg, var(--accent-deep) 0%, var(--accent) 45%, transparent 92%);
  -webkit-mask-image: radial-gradient(#000 2px, transparent 2.2px);
  mask-image: radial-gradient(#000 2px, transparent 2.2px);
  -webkit-mask-size: 18px 18px;
  mask-size: 18px 18px;
  opacity: 0.16;
  pointer-events: none;
}

.qr-head {
  position: relative;
  display: flex;
  align-items: center;
  gap: 14px;
}

.qr-head .icon {
  margin-bottom: 0;
}

.qr-title {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
}

/* 用途标签：一眼区分两个扫码渠道的分工 */
.tag {
  padding: 3px 10px;
  border-radius: 999px;
  font: 600 12px var(--font-sans);
  letter-spacing: 0.02em;
}

.tag--feishu {
  color: #3370ff;
  background: rgba(51, 112, 255, 0.1);
}

.tag--wechat {
  color: #07a854;
  background: rgba(7, 193, 96, 0.1);
}

/* 二维码原图自带白底名片版式，深色主题下保持白底以保证可扫描；
   两张原图宽高比不同，按同一高度对齐让两卡视觉齐平 */
.qr-img {
  position: relative;
  height: 340px;
  width: auto;
  max-width: 100%;
  object-fit: contain;
  border-radius: 16px;
  border: 1px solid var(--border);
  background: #fff;
  box-shadow: 0 6px 22px rgba(0, 0, 0, 0.07);
}

.desc--center {
  position: relative;
  text-align: center;
  max-width: 440px;
}

/* 微信加好友备注提示：强调色小条，避免淹没在说明文字里 */
.note {
  position: relative;
  margin: -6px 0 0;
  padding: 8px 14px;
  border-radius: 10px;
  background: var(--accent-soft);
  border: 1px solid var(--accent-border);
  font: 500 14px var(--font-sans);
  line-height: 1.5;
  color: var(--text);
}

.label {
  margin: 0;
  font: 600 12px var(--font-sans);
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--text2);
}

.label--accent {
  color: var(--accent);
}

.email {
  font-weight: 500;
  font-size: clamp(26px, 2.8vw, 34px);
  font-family: var(--font-serif);
  color: var(--text);
  transition: color 0.18s ease;
}

.email:hover {
  color: var(--accent);
}

.desc {
  margin: 0;
  font: 400 15px var(--font-sans);
  line-height: 1.6;
  color: var(--text2);
}

@media (max-width: 860px) {
  .contact {
    padding: 64px 24px 88px;
  }

  .title {
    font-size: 44px;
  }

  .cards--top,
  .cards--qr {
    grid-template-columns: 1fr;
  }

  .cards--qr {
    margin-top: 28px;
  }

  .card {
    padding: 32px 28px;
  }

  .qr-img {
    height: 260px;
  }
}
</style>
