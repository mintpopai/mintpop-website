# MintPop 官网前端

MintPop 落地页的前端实现，依据设计稿 `Mint Website.dc.html` 还原，采用 Vue3 生态。

## 技术栈

- **Vite** — 构建与开发服务器
- **Vue 3**（`<script setup>` + TypeScript）
- **Vue Router** — 页面路由
- **vue-i18n** — 中英文案词条（`src/locales/`，`en.ts` 为真相源、`zh.ts` 受同构类型约束）
- **vite-ssg** — 构建期把各路由预渲染成静态 HTML（SEO 需要；`dirStyle: nested` 配合 nginx 目录路由）
- **@unhead/vue** — 各页 title/meta/canonical/OG 等 head 管理（依赖范围锁在 v2：vite-ssg 28 只集成 unhead v2，大版本不匹配时 SSG 预渲染的 head 会静默失效，故 `package.json` 用 `^2.x` 天然限定大版本，升级需先确认 vite-ssg 已支持）
- **Vitest + @vue/test-utils** — 单元与组件测试（与源码同目录的 `*.test.ts`）
- **Fontsource** — 字体（Newsreader / Space Grotesk）自托管，随构建产物同源分发，不外链 Google Fonts（大陆被阻断会整页白屏）
- 纯 CSS + CSS 变量驱动的主题系统（无 UI 组件库）

## 工具链与命令（统一走 mise）

工具链版本锁定在 `mise.toml` 的 `[tools]`（Node + pnpm），所有命令以 mise task 形式提供：

```bash
mise run install     # 安装/更新全部依赖
mise run run         # 启动开发服务器
mise run build       # 类型检查 + 生产构建
mise run preview     # 预览生产构建产物
mise run typecheck   # 仅类型检查
mise run lint        # ESLint 代码检查（本地修复加 --fix）
mise run format      # Prettier 统一格式（CI 校验加 --check）
mise run test        # 单元测试（Vitest 单次跑完；本地监听加 --watch）
mise run image       # 本地构建生产镜像
mise run up          # docker compose 拉起部署容器（nginx 暴露 80）
mise run down        # 停止并移除部署容器
mise run release 0.2.0 "本次更新说明"   # 发版：改版本号→提交→打 tag→推送
```

### 本地端口

本项目在本机占用专属端口段 `6260–6269`：

| 端口      | 用途                               |
| --------- | ---------------------------------- |
| 6260      | 开发服务器（`mise run run`）       |
| 6261      | 生产构建预览（`mise run preview`） |
| 6262–6269 | 预留                               |

端口写死在 `vite.config.ts`（`strictPort: true`），被占用时报错退出，不允许自动换端口。

### docker compose 部署

部署机只拉取 CI 已发布的镜像运行（`docker-compose.yml` 不含 `build:`，本地构建用 `mise run image`）：

```bash
docker login ghcr.io                         # 私有镜像，先登录
MINTPOP_TAG=0.1.0 docker compose up -d       # 拉指定版本（默认 latest），宿主端口可用 MINTPOP_PORT 覆盖
```

镜像内为 nginx 托管的静态站点，容器暴露 `80`；构建上下文裁剪走 `Dockerfile.dockerignore`
（per-Dockerfile ignore，BuildKit 优先于仓库根的通用 `.dockerignore`）。

## 国际化（i18n）

- 英文在根路径（`/`、`/legal`…），中文加 `/zh` 前缀（`/zh`、`/zh/legal`…），两套页面均由 vite-ssg 预渲染。
- 语言唯一由 URL 决定：路由 `meta.locale` → router 守卫设置 vue-i18n locale，同一来源驱动 `useSeo` 的本地化 head。
- SEO 按语言输出 title/description/canonical/og:locale，可收录页互挂 hreflang（`x-default` 指英文），sitemap 覆盖两种语言。
- Header 切换器为链接式（爬虫可发现中文页），手动切换记忆偏好（localStorage `mint-locale`），回访时客户端带回偏好语言；首访不自动跳转。
- 404 只预渲染英文一份（nginx `error_page` 单一指向），页内双语同屏；中文字体走系统 CJK 回退，不自托管中文 webfont。

## 部署与发版

- **镜像**：多阶段 `Dockerfile` 产出 nginx 静态镜像，暴露 `80` 端口；单 amd64，私有部署型。
- **CI 门禁**（`ci.yml`）：PR / push main 跑 lint + 单元测试 + 类型检查 + 构建。
- **发版**（`release.yml`）：打 `vX.Y.Z` tag 触发 → 过质量门禁 → 构建并推送镜像到 GHCR
  （`ghcr.io/<owner>/mintpop-website`，非预发布版自动带 `latest`）→ 创建 GitHub Release。
- **GitHub Release 正文** = annotated tag 注释（本次重点，置顶）+ 按提交类型过滤的 changelog
  （只收录 `feat`/`fix`/`perf`/`refactor`/`revert`，过滤 docs/chore/ci 等噪声）。
- 发版统一走 `mise run release <版本号> [说明]`，带「说明」会打 annotated tag 让重点置顶。

## 目录结构

```
src/
├── components/
│   ├── AppHeader.vue          # 顶部导航（含主题切换）
│   ├── AppFooter.vue          # 页脚
│   ├── BrandLogo.vue          # MintPop 品牌标识
│   ├── PlaceholderPage.vue    # 占位页通用组件
│   └── sections/
│       ├── HeroSection.vue          # 首屏 Hero
│       ├── CapabilitiesSection.vue  # 能力卡片
│       └── ModalitiesSection.vue    # 模态卡片
├── composables/
│   ├── useTheme.ts            # 主题（Light/Dark + accent）单例（含同目录守护测试）
│   ├── useLocale.ts           # 语言上下文与偏好（localStorage 记忆、URL 驱动 locale）
│   └── useSeo.ts              # 按路由 key 声明各页 head（meta/canonical/OG）
├── config/
│   ├── locale.ts             # 语言常量与路径派生（英文根 / 中文 /zh 前缀）
│   ├── seo.ts                # 各路由 SEO 文案与 noindex 标记（sitemap 由此派生）
│   └── site.ts               # 站点级常量（域名/控制台地址/可收录路由）
├── locales/                   # 中英词条（en.ts 为真相源，zh.ts 受同构类型约束）
├── router/
│   └── index.ts              # 路由：英文树 + /zh 中文树由 base 表生成
├── styles/
│   ├── theme.css             # Light/Dark 主题变量
│   └── base.css              # 全局基础样式
├── utils/
│   └── safeStorage.ts        # localStorage 安全读写（隐私模式/SSR 下静默回退）
├── views/
│   ├── HomeView.vue          # 落地页
│   ├── LegalView.vue         # 占位
│   ├── LoginView.vue         # 占位
│   ├── RegisterView.vue      # 占位
│   └── NotFoundView.vue      # 404（预渲染出 /404/，nginx error_page 指向它）
├── App.vue
└── main.ts

（单元测试为同目录 *.test.ts，覆盖主题逻辑与 SEO 配置一致性）
```

## 说明

- 设计稿引用的 Legal / Login / Register 三页设计文件暂未提供，当前以占位视图承接对应路由，后续补设计再填充。
- 主题系统完整还原设计稿：支持 Light / Dark 切换（跟随系统偏好并用 `localStorage` 记忆），主题色 `accent` 通过 CSS 变量 `--accent` 可配置。
