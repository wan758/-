# 情绪垃圾桶 Pro

> 烦恼消散，温柔相伴 —— 你的专属治愈空间

面向移动端的轻量 Web 应用：匿名倾诉、AI 暖心回复、同频安慰与解压小站。业务数据默认写入 **Supabase**（PostgreSQL + Auth），未配置环境变量时自动降级为浏览器 **localStorage**，便于本地开发与演示。

![React](https://img.shields.io/badge/React-18.3-blue) ![Vite](https://img.shields.io/badge/Vite-6.x-646cff) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8) ![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3FCF8E)

---

## 项目简介

「情绪垃圾桶 Pro」帮助用户以低压力方式处理情绪：把烦恼写成文字、选择心情标签，获得即时安慰（当前为本地规则 + 可扩展真实大模型 API）；通过「同频安慰」浏览他人匿名吐槽并送出暖心互动；在「解压小站」用仪式感动画与白噪音放松。治愈值与勋章体系增强正向反馈，全程强调匿名与可清除数据。

---

## 功能模块构成

| 模块 | 说明 |
|------|------|
| **开屏** | 品牌展示与进入主流程；在数据初始化完成前按钮为「准备中…」。 |
| **首页** | 治愈值卡片、每日一句、心情快捷入口、功能入口（我的吐槽 / 同频安慰 / 解压小站等）、深浅色切换。 |
| **倾诉** | 选择心情标签（委屈、焦虑、emo、烦躁、失落、难过），输入内容，提交后增加治愈值并跳转反馈页。 |
| **反馈** | 展示 AI 风格安慰文案（`healingApi` 可替换为真实 API），可继续去解压或同频安慰。 |
| **同频安慰** | 优先从 Supabase 随机拉取「他人」未删除吐槽；无数据时回退到本地列表或内置示例。安慰操作增加治愈值。 |
| **解压小站** | 燃烧动画、白噪音开关；完成解压增加治愈值。 |
| **我的吐槽** | 列表展示本人记录，支持删除单条。 |
| **个人中心** | 治愈值、吐槽条数、主题切换、一键清除全部（云端 + 本地）。 |

**数据与同步**

- 已配置 Supabase：匿名登录（Anonymous Auth）→ 自动创建 `user_profiles` → 吐槽写入 `complaints`，治愈流水写入 `healing_records`，个人治愈值在 `user_profiles.healing_value`。
- 未配置：全部存 `localStorage`（键名见 `src/constants/index.js` 中 `STORAGE_KEYS`）。

---

## 技术路线

| 层级 | 选型 |
|------|------|
| 前端框架 | React 18 |
| 构建 | Vite 6 |
| 样式 | Tailwind CSS 3、自定义动画与主题 token（`src/utils/themePalette.js`） |
| 图标 | Lucide React |
| 后端与数据 | **Supabase**：Auth（匿名登录）、PostgreSQL、Row Level Security |
| 客户端 SDK | `@supabase/supabase-js` |
| AI 回复 | `src/lib/healingApi.js`（当前内置文案；可接入 OpenAI / Claude 等） |

**目录结构（核心）**

```
healing-app/
├── src/
│   ├── components/pages/    # 各页面组件
│   ├── constants/           # 路由、心情、白噪音、存储键等
│   ├── hooks/useHealingData.js  # 治愈数据、主题、音效；对接 Supabase / 本地
│   ├── lib/
│   │   ├── supabase.js      # Supabase 客户端与 complaints / healing / auth 封装
│   │   └── healingApi.js    # AI 与每日一句（可替换为真实 API）
│   ├── utils/themePalette.js
│   ├── App.jsx
│   └── index.css
├── supabase/migrations/     # 数据库迁移（RLS、表结构）
└── package.json
```

---

## UI 风格

- **气质**：极简治愈，偏移动端单栏布局，信息密度低、留白充足。
- **色彩**：浅色以奶油白 / 浅灰为底，点缀薄荷绿、雾霾蓝、柔粉渐变；深色模式降低对比、保留渐变强调色。
- **形状**：大圆角（约 20px～28px），卡片与按钮圆润柔和。
- **质感**：卡片常用半透明 + 毛玻璃（`backdrop-blur`）层次。
- **动效**：轻量浮动、渐入、进度条、火焰与开屏进度等，避免刺眼闪烁。

---

## 快速开始

### 安装与本地运行

```bash
npm install
npm run dev
```

浏览器访问终端提示的本地地址（默认 http://localhost:5173）。

### 生产构建

```bash
npm run build
```

产物在 `dist/`。

---

## Supabase 配置（推荐）

1. 在 [Supabase](https://supabase.com) 创建项目，**Authentication → Providers** 中启用 **Anonymous sign-ins**。
2. 使用 Supabase CLI 或控制台 SQL 执行 `supabase/migrations/` 下迁移（建议按文件名顺序）。
3. 在项目根目录创建 `.env`（或 `.env.local`）：

```env
VITE_SUPABASE_URL=https://你的项目.supabase.co
VITE_SUPABASE_ANON_KEY=你的 anon public key
```

4. 重新执行 `npm run dev`。首次打开应用会自动匿名登录并创建个人档案。

**说明**：RLS 策略要求已登录用户只能写入自己的 `user_id`；社区「同频安慰」通过另一条 SELECT 策略读取他人未删除的吐槽。

---

## 隐私与数据

- 匿名模式不收集真实姓名；清除全部将删除本地缓存，并在联网时尽量清空当前匿名账号下的云端吐槽并重置治愈值。
- 接入真实 AI 时，请勿在客户端暴露服务端密钥；应通过 Edge Function 或自有后端转发。

---

## License

MIT
