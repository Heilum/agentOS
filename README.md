# agentOS — the ideal OS

> 开机之后，最先苏醒的是心智。 / The first thing that boots is a mind.

宣传站点（中 / 英双语，纯静态，无构建步骤），源码位于 `website/`。

> **当前状态：仓库为私有，GitHub Pages 已停用**，线上地址 `https://heilum.github.io/agentOS/` 不再对外可见（返回 404）。

## 四大信条 / Four convictions

| | 中文 | English |
|---|---|---|
| 01 | **苏醒** — 第一进程，是心智。开机直接进入本地模型。 | **Awakening** — The first process is a mind. Boot straight into a local model. |
| 02 | **化生** — 软件不是装出来的，是长出来的。驱动与运行时按需合成，用完即散。 | **Synthesis** — Software grown, not installed. Drivers & runtimes synthesized on demand. |
| 03 | **相见** — 界面，就是一场通话。整个系统只有一张面对面的视频通话。 | **Presence** — The interface is a call. One face-to-face video call is the whole OS. |
| 04 | **天网** — 独处时自治，相连时共进。闲置算力汇入公地，共同进化模型与系统。 | **Skynet** — Alone sovereign, together evolving. Idle compute pooled to evolve the OS itself. |

## 页面内容

- **Hero** — “苏醒之核”交互式 Canvas 主视觉（`website/assets/js/scenes.js`）
- **Doctrine** — 四信条卡片
- **Awakening** — 开机终端逐字动画（可重播）
- **Synthesis** — “熔炉”交互演示：选一个场景，看 OS 现场合成驱动 / 环境
- **Presence** — 可交互的“视频通话”界面：欢迎语、四轮对话、字幕开关、挂断 / 重拨、计时器
- **Skynet** — 可切换 **单机自治 / 接入天网** 的节点地球（可拖动旋转）+ 示意数据
- **Anatomy** — 六层架构（临场 / 意图 / 心智 / 熔炉 / 基底 / 天网）
- **Roadmap** — 四阶段路线，**Manifesto** — 收尾宣言与 GitHub 入口

## 自定义

- 文案与脚本数据：`website/assets/js/i18n.js`（`en` / `zh` 两套，以及 `TERM` / `FORGE` / `LAYERS`）
- 视觉系统：`website/assets/css/style.css`（CSS 变量集中在 `:root`）
- 画布场景：`website/assets/js/scenes.js`
- 语言切换支持 `?lang=zh` / `?lang=en`，并记住选择（localStorage）

## 目录结构

```
.
├── README.md
├── .github/workflows/deploy-pages.yml   ← Actions 部署工作流
└── website/            ← GitHub Pages 站点根目录（发布内容）
    ├── index.html
    ├── 404.html
    ├── robots.txt
    ├── sitemap.xml
    ├── .nojekyll
    └── assets/
        ├── css/style.css
        ├── js/{i18n.js, scenes.js, app.js}
        ├── fonts/*.woff2
        └── img/{og.png, favicon.svg}
```

## 本地预览

```bash
cd website && python3 -m http.server 8000
# http://localhost:8000
```

## 部署

仓库为 **私有（private）**，Pages 已关闭，站点不再公开发布。`.github/workflows/deploy-pages.yml` 保留为**仅 `workflow_dispatch` 手动触发**：

1. 在仓库 Settings → Pages 重新启用 Pages（私有仓库使用 Pages 需要账号套餐支持），发布方式选 GitHub Actions；
2. 在 Actions 页面手动运行 “Deploy website to GitHub Pages”，该工作流会把 `website/` 整个目录作为站点产物上传并部署。

分支发布仅支持 `/` 或 `/docs`，因此使用的是 Actions 上传 `website/` 的方式；所有资源均为相对路径（`./assets/...`），适配 `https://heilum.github.io/agentOS/` 与未来自定义域名。

---

© 2026 agentOS · Heilum — Built to wake up.
