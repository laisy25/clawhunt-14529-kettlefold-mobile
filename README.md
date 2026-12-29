# Kettlefold · 手冲咖啡移动端界面复刻

**Visual Coding · 参考设计复刻 · 移动端界面复刻 · 中等**

一道可直接投入训练/评测的 Visual Coding 题目：给定 5 张 390×844 参考图、一套设计令牌、4 个合成配方与 18 个图标 / 3 张插画，用 **React 18 + TypeScript + Vite** 复刻 Kettlefold 的三屏手冲咖啡流程——首页选配方、配方详情、冲煮计时器——并让筛选、收藏、路由、计时状态机、键盘操作与像素基线都可验证。

- 公开仓库：<https://github.com/laisy25/clawhunt-14529-kettlefold-mobile>
- 在线演示：<https://laisy25.github.io/clawhunt-14529-kettlefold-mobile/>（`#/`、`#/recipe/aster-vale`、`#/brew/aster-vale`）

<p>
  <img src="task/images/home-390x844.png" width="31%" alt="Kettlefold 首页" />
  <img src="task/images/recipe-aster-vale-390x844.png" width="31%" alt="Aster Vale 配方详情" />
  <img src="task/images/brew-running-390x844.png" width="31%" alt="冲煮计时进行中" />
</p>

> **来源披露（先读）**：本包是 **AI 生成的原创合成题**，不是真实客户委托的脱敏，也没有真人设计师/前端工程师参与制作或署名。品牌、配方、数据、图标、插画、文案与界面均为本包内原创/合成。若验收要求来源必须为“真实委托脱敏”或“人类从业者按真实项目制作”，本包**不满足**该条件；本包不会用虚构的客户、署名或履历补齐。详见 [PROVENANCE.md](PROVENANCE.md)。

## 四部分（一仓库齐全）

| 部分 | 位置 | 内容 |
| --- | --- | --- |
| 1. 原始需求 | [task/brief.md](task/brief.md) | 三轮演进：页面落地 → 行为接通 → 验收口径；虚构品牌与合成需求 |
| 2. 输入素材 | [task/spec.md](task/spec.md)、[task/design-tokens.json](task/design-tokens.json)、[task/images/](task/images/)、[task/icons/](task/icons/)、[task/art/](task/art/)、[task/data/recipes.json](task/data/recipes.json) | 权威规格、令牌、5 张参考图、18 个图标、3 张插画、4 个配方 × 4 步 |
| 3. 参考成品 | [reference/](reference/README.md) | React 18.3.1 + TypeScript 5.9.3 + Vite 6.4.6；3 条路由、5 个状态、35 个 Playwright 用例、5 图回归、首屏测量 |
| 4. 验收 rubric | [task/rubric.md](task/rubric.md)、[task/rubric.json](task/rubric.json) | 36 条：C 5 + V 9 + F 10 + Q 7 = **31 个门禁**，另 E 5 条参考实测证据；全部是/否 |

素材来源、训练/评测/改写许可与 AI 制作披露：[PROVENANCE.md](PROVENANCE.md)；第三方许可：[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。许可证全文在 [task/licenses/](task/licenses/)。

## 为什么是“中等”

- **不是一张静态稿**：首页、详情、计时三段路由互相连接；筛选、收藏、开始冲煮、完成、重置都是真实状态；4 个配方都从数据读取，不是把 Aster Vale 写死。
- **计时器有可判定的时间语义**：初始暂停；按 wall clock 倒计时；Step 01/02/03/04 在 45/95/150 秒切换；72 秒时必须显示 02:18 与 34% 进度；到 0 自动完成；离开再回来重置。用固定时钟即可复现。
- **视觉是可锁定的**：5 张 390×844 参考图、完整令牌、固定字号与 18 个图标 / 3 张插画；390×844 不滚动，320–430px 不横向溢出。
- **工程是可验收的**：无 UI 组件库 / CSS 框架；无外部请求；axe-core 0 违规；键盘可操作；首屏传输与构建产物预算可测；README、VERIFICATION、package-lock 与复跑命令齐全。

## 快速验证

```bash
cd reference
npm ci
npm run verify
```

参考环境（Windows 11 x64、Node 24.14.0、npm 11.9.0、Playwright 1.62.0 / Chromium 151.0.7922.34）的实测结果：

| 检查 | 结果 | 证据 |
| --- | --- | --- |
| 干净安装与构建 | `npm ci` 81 个包；`tsc --noEmit && vite build` 成功 | [VERIFICATION.md](VERIFICATION.md) |
| Playwright | **35/35 通过**，0 failed / 0 skipped / 0 flaky | [e2e-report.json](reference/artifacts/e2e-report.json) |
| axe-core | 6 次扫描，**0 violations** | e2e-report + [VERIFICATION.md](VERIFICATION.md) |
| 5 张参考图像素回归 | **5/5，0/329,160 像素差异（0.0000%）**，容差 0.5% | [visual-report.json](reference/artifacts/visual-report.json) |
| 输入完整性 | `check-inputs` 通过：4 配方 / 16 步 / 18 图标 / 3 插画 / 5 图 | [input-check.json](reference/artifacts/input-check.json) |
| 首屏传输 | 5 个请求，**143,745 B**；JS 52,612 B；CSS 4,174 B；字体 84,812 B | [initial-load.json](reference/artifacts/initial-load.json) |

> 说明：像素基线对环境敏感（Chromium 151、DPR 1、390×844、en-US、UTC、reduced-motion）。换环境时以 rubric 的 V1–V8 结构断言与并排截图为主；详见 [VERIFICATION.md](VERIFICATION.md) 与 [reference/README.md](reference/README.md)。

## 目录地图

```text
.
├── README.md                    # 本文件：题目总览与入口
├── VERIFICATION.md              # 环境、命令、实测结果、未验证项
├── PROVENANCE.md                # 来源、AI 制作披露、许可与训练授权
├── THIRD_PARTY_NOTICES.md       # 第三方依赖与字体许可
├── LICENSE                      # MIT（代码）+ 内容 CC BY 4.0 说明
├── task/
│   ├── brief.md                 # 原始需求（三轮演进）
│   ├── spec.md                  # 行为/版式/文案/可访问性/测试钩子规格
│   ├── design-tokens.json       # 设计令牌
│   ├── images/                  # 5 张 390×844 参考图
│   ├── icons/                   # 18 个 24×24 图标
│   ├── art/                     # cup / bag / topo 三张插画
│   ├── data/recipes.json        # 4 个配方 × 4 个步骤
│   ├── licenses/                # CC BY 4.0、OFL 1.1、React MIT
│   ├── rubric.md / rubric.json  # 人读 / 机读 rubric
├── reference/                   # 参考实现与验证工具（评测方材料）
│   ├── src/                     # React + TS 源码与本地 SVG 副本
│   ├── tests/                   # 35 个 Playwright 用例
│   ├── scripts/                 # 视觉回归、首屏测量
│   ├── artifacts/               # 构建/测试/视觉/输入检查报告
│   ├── package.json / package-lock.json
│   └── README.md                # 构建、运行、架构与测试说明
└── scripts/
    ├── sync-inputs.mjs          # 生成 SVG 输入并把数据镜像到 reference
    ├── render-rubric.mjs        # rubric.json → rubric.md
    └── check-inputs.mjs         # 题目包静态完整性检查
```

## 评测使用建议

- **解题者输入**：`task/brief.md`、`task/spec.md`、`task/design-tokens.json`、`task/images/`、`task/icons/`、`task/art/`、`task/data/recipes.json`；可给 `task/rubric.md` 的 V/F/Q 判定部分，也可不给，由评测方持有。
- **评测/参考方材料**：`reference/`（参考实现、测试与实测报告）、`task/rubric.json` 的 E 组、`VERIFICATION.md`。不要在作答前把 `reference/` 源码交给解题者。
- **评分**：解题者按 V1–V9、F1–F10、Q1–Q7 共 31 个门禁逐条是/否判定；C1–C5 用于验收题目包本身；E1–E5 只记录本包参考实现结果。
- **视觉**：在文档化环境跑 `npm run verify` 的 visual-check；换环境按 rubric V1–V8 的结构断言 + 并排截图复核。

## 边界与已知限制

- 这是移动端 Web 流程，不是原生 App；状态栏的 `9:41`、信号/Wi-Fi/电池和底部指示条是装饰，不读取设备状态。
- 仅 Chromium（实测 Chromium 151）与 Node ≥20 验证过；Firefox/Safari、真机屏幕阅读器与 320px 以下宽度未实测。
- 计时状态不持久化，离开计时页再回来从初始状态开始；唯一持久化是 `localStorage['kettlefold:favorites']`。
- 没有后端、账号、支付、通知、真实咖啡数据或外部网络；全部配方为合成内容。
- 像素基线依赖 Windows 11 + Chromium 151 + 指定字体；其他环境按结构断言验收。`→` 等少量符号由系统字体回退渲染。
- 本包由 AI 生成，没有真实客户、真人设计师或工程师参与；不满足“真实委托脱敏 / 人类从业者制作”的来源路径，已如实披露。

## 许可

- **代码**（`reference/src`、`reference/scripts`、`reference/tests`、根 `scripts/`）：MIT，见 [LICENSE](LICENSE)。
- **文档、数据、SVG、参考图与参考实现的截图**：CC BY 4.0，见 [task/licenses/CC-BY-4.0.txt](task/licenses/CC-BY-4.0.txt)。
- **字体**：Inter Variable 与 Fraunces Variable，SIL OFL 1.1，见 [task/licenses/Inter-OFL-1.1.txt](task/licenses/Inter-OFL-1.1.txt)、[task/licenses/Fraunces-OFL-1.1.txt](task/licenses/Fraunces-OFL-1.1.txt)。
- **明确许可**：在可授权范围内，允许将本包用于 AI 模型训练、微调、评测、基准、检索增强与改写/再创作；详见 [PROVENANCE.md](PROVENANCE.md)。
- 第三方依赖保留各自许可，见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
