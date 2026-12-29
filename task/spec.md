# Kettlefold 移动端界面复刻规格

> 题面类型：Visual Coding · 参考设计复刻 · 移动端界面复刻 · 中等<br>
> 参考视口：**390 × 844 CSS px**，五张参考图均在该视口、DPR 1 下拍摄。<br>
> 品牌、配方名称、农庄/批次名称、图标、插画、文案与所有数值均为本题原创/合成；国家与产区名称只作通用风味背景，配方与农庄名称为虚构。没有真实客户、生产数据、账号或凭据。

本文件是**可判定规格**。参考图负责视觉目标，本文件负责行为、文案、布局、可访问性与验收口径。两者冲突时：**令牌与结构以本文件为准，像素外观以 `task/images` 为准**。所有输入位于 `task/`，可复跑的参考实现位于 `reference/`（仅评测/维护者使用）。

## 1. 目标与范围

在一个可运行的 **React 18 + TypeScript + Vite** 单页应用里，复刻 Kettlefold 的手冲咖啡移动端流程：

1. `#/` — 首页：今日推荐 + 4 个配方货架 + 烘焙度筛选。
2. `#/recipe/:id` — 配方详情：风味、参数、4 步冲煮表、收藏。
3. `#/brew/:id` — 冲煮计时器：倒计时、步骤推进、开始/暂停/重置/完成、完成后再冲一次。

不做：后端、登录、支付、真实咖啡数据、设备传感器、通知、多语言、PWA 安装、原生壳。计时器不跨页面持久化；唯一持久化是收藏列表。

## 2. 运行、构建与素材

- 参考栈：`react@18.3.1`、`react-dom@18.3.1`、`typescript@5.9.3`、`vite@6.4.6`。允许使用兼容的 React 18 + TypeScript + Vite 版本；**不得引入现成 UI 组件库或 CSS 框架**（如 MUI、Ant Design、Bootstrap、Tailwind、shadcn 等）。CSS 变量与手写样式即可。
- 构建必须离线可复现：`npm ci` → `npm run build` → `npm run preview`（或等价命令），不需要网络、后端、凭据或手工改配置。
- 字体是随包自托管的 **Inter Variable** 与 **Fraunces Variable**（SIL OFL 1.1）。禁止运行时请求 Google Fonts、CDN、远程图片、分析脚本或任何外部接口。
- 图标用 `task/icons/*.svg`（18 个，24×24 网格、1.8px 描边、`currentColor`），插画用 `task/art/*.svg`（`cup`、`bag`、`topo`）。可以原样引入或做逐形状等价的重绘，不得换成第三方图标库/图片。
- 配方数据只读 `task/data/recipes.json`；不得把 4 个配方写死成与数据不一致的文案。`featuredId`、`filters`、每个配方的字段与 4 个步骤都必须被数据驱动。
- 不得修改 `task/images`、`task/icons`、`task/art`、`task/data`、`task/design-tokens.json`；它们是验收基线。
- 交付物至少包含：应用源码、`package-lock.json`、`README.md`（安装/开发/构建/预览/验证命令）、可重复执行的验证方式（测试脚本或逐步手工检查）、`VERIFICATION.md`（实际跑过的命令与结果、已知限制）。

## 3. 视口与外壳

| 项 | 规格 |
| --- | --- |
| 参考视口 | 390 × 844，DPR 1；五张图像素级基线 |
| 应用列 | 宽度 100%，`max-width: 430px`，在 >430px 的桌面视口中水平居中；页面背景 `#111E19`，应用列 `#F5EEE1`（计时页为深绿渐变） |
| 状态栏 | 40px 高，左侧 `9:41`，右侧信号/Wi-Fi/电池三个图标；纯装饰，`aria-hidden="true"` |
| 底部指示条 | 20px 高，居中 118 × 5px 圆角条；浅色屏为墨色 24% 透明，深色屏为奶油色 34% 透明；纯装饰，`aria-hidden="true"` |
| 滚动 | 390 × 844 下五个参考状态都不得产生纵向或横向滚动（`scrollHeight <= 844`、`scrollWidth <= 390`）；≤360px 宽允许纵向滚动但不得横向溢出 |
| 断点 | `max-width: 360px` 时页面左右内边距改 16px，计时环直径 224px，字号与环仍不得裁切 |

五张参考状态：

| 文件 | 路由/状态 |
| --- | --- |
| `task/images/home-390x844.png` | `#/`，默认筛选 `All` |
| `task/images/recipe-aster-vale-390x844.png` | `#/recipe/aster-vale`，未收藏 |
| `task/images/brew-idle-390x844.png` | `#/brew/aster-vale`，未开始，显示 `03:30` |
| `task/images/brew-running-390x844.png` | 开始后经过 72 秒，显示 `02:18`、`Pour 1` |
| `task/images/brew-complete-390x844.png` | 倒计时到 0，显示 `00:00`、`Ready to serve` |

## 4. 设计令牌

以 `task/design-tokens.json` 为准。关键值：

- 浅色：`paper #F5EEE1`、`surface #FFFCF5`、`ink #231A14`、`inkMuted #6A5A4C`、`line #E7D9C7`、`accent #A64B2A`。
- 深色/计时：`green #1C4035`、`greenDeep #14332A`、`cream #F8EDDA`、`creamMuted #CDBDAA`、`gold #DDA35B`、`terracotta #C66E44`。
- 字体：标题/大数字用 Fraunces Variable；界面用 Inter Variable。`overline` 10/12、650、字距 0.16em、大写。
- 主要尺寸：首页主视觉 196px 高、圆角 28px；配方行 58px 高、圆角 18px、间距 8px；筛选项 38px 高；详情主视觉 176px 高；参数格 52px 高、圆角 14px、间距 8px；开始按钮 52px 高；计时环直径 252px、描边 10px；计时主按钮直径 68px。
- 焦点环：2px 实线，浅色屏 `#1D4ED8`，深色屏 `#F4CC83`，offset 3px。
- `prefers-reduced-motion: reduce` 时所有过渡/动画时长压到 0.01ms；不得有循环动效。

## 5. 首页 `#/`

结构与文案（从上到下）：

1. 状态栏。
2. 顶栏：品牌标记 + `Kettlefold`；右侧 `No. 04`。品牌字用 Fraunces。
3. `overline`：`Small-lot coffee`。
4. `h1`：`What are we brewing?`，其中 `brewing` 用 `accent` 色。
5. 导语：`Four dialled-in recipes for a slow morning. Pick a bag, follow the pour.`
6. 主视觉卡片（整卡可点，链接到 `#/recipe/{featuredId}`）：
   - 深绿渐变，196px 高，圆角 28px；右侧 `cup` 插画（176×176，右下角溢出裁切）。
   - 左上 `Today's pour`；旁边描边胶囊 `{featured.roast} roast`。
   - 大标题 `Aster Vale`（来自数据）。
   - 元信息 `15 g → 250 g · 03:30`（剂量/水量/总时间来自数据）。
   - 左下有奶油色圆角按钮 `Brew this` + 右箭头。
7. 筛选：`All`、`Light`、`Medium`、`Dark`。每个是 `button`，`aria-pressed` 反映选中；选中的底色 `ink`、文字 `cream`；高 38px、圆角 999px、间距 8px。筛选**只改变货架**，不改变主视觉的 `featuredId`。
8. 货架标题 `Your shelf`，右侧计数 `${n} recipe` / `${n} recipes`（随筛选变化；`role="status"`、`aria-live="polite"`）。
9. 4 个配方行（默认全部）：
   - 整行是到 `#/recipe/{id}` 的链接；58px 高、surface 底、1px line 边框、圆角 18px。
   - 左侧 38px 圆形色块，显示配方名首字母（色块背景用该配方的 `color`）。
   - 中间：配方名；副行 `${originShort} · ${roast} roast · ${process}`，超出省略。
   - 右侧：`mm:ss` 总时间 + 右箭头。
   - 筛选后只渲染匹配 `roast` 的行；默认 4 行。
10. 页脚句：`Roasted in small batches. Brewed slowly.`
11. 底部指示条。

默认数据下：`All` 4 条；`Light` 1 条（Aster Vale）；`Medium` 2 条（Bellwether、Ochre Line）；`Dark` 1 条（Night Orchard）。

## 6. 配方详情 `#/recipe/:id`

1. 状态栏。
2. 顶栏：左侧返回按钮（44×44，链接到 `#/`，`aria-label="Back to home"`）；中间 `Recipe`；右侧收藏按钮（44×44）。
3. 主视觉 176px 高、圆角 28px，背景为该配方的 `color`：
   - 全幅 `topo` 等高线插画（墨色，低透明度）。
   - 左上 `Single origin · {process}`；标题 `h1` 为配方名（32px Fraunces）；下一行 `${origin} · ${altitude}`。
   - 右侧 `bag` 咖啡袋插画（约 118×154，底部略微溢出裁切）。
4. 描述段落：`description`。
5. 风味标签：`notes` 逐项一个 27px 高描边胶囊。
6. 参数格 3 列 × 2 行，共 6 个：
   - 第一行 `Dose`、`Water`、`Ratio`；第二行 `Temp`、`Grind`、`Time`。
   - 值分别为 `15 g`、`250 g`、`1:16.7`、`93 °C`、`Medium-fine`、`03:30`（按当前配方数据）。
   - 每格 52px 高、圆角 14px、surface 底、1px line 边框。
7. 步骤标题 `Brew steps`；右侧 `${steps.length} steps · ${total}`。
8. 4 行步骤：每行高度 42px，含开始时间 `mm:ss`、20px 圆形序号、步骤名、备注，右侧水量 `${waterGrams} g`。
9. 底部主按钮 `Start brew`：52px 高、圆角 999px、`green` 底、`cream` 文字、播放图标；链接到 `#/brew/{id}`。
10. 底部指示条。

收藏行为：

- 初始状态从 `localStorage['kettlefold:favorites']` 读取（JSON 字符串数组，元素为配方 id）。缺失或损坏时按空数组处理。
- 点击收藏按钮即切换 `aria-pressed` 与图标（空心 `heart` / 实心 `heart-filled`）；可访问名称为 `Add to favorites` / `Remove from favorites`。
- 立即写回同 key；不得写入其它业务数据。刷新后保持；不同配方互不影响。
- 返回/开始按钮只做路由跳转，不修改收藏。

## 7. 计时页 `#/brew/:id`

视觉：

1. 状态栏与底部指示条为深色版本；整屏为深绿渐变（`green → greenDeep`）。
2. 顶栏：返回配方详情（`aria-label="Back to {name}"`）；中间 `Brewing`；右侧只读胶囊 `${dose} g / ${water} g`。
3. 文案区：
   - `overline`：未完成时 `Step {activeIndex+1} of {steps.length}`；完成时 `Brew complete`。
   - `h1`：当前步骤名；完成时 `Ready to serve`。
   - 副标题：未完成时 `${note} · ${waterGrams} g at ${mm:ss(startSeconds)}`；完成时 `${name} · ${waterGrams} g`。
4. 进度环：252×252，轨道为奶油色 14% 透明，进度弧为 `gold`，线宽 10px，圆头；中心显示大号 `mm:ss`（54px Inter、tabular-nums）和 `of ${mm:ss(total)}`。
5. 步骤面板：圆角 22px、半透明奶油底；4 行，每行 42px：
   - 每行有状态图标/点、步骤名、`${start} · ${note}` 副行、右侧 `${waterGrams} g`。
   - 状态：`done`（金色对勾）、`current`（奶油底、墨色字、左侧小点、`aria-current="step"`）、`upcoming`（暗色文字、圆点）。
6. 底部两个 68px 圆形控制：
   - 主按钮：奶油底、深绿图标；下方可见标签 `Start` / `Pause` / `Brew again`。
   - 次按钮：描边透明底；未完成时为重置图标 + `Reset`；完成时为 home 图标 + `Done`（链接到 `#/`）。
   - 可访问名称分别为 `Start timer` / `Pause timer` / `Brew again`、`Reset timer`、`Done, back to home`。

状态机（精确行为）：

- 进入页面时 `remaining = totalSeconds`，`running = false`；**不自动开始**。
- `remaining` 以整秒显示，`mm:ss`；`elapsed = totalSeconds - remaining`。
- `activeIndex` 是满足 `elapsed >= step.startSeconds` 的最后一个步骤；`remaining === 0` 时视为完成。
- 点击 Start：用当前 `remaining` 设 deadline = `Date.now() + remaining × 1000`；每 250ms 依据 wall clock 重新计算 `ceil((deadline - now)/1000)`，不累加计时误差。
- 点击 Pause：先按 deadline 结算当前剩余整秒，再停止；暂停期间时间不变。
- 点击 Reset：回到 `totalSeconds`、暂停、清除 deadline；步骤状态回到第一步 `current`。
- 到 0：自动停止，进入完成态；所有步骤为 `done`，主按钮变 `Brew again`，次按钮变 `Done`，进度 100%。
- 完成态点击 `Brew again`：等同 Reset；点击 `Done`：回首页。
- 离开计时页再进入：从初始未开始状态重新开始（不持久化计时状态）。
- 步骤阈值示例（Aster Vale，总 210s）：第 0–44s 为 `Bloom`；45–94s 为 `Pour 1`；95–149s 为 `Pour 2`；150–209s 为 `Finish`。开始后 72 秒应显示 `02:18` 与 `Pour 1`；完成显示 `00:00` 与 `Ready to serve`。
- 计时页用到的每个配方都必须按其 `totalSeconds` 和步骤数组工作，而不是写死 03:30/四步。

可访问性：

- 计时数字有可访问文本（例如 `2 minutes 18 seconds remaining`）；进度环为 `role="progressbar"`，`aria-valuemin=0`、`aria-valuemax=100`、`aria-valuenow` 为四舍五入百分比。
- 页面有 `role="status"` 的隐藏实时区，在状态变化时给出：`Timer ready. 3 minutes 30 seconds total.`、`Brewing. Step 1 of 4: Bloom.`、`Timer paused. 3 minutes remaining.`、`Brew complete. Time to serve.`（不逐秒播报）。
- 所有按钮/链接可键盘到达且可通过 Enter/Space 触发；焦点环可见。

## 8. 路由与导航

- `#/`、`#/recipe/:id`、`#/brew/:id`；允许直接打开、刷新和前进/后退。
- 未知配方/未知路由回退到首页展示（不是白屏，不是错误页）。
- 返回按钮：详情页回首屏；计时页回该配方详情；`Done` 回首页。
- 路径切换时滚动容器回到顶部；页面标题更新为 `Kettlefold — Slow coffee, measured.`、`{name} — Kettlefold` 或 `Brewing {name} — Kettlefold`。

## 9. 可访问性与质量

- 每屏一个 `h1`、一个 `main`；首页 `h2` 只用于 `Your shelf`，详情 `h2` 只用于 `Brew steps`。状态栏、底部指示条、所有插画与装饰 SVG 对辅助技术隐藏。
- 滤镜按钮有 `aria-pressed`；收藏有 `aria-pressed` 与动态 `aria-label`；当前步骤有 `aria-current="step"`。
- 主要操作目标：图标按钮/收藏 44×44，主计时按钮 68×68，开始按钮 52px 高，筛选项 38px 高；键盘 Tab 顺序按视觉顺序。
- 颜色对比：正文与背景至少 4.5:1；大号标题/图形至少 3:1。参考实现用 axe-core 在首页、详情、计时中/完成等状态检查，0 violations。
- TypeScript 检查通过；运行期无不必要的 `console.log`、无外部请求、无 console error、无失败请求。
- 视口 390×844 下五态不出现滚动；≤360px 不横向溢出；>430px 桌面视口居中 430px 手机壳。
- `prefers-reduced-motion` 下过渡被压缩；不得依赖动画来表达状态。

## 10. 测试钩子

建议（参考实现已实现）以下 `data-testid`，便于自动化验收：

| 钩子 | 所在元素 |
| --- | --- |
| `app` | 应用外壳 |
| `screen-home` / `screen-recipe` / `screen-brew` | 当前屏幕根节点 |
| `featured-card` | 首页主视觉链接 |
| `recipe-row-{id}` | 首页配方行（id 见数据） |
| `filter-all` / `filter-light` / `filter-medium` / `filter-dark` | 筛选按钮 |
| `shelf-count` | 货架计数（`role=status`） |
| `back-home` / `back-recipe` | 返回链接 |
| `favorite-toggle` | 详情收藏按钮 |
| `start-brew` | 详情开始按钮 |
| `timer-primary` | 计时主按钮 |
| `timer-reset` | 计时重置（未完成时） |
| `timer-home` | 完成态 Done（链接） |
| `timer-time` | 剩余时间数字 |
| `timer-ring` | 进度环（`role=progressbar`） |
| `timer-step-title` | 当前步骤标题 / `Ready to serve` |
| `timer-step-{0..3}` | 步骤行；`data-state=done|current|upcoming` |
| `timer-status` | 隐藏实时状态区 |

钩子不是视觉的一部分；可以增加别的钩子，但不要为了钩子改变视觉。

## 11. 验收口径

- **视觉**：五张参考图在文档化环境（Chromium、DPR 1、390×844、`prefers-reduced-motion: reduce`、`en-US`、UTC）下逐张比较；pixelmatch threshold 0.1，差异像素比例 ≤0.5% 为通过。换环境时至少按 `rubric` 的结构断言复核。
- **功能**：路由、筛选、收藏持久化、计时状态机、步骤推进、Reset/Brew again/Done、未知路由回退，全部按本文件。
- **定量**：4 配方 × 4 步骤、3 路由、5 参考状态、时间读数、进度百分比、无外部请求、无障碍 0 violations 等。
- **可复跑**：README 写明命令；reference 环境有自动化检查与实测记录。

> 来源说明：本题为原创合成题，不是真实客户委托的脱敏，也没有真人设计师/前端工程师署名。制作方式、授权范围与未确认事项见根目录 `PROVENANCE.md`。
