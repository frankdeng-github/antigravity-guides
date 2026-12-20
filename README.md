# Stitch × Remotion 实战指南仓库

> 一套基于真实 MCP 工具调用、官方 `stitch-skills` 与 `remotion-skills` 实测产出的工程化参考手册，涵盖 **UI 设计生成 → 多页应用落地 → 演示视频渲染** 全链路。

---

## 文档导航

| 文档 | Markdown 源文件 | 本地可视化 HTML（含侧边目录与 Mermaid 图） | 核心内容 |
| :--- | :--- | :--- | :--- |
| **Google Stitch 实战指南** | [docs/stitch-guide.md](./docs/stitch-guide.md) | [docs/html/stitch-guide.html](./docs/html/stitch-guide.html) | 3 大插件 / 16 项 Skills / 18 个 MCP 工具全表、环境配置、简单落地页与复杂多页 SaaS 端到端实战、多工具组合配方、Anti-Slop 提示词与排障 |
| **Remotion 实战指南** | [docs/remotion-guide.md](./docs/remotion-guide.md) | [docs/html/remotion-guide.html](./docs/html/remotion-guide.html) | Remotion 技能体系与 MCP、数据驱动宣传片实战、Stitch 多屏转 Walkthrough 视频、字幕/地图/交互/SaaS 进阶配方与帧确定性排障 |
| **UI 三件套工作流指南** | — | [docs/html/stitch-emil-antialgorithm-guide.html](./docs/html/stitch-emil-antialgorithm-guide.html) | AntiAlgorithm × Stitch × Emil 去模板味 UI 流水线、Creative/Utility 路由、5 条冲突红线与高频指令 |
| **多 Agent 加速开发实战指南** | — | [docs/html/multi-agent-velocity-guide.html](./docs/html/multi-agent-velocity-guide.html) | macOS × Fedora × `jj` 三层闭环全链路架构图、4 大 Skill 分工、7 步加速流与每步可复制 AI 对话模板、熔断救援与安全护栏 |

---

## 仓库结构

```text
stitch-remotion-guide/
├── README.md                       # 本导航主页
├── docs/
│   ├── stitch-guide.md             # Google Stitch 实战指南（Markdown）
│   ├── remotion-guide.md           # Remotion 实战指南（Markdown）
│   └── html/
│       ├── stitch-guide.html       # 离线可打开的 Stitch 指南网页
│       └── remotion-guide.html     # 离线可打开的 Remotion 指南网页
├── assets/
│   ├── stitch-simple/              # 案例 1（简单落地页）真实 DESIGN.md、HTML 与 PNG 截图
│   ├── stitch-complex/             # 案例 2（多页 SaaS 控制台）SITE.md、DESIGN.md、多屏 HTML/PNG 与应用截图
│   └── remotion/                   # Remotion 实战渲染的 MP4、GIF 预览与关键帧截图
├── demos/
│   ├── saas-react/                 # 从 Stitch 多屏转换而成的可运行 Vite + React + TS 应用
│   ├── remotion-promo/             # Remotion 数据驱动宣传片工程（输出 promo.mp4）
│   └── remotion-walkthrough/       # Stitch 多屏 → Remotion 走查视频工程（输出 walkthrough.mp4）
├── notes/                          # 实测过程原始记录（提示词、ID、耗时、ffprobe 指标与踩坑）
└── scripts/
    └── build_html.mjs              # Markdown → 自包含 HTML 构建脚本（自动校验并内联 Mermaid SVG）
```

---

## 实战 Demo 工程与原始记录

| 模块 | 路径 | 说明 |
| :--- | :--- | :--- |
| **Stitch 简单落地页产物** | [assets/stitch-simple/](./assets/stitch-simple/DESIGN.md) | `Kestrel Studio` 的 `DESIGN.md`、初稿 HTML/PNG、2 组变体及精修对比截图 |
| **Stitch 复杂控制台产物** | [assets/stitch-complex/](./assets/stitch-complex/SITE.md) | `SignalLedger` 的 `SITE.md`、`DESIGN.md`、5 个核心桌面屏 + 编辑/变体 + 应用截图 |
| **SaaS React 演示应用** | [demos/saas-react/package.json](./demos/saas-react/package.json) | 基于 `stitch::react-components` 转换的 5 路由 Vite + React + TS 应用 |
| **Remotion 宣传片工程** | [demos/remotion-promo/package.json](./demos/remotion-promo/package.json) | Remotion 4.0.547 数据驱动宣传片工程，产物见 [promo.mp4](./assets/remotion/promo.mp4) 与 [promo-preview.gif](./assets/remotion/promo-preview.gif) |
| **Remotion 走查视频工程** | [demos/remotion-walkthrough/package.json](./demos/remotion-walkthrough/package.json) | 消费 Stitch 与 React 截图的 Walkthrough 视频工程，产物见 [walkthrough.mp4](./assets/remotion/walkthrough.mp4) 与 [walkthrough-preview.gif](./assets/remotion/walkthrough-preview.gif) |
| **原始实测笔记** | [notes/stitch-simple.md](./notes/stitch-simple.md) · [notes/stitch-complex.md](./notes/stitch-complex.md) · [notes/remotion.md](./notes/remotion.md) | 完整 MCP 参数、Screen ID、构建日志、`ffprobe` 指标与避坑记录 |

---

## 本地构建 HTML 文档

仓库提供可复用的构建脚本 [scripts/build_html.mjs](./scripts/build_html.mjs)，可将 `docs/*.md` 编译为样式统一、带侧边栏目录与离线 Mermaid SVG 图表的本地网页：

```bash
# 默认构建 docs/stitch-guide.md 与 docs/remotion-guide.md
node scripts/build_html.mjs

# 仅构建单个文件
node scripts/build_html.mjs docs/stitch-guide.md
```

构建后可直接在浏览器打开 `docs/html/stitch-guide.html` 与 `docs/html/remotion-guide.html`（所有资源均使用相对路径，无需启动额外服务器即可本地预览）。
