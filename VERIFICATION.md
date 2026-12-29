# Verification

本次记录是 2026-12-29 在本机对 Kettlefold 题目包做的最终干净复测。所有命令都在 `reference/` 执行；先生成/更新了 `reference/artifacts/` 下的 4 份报告。

## 1. 环境

| 项 | 值 |
| --- | --- |
| 操作系统 | Windows 11 x64 |
| Node.js | 24.14.0 |
| npm | 11.9.0 |
| Playwright | 1.62.0 |
| Chromium | 151.0.7922.34 |
| 参考视口 | 390 × 844，DPR 1 |
| 语言/时区 | en-US / UTC |
| 动效偏好 | `prefers-reduced-motion: reduce` |
| 依赖状态 | `package-lock.json` 锁定，`npm ci` 全新安装 |

## 2. 干净复测

复测前删除 `reference/node_modules`、`reference/dist`、`reference/test-results`、`reference/artifacts`，然后：

```bash
cd reference
npm ci
npm run verify
```

结果：

- `npm ci`：新增 **81** 个包，审计 82 个包，**0 vulnerabilities**，退出 0。
- `npm run verify`：退出 0，包含输入检查 → 构建 → 35 个 Playwright 用例 → 5 张图回归 → 首屏测量。
- 复测中没有使用后端、数据库、有效凭证或外部网络；运行期请求全部同源。
- 生成物在 `reference/artifacts/`，路径已在生成后做本机路径清理；本文件不包含本机绝对路径。

## 3. 结果总表

| 检查 | 结果 | 证据 |
| --- | --- | --- |
| 输入完整性 | `check-inputs` **68/68**；4 配方 / 16 步骤 / 18 图标 / 3 插画 / 5 图 / 31 个 rubric 门禁 | [input-check.json](reference/artifacts/input-check.json) |
| TypeScript | `tsc --noEmit` 通过 | `npm run build` 输出 |
| 生产构建 | 55 modules；HTML 0.65 kB；CSS 18.81 kB（gzip 4.17 kB）；JS 168.07 kB（gzip 52.61 kB） | `npm run build` 输出 |
| Playwright | **35/35 passed**，0 failed / 0 skipped / 0 flaky，20.3s | [e2e-report.json](reference/artifacts/e2e-report.json) |
| axe-core | 4 个无障碍用例覆盖 6 次扫描（首页、详情、详情收藏后、计时 idle、running、complete），**0 violations** | [e2e-report.json](reference/artifacts/e2e-report.json) |
| 5 张参考图 | **5/5 pass**，全部 **0/329,160 px（0.0000%）**，容差 0.5% | [visual-report.json](reference/artifacts/visual-report.json) |
| 首屏传输 | 5 个请求，总计 **143,745 B**；JS 52,612 B；CSS 4,174 B；字体 84,812 B（2 个文件） | [initial-load.json](reference/artifacts/initial-load.json) |
| 本地存储 | 只写 `kettlefold:favorites`；收藏用例验证刷新保持、撤销与按配方隔离 | [e2e-report.json](reference/artifacts/e2e-report.json) |
| 外部请求 | 0 个外部域名请求；0 console error；0 pageerror；0 失败请求 | runtime.spec.ts + [initial-load.json](reference/artifacts/initial-load.json) |

参考图的最终环境为：Chromium 151.0.7922.34、Playwright 1.62.0、Windows 11 x64、Device Scale Factor 1、视口 390×844、`en-US`、UTC、`reduced-motion: reduce`。

## 4. 测试清单（35）

| 文件 | 用例 | 关注点 |
| --- | ---: | --- |
| `tests/home.spec.ts` | 4 | 首页内容、4/1/2/1 筛选计数、主视觉/行链接、筛选不改变主视觉 |
| `tests/recipe.spec.ts` | 6 | 详情数据、非 Aster 配方、收藏持久化、返回/开始、未知路由回退、4 配方步骤/风味计数 |
| `tests/timer.spec.ts` | 9 | 初始暂停、wall-clock 开始/暂停/恢复、72s→02:18、45/95/150s 边界、重置、完成、Done、离开再进入、选中配方总时长 |
| `tests/keyboard.spec.ts` | 2 | 键盘激活筛选与计时控制；Tab 焦点环 2px |
| `tests/layout.spec.ts` | 4 | 390×844 五态不滚动、320/430 不横向溢出、桌面 430px 居中 |
| `tests/tokens.spec.ts` | 3 | 浅色/深色/详情颜色、字号、关键几何 |
| `tests/a11y.spec.ts` | 4 | 6 次 axe 扫描全部 0 violations；收藏状态变化后标签正确 |
| `tests/runtime.spec.ts` | 3 | 本地字体、无外部请求、标题更新、全流程 0 错误 |
| **合计** | **35** | |

计时语义的额外关键点：

- 初始 `remaining = totalSeconds`，不自动开始。
- 计时按 `Date.now()` 与 deadline 计算，不按 interval 次数累加。
- 72 秒后 `02:18`、进度 `aria-valuenow=34`；完成后 `00:00`、进度 100。
- 完成后 `Brew again` 重置；`Done` 回首页；离开计时页不保留状态。

## 5. 视觉回归

`node scripts/visual-check.mjs` 在 390×844 下逐张对比：

| 参考图 | 差异像素 | 比例 | 结果 |
| --- | ---: | ---: | --- |
| `home-390x844.png` | 0 / 329,160 | 0.0000% | pass |
| `recipe-aster-vale-390x844.png` | 0 / 329,160 | 0.0000% | pass |
| `brew-idle-390x844.png` | 0 / 329,160 | 0.0000% | pass |
| `brew-running-390x844.png` | 0 / 329,160 | 0.0000% | pass |
| `brew-complete-390x844.png` | 0 / 329,160 | 0.0000% | pass |

pixelmatch 阈值 0.1，最大允许差异比例 0.5%。截图与 diff 图在 `reference/artifacts/screenshots/` 与 `reference/artifacts/visual-diffs/`（`verify` 生成）。

## 6. 无障碍与键盘

- 首页、详情（含收藏态）、计时 idle/running/complete 共 6 次 axe 扫描，0 violations；未屏蔽 color-contrast 规则。
- 除 axe 外：图标按钮均为带名称的 `button`/`a`；筛选有 `aria-pressed`；收藏有 `aria-pressed` 与动态 `aria-label`；当前计时步骤有 `aria-current="step"`；进度环为 `role="progressbar"`；`role="status"` 实时区在就绪、运行、暂停、完成时更新；`aria-label` 固定为 `Start timer`/`Pause timer`/`Brew again`/`Reset timer`/`Done, back to home`。
- 键盘：焦点到筛选按钮后 Space/Enter 切换；焦点到计时主按钮后 Space 开始/暂停；Tab 到第一项时 outline 为 2px solid（浅色 `#1D4ED8`，深色 `#F4CC83`）。
- 触摸目标：图标按钮/收藏 44×44；计时主按钮 68×68；开始按钮 52px 高；筛选项 38px 高。
- `prefers-reduced-motion`：CSS 媒体查询把过渡/动画压到 0.01ms；本包没有循环动画或仅靠动画传达的状态。

## 7. 复跑方式

```bash
cd reference
npm ci
npm run verify
```

单独命令：

```bash
npm run check:inputs   # 通过根 scripts/check-inputs.mjs
npm run test:e2e       # 构建 + 35 个 Playwright 用例 + 报告路径清理
npm run check:visual   # 只跑 5 张图回归（需要已构建）
npm run measure:initial
npm run capture:reference   # 仅维护者在需要刷新基线时使用；会重写 task/images
```

根目录的 `node scripts/render-rubric.mjs` 从 JSON 重新生成 rubric.md；`node scripts/sync-inputs.mjs` 从 SVG 源重建图标/插画并复制数据到 reference。

## 8. 未验证项与已知限制

- 只在 Chromium 151 上做过自动化验证；Firefox、Safari、真实 iOS/Android 设备与真机屏幕阅读器未验证。
- 像素基线对操作系统字体栅格化、Chromium 版本与 DPR 敏感；换环境时以 rubric V1–V8 的结构断言和并排截图为准。`→` 字符由系统字体回退，可能随 OS 有细微差异。
- 320×568 只断言“不横向溢出”；该高度允许纵向滚动，没有要求全内容一屏。
- 状态栏、底部指示条与图标是视觉外壳，不读取设备电量/信号。
- 计时在标签页被挂起或设备休眠后的恢复未专门做长时间实测；实现使用 wall-clock deadline，回到前台会按当前时间重算。
- 没有后端、账号、支付、通知、数据库、真实咖啡数据或外部网络；唯一持久化是收藏。
- 这是 AI 生成的原创合成题，不是真实委托脱敏，也没有真人设计师/工程师署名；详见 [PROVENANCE.md](PROVENANCE.md)。该来源路径的差异已明示，未用虚构材料补齐。
