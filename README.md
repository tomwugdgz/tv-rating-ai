# TV-Rating AI · 中国电视收视智能跟踪与 AI 推荐系统

广电全栈数据智能决策平台 · 实时收视 + AI 预测 + 舆情 + 排播推荐 + AI 导师

## 技术栈

- 前端：React 18 + Vite 5 + TypeScript 5 + Tailwind 3 + Recharts 2 + motion 11 + clsx
- 后端：Node.js + Express 4 + TypeScript 5 + @anthropic-ai/sdk 0.27 + openai 4.55
- 构建：Vite (前端) + esbuild (后端 CJS)
- 端口：0.0.0.0:5200（**注意**：3000 端口已被 sandbox 占用，配置到 5200；可通过 `PORT=` 环境变量覆盖）

## 快速开始

```bash
# 1. 安装依赖
npm install

# 2. 配置环境变量（可选）
cp .env.example .env
# 编辑 .env 设置 ANTHROPIC_API_KEY + ANTHROPIC_BASE_URL（MiniMax / MiniMax）
# 不设也能跑，走 mock 兜底

# 3. 开发模式
npm run dev

# 4. 生产构建
npm run build

# 5. 启动服务
npm run start
```

启动后访问 http://127.0.0.1:5200

> 若 5200 也被占用：`PORT=5500 npm run start` 即可。

## 5 大业务模块

| 路由 | 模块 | 功能 |
|------|------|------|
| / | Dashboard | 全国频道实时排名 / 地区收视 / 排播时间轴（5s 轮询） |
| /predict | Predict | 24h 收视趋势预测 · 含 95% 置信区间 · 驱动因素归因 |
| /sentiment | Sentiment | 微博/抖音/小红书舆情 · 情绪三色饼 · 热评流 · 关键词云 |
| /recommend | Recommend | 受众标签组合 → AI 召回排播方案 · 评分排序 |
| /chat | Chat | 广电 AI 导师 · 多轮对话 · 滑动窗口 20 条 |

## API 端点

### GET /api/data
返回完整数据聚合（channels / programs / regions / sentiment）。

### POST /api/predict
请求体：`{ channelId: string, horizonHours: 6|12|24 }`
返回：`{ forecast: ForecastPoint[], drivers: string[] }`

### POST /api/recommend
请求体：`{ channelId?, audience: string[], timeSlot: 'prime'|'day'|'late', goals: string[] }`
返回：`AIRecommendation[]`

### POST /api/chat
请求体：`{ sessionId?: string, message: string }`
返回：`{ reply: string, sessionId: string }`

## AI 降级链

`src/server/lib/geminiClient.ts`（文件名保留，内部已切到 MiniMax / MiniMax）实现 **双协议 × 3 模型 = 6 次降级尝试**：

| 顺序 | 协议 | 模型 |
|------|------|------|
| 1 | Anthropic | `MiniMax-Text-01` |
| 2 | OpenAI    | `MiniMax-Text-01` |
| 3 | Anthropic | `MiniMax-Text-01`（热备） |
| 4 | OpenAI    | `MiniMax-Text-01`（热备） |
| 5 | Anthropic | `abab6.5s-chat`（轻量） |
| 6 | OpenAI    | `abab6.5s-chat`（轻量） |
| 7 | —         | 本地 mock 兜底 |

每一步捕获 503 / 429 / high demand / ECONNRESET / ETIMEDOUT / fetch failed 等可重试错误，全部失败后落到 mock。

未配置 `ANTHROPIC_API_KEY` 时直接走 mock 并 console.warn 提示。

支持的 MiniMax 环境变量：

- `ANTHROPIC_BASE_URL`（默认 `https://api.minimaxi.com/anthropic`）
- `OPENAI_BASE_URL`（默认 `https://api.minimaxi.com/v1`）
- `ANTHROPIC_API_KEY`（与 `MINIMAX_API_KEY` 等价，二选一）

## 目录结构

```
src/
  components/
    layout/   # Layout / Sidebar / Header
    ui/       # Card / Badge / Stat / Sparkline / Toast
    dashboard/
    predict/
    sentiment/
    recommend/
    chat/
  pages/      # Dashboard / Predict / Sentiment / Recommend / Chat
  hooks/      # useApi / usePolling / useChat
  contexts/   # ToastContext
  lib/        # api.ts / format.ts
  server/
    routes/
    services/
    middleware/
    lib/       # geminiClient.ts (核心) / prompts.ts / sessions.ts
  styles/     # globals.css (Tailwind directives)
  types/      # 全局类型
  data.ts     # 静态数据 (34 频道 / 56 节目 / 28 地区 / 15 舆情)
  router.tsx
  App.tsx
  main.tsx
server.ts
esbuild.config.mjs
vite.config.ts
```

## 设计规范

- 主题：Cosmic Slate Dark（黑底 + 红色品牌 + 绿色点缀）
- 字体：JetBrains Mono（指标）/ Inter（正文）/ Space Grotesk（标题）
- 单文件 ≤ 200 行（除 data.ts）
- 组件不裸 fetch · 走 `src/lib/api.ts`
- 错误统一 ApiResponse + Toast

## 冒烟测试

```bash
npm run start &
curl http://127.0.0.1:3000/api/data
curl -X POST http://127.0.0.1:3000/api/predict \
  -H "Content-Type: application/json" \
  -d '{"channelId":"cctv1","horizonHours":24}'
curl -X POST http://127.0.0.1:3000/api/recommend \
  -H "Content-Type: application/json" \
  -d '{"audience":["Z世代"],"timeSlot":"prime","goals":["提升收视"]}'
curl -X POST http://127.0.0.1:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"今晚黄金档策略"}'
```