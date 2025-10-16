# ClipBeam

跨设备、低门槛的在线剪贴板项目。根据《specs.MD》推进迭代，当前专注于 **M0** 阶段：匿名房间、文本实时同步的 Web MVP。

## 🗺️ 项目结构

```
infra-clipbeam/
├── apps/
│   └── web/              # Next.js (App Router) Web 客户端
├── docs/
│   └── iteration-plan.md # 当前迭代计划
├── specs.MD              # 产品立项书（权威范围描述）
└── README.md             # 本文件
```

## 🚀 当前迭代目标（M0）
- 支持匿名房间与短链分享（前端已经提供入口，后端接入中）。
- 文本条目在 <300ms 范围内实时同步（本迭代提供 Supabase Realtime 接入骨架，暂以模拟数据回放）。
- PWA 准备与 UI/UX 骨架搭建，为后续小文件与 E2EE 做铺垫。

更多细节见 `docs/iteration-plan.md`。

## 🛠️ 开发环境

### 依赖
- Node.js 20+
- npm 10+

如使用 Supabase，请在 `apps/web` 目录创建 `.env.local`，内容参考：

```
NEXT_PUBLIC_SUPABASE_URL=...       # Supabase 项目 URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=...  # 匿名访问密钥
SUPABASE_SERVICE_ROLE_KEY=...      # 服务端 Key（未来后台/Edge Functions 使用）
```

### 常用命令

在 `apps/web` 目录：

```bash
npm install      # 安装依赖
npm run dev      # 本地开发，默认 http://localhost:3000
npm run build    # 生产构建
npm run start    # 生产模式启动
npm run lint     # ESLint + TypeScript 检查
```

> 提示：首次运行若尚未配置 Supabase 环境变量，房间页面会回放模拟数据以验证 UI 流程。

## 🧱 架构预期（简述）
- **前端**：Next.js (App Router) + Tailwind CSS。App 目录下区分 landing 与 board 页面。
- **实时层**：默认连接 Supabase Realtime；未配置时自动切换到模拟数据，方便离线开发。
- **数据模型**：`boards`、`items` 表结构见 `specs.MD §6.3`。
- **未来增强**：E2EE（WebCrypto）、小文件上传（Supabase Storage）、Tauri 客户端。

## ✅ 质量保障
- `npm run lint`：类型与语法检查。
- 计划引入 Vitest 作为单元测试工具，为实时逻辑与加解密模块提供覆盖。

## 📦 后续行动
- 接入 Supabase Schema/迁移脚本，完成真实数据持久化。
- 引入路由处理器（Route Handlers）实现 `POST /boards/:id/items` 等接口。
- 实现 Presence、限流与滥用治理策略。
- 构建 PWA manifest、离线缓存与弱网重传。

欢迎参与贡献，共建 ClipBeam！
