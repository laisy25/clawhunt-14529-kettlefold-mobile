# Kettlefold 手冲咖啡移动端界面复刻（Visual Coding · 参考设计复刻 · 移动端 · 中等） · 验收 rubric

- 版本：1.0.0
- 任务：Kettlefold 手冲咖啡移动端界面复刻（Visual Coding · 参考设计复刻 · 移动端 · 中等）
- 适用范围：对题目包的验收看 C 组；对解题者提交的应用看 V/F/Q 三组。C 组检查题目四部分、参考成品、rubric、来源授权与题型去重；V/F/Q 检查组检查被测应用。E 组只记录本包参考实现的实测证据，不参与解题者评分。
- 判定：题目包验收：C 组所有 mustPass=true 的条目全部为「是」才通过。解题者验收：V、F、Q 三组所有 mustPass=true 的条目全部为「是」才通过。所有判定只有「是」/「否」，不做主观打分；E 组只作证据记录。

## 汇总

| 组 | 内容 | 条目 | 门禁 |
| --- | --- | ---: | ---: |
| C | 题目包完整性、来源与合规 | 5 | 5 |
| V | 视觉 | 9 | 9 |
| F | 功能 | 10 | 10 |
| Q | 定量结果 | 7 | 7 |
| E | 本包参考实现实测证据（不计分） | 5 | 0 |

共 36 条，其中 31 条 mustPass 门禁；E 组仅记录本包参考实现的实测证据，不计入解题者评分。

每条都只有「是 / 否」两种判定：条件全部满足为「是」，否则为「否」。不按主观程度打分。

## C · 题目包完整性、来源与合规

### C1 · 四部分齐全，放在一个目录/仓库

- **判定条件（是/否）**：同一仓库内且被 README 指向：(1) 原始需求 task/brief.md；(2) 输入素材 task/spec.md、task/design-tokens.json、task/data/recipes.json、task/images 下 5 张 390×844 参考图、task/icons 下 18 个图标、task/art 下 3 张插画；(3) 可运行参考成品 reference/（React+TS+Vite、源码、构建与运行说明）；(4) 验收 rubric task/rubric.json 与 task/rubric.md。四部分均存在，不是把工程或测试塞进正文代替仓库。
- **检查方法**：阅读根 README 与目录表；运行 `node scripts/check-inputs.mjs` 或逐项清点：PNG=5、图标 SVG=18、插画 SVG=3、配方 JSON 1 份含 4 个配方、reference/ 有 package.json/package-lock.json/src/tests。
- **参考实现/预期证据**：根 README 的四部分表；reference/ 为 React 18.3.1 + TypeScript 5.9.3 + Vite 6.4.6；task/ 与 reference/ 同仓。
- **门禁**：是（mustPass=true）

### C2 · 参考成品在干净环境可启动，并逐条对应原始需求

- **判定条件（是/否）**：在删除 node_modules 的干净副本中，Node ≥20 下 `npm ci`、`npm run build`、`npm run preview` 均成功；`npm run verify` 通过输入检查、全部自动化测试、5 张参考图回归与首屏测量；3 条路由可直达；5 个参考状态可渲染；不需要后端、数据库、有效凭证、网络或手工改配置；0 个 console error、0 个失败请求。
- **检查方法**：复制仓库到干净目录，删除 node_modules 与 dist；执行 `cd reference && npm ci && npm run verify`；读取 reference/artifacts 下 input-check、e2e-report、visual-report、initial-load。
- **参考实现/预期证据**：干净副本删除 node_modules/dist/test-results/artifacts 后：npm ci 安装 81 个包、0 vulnerabilities；npm run verify 退出 0：68/68 输入检查、35/35 Playwright 用例、5/5 图像 0.0000%、首屏 143,745 B；0 console error、0 失败请求。详见 VERIFICATION.md。
- **门禁**：是（mustPass=true）

### C3 · rubric 对视觉、功能、定量各有可判定的二元条件

- **判定条件（是/否）**：rubric 含独立的 V（视觉）、F（功能）、Q（定量）三组；每个 mustPass 条目都能用「是/否」回答，check 有可观察条件，method 有检查方法，涉及数值的条目给出阈值或精确目标；不存在无法回答「是/否」的主观描述条目；E 组单独列出，不计入解题者分数。
- **检查方法**：读取 task/rubric.json 与 task/rubric.md；运行 `node scripts/check-inputs.mjs` 检查字段完整性；抽样复跑 V/F/Q 的 method 对应命令。
- **参考实现/预期证据**：本文件 V1–V9、F1–F10、Q1–Q7；每条均有 check/method；E1–E5 单列。
- **门禁**：是（mustPass=true）

### C4 · 素材来源、授权与制作方式披露

- **判定条件（是/否）**：PROVENANCE.md 与 THIRD_PARTY_NOTICES.md 逐项列出来源与许可；原创代码 MIT、原创文档/设计/数据/图标/插画 CC BY 4.0；明确许可用于 AI 模型训练、微调、评测、基准与改写；明确披露本包是 AI 生成的原创合成题，没有真实客户委托、没有真人设计师/前端工程师署名，不把未发生的来源路径说成已满足；字体为 SIL OFL 1.1 且附原文；无真实个人数据、生产数据、凭证、cookie 或受限第三方素材。
- **检查方法**：阅读 PROVENANCE.md、THIRD_PARTY_NOTICES.md、LICENSE、task/licenses/；检查 `npm` 直接依赖许可；在仓库内检索邮箱、密钥、内网地址、真实品牌/人名；核对是否有「真实委托」「真人设计」等未经证实的表述。
- **参考实现/预期证据**：本包原创合成、AI 助手在 2026-12-29 生成；字体 Inter/Fraunces 的 OFL 原文与 React MIT 原文在 task/licenses/；训练/评测/改写的额外许可写入 PROVENANCE.md。
- **门禁**：是（mustPass=true）

### C5 · 属于指定场景与题型，且不与既有题目重复

- **判定条件（是/否）**：题目是「移动端界面复刻 · Visual Coding 参考设计复刻 · 中等」：给定 5 张手机界面参考图与数据/令牌/图标/插画，要求用 React+TS+Vite 复刻三段路由的 Kettlefold 手冲咖啡流程；不是网站落地页、数据看板、网页游戏、3D 或纯静态页面。Kettlefold 品牌、配方、数据、图标、插画与页面均为本次原创；不复用团队已公开的 Eaves Post、Voice Dashboard 的设计/数据/代码，也不复用其他订单的题目/素材；依赖表不含 UI 组件库或 CSS 框架。
- **检查方法**：阅读 brief/spec 与 5 张参考图；检查 package.json 依赖与任务素材；对照团队公开作品（Eaves Post、Voice Dashboard，均为其它前端题材）和平台可见的同类标题；检查是否有外部模板/第三方 UI 库/受保护品牌。
- **参考实现/预期证据**：Kettlefold 为虚构品牌；4 个配方、18 个图标、3 张插画与 5 张参考图均为本包新作；依赖仅 React、字体与构建/测试工具。
- **门禁**：是（mustPass=true）

## V · 视觉

### V1 · 390×844 外壳、状态栏与底部指示条正确

- **判定条件（是/否）**：参考视口为 390×844，DPR 1；每屏有 40px 高状态栏（9:41 + 信号/Wi-Fi/电池 3 个图标）和 20px 高底部指示条（居中 118×5px 圆角条）；页面左右内边距 20px；应用列 max-width 430px，在 >430px 视口中水平居中；五态在 390×844 不出现纵向或横向滚动；状态栏和指示条为装饰性、对辅助技术隐藏。
- **检查方法**：Playwright 固定视口截图并读取 `getBoundingClientRect`/`getComputedStyle`/`scrollHeight`/`scrollWidth`；参考 tests/layout.spec.ts；桌面视口 1440×900 检查应用列宽 430、x=505。
- **参考实现/预期证据**：layout.spec.ts 4 个用例通过；五态 scrollHeight≤844、scrollWidth≤390；1440 视口应用列 430px、x=505。
- **门禁**：是（mustPass=true）

### V2 · 颜色与令牌逐值一致

- **判定条件（是/否）**：浅色：paper #F5EEE1、surface #FFFCF5、ink #231A14、inkMuted #6A5A4C、line #E7D9C7、accent #A64B2A；深色：green #1C4035、greenDeep #14332A、cream #F8EDDA、creamMuted #CDBDAA、gold #DDA35B；选中筛选项为 ink 底/cream 字；详情主视觉使用该配方的 color（Aster Vale 为 #E8C18B）；计时主按钮为 cream 底/green 图标；焦点环浅色 #1D4ED8、深色 #F4CC83。
- **检查方法**：按 task/design-tokens.json 对照 `getComputedStyle` 的颜色/背景/边框值；tokens.spec.ts；截图取样辅助；检查 CSS 变量无未使用或漂移的关键值。
- **参考实现/预期证据**：tokens.spec.ts 3 个用例通过；主视觉、选中筛选、计时按钮的颜色与令牌一致；5 张图像素回归通过。
- **门禁**：是（mustPass=true）

### V3 · 字体、字阶与数字排版正确

- **判定条件（是/否）**：Inter Variable 与 Fraunces Variable 随包自托管且实际加载，无 Google Fonts/CDN；首页 h1 为 Fraunces 600 34px/38px/-0.025em；首页主视觉标题 30px/32px；分区标题 20px/24px；详情标题 32px/35px；计时标题 34px/38px；计时数字 54px/60px、tabular-nums；overline 为 10px/12px、650、字距 0.16em、大写；正文 13px/18px。
- **检查方法**：`document.fonts` 列出已加载字体；`getComputedStyle` 抽查 font-family/size/line-height/letter-spacing/font-variant-numeric；网络记录确认字体请求来自同源。
- **参考实现/预期证据**：runtime.spec.ts 字体断言与 tokens.spec.ts 字号/几何断言通过；首屏只加载 2 个字体的 latin 子集（84,812 B）。
- **门禁**：是（mustPass=true）

### V4 · 首页构图、文案与参考图一致

- **判定条件（是/否）**：品牌 Kettlefold + No. 04；overline `Small-lot coffee`；h1 `What are we brewing?`（brewing 用 accent）；导语 `Four dialled-in recipes for a slow morning. Pick a bag, follow the pour.`；主视觉 196px 高、圆角 28px、深绿渐变、cup 插画、`Today's pour`、`Light roast` 胶囊、`Aster Vale`、`15 g → 250 g · 03:30`、`Brew this`；4 个筛选按钮 38px 高；`Your shelf` 与计数；4 行配方（58px 高、圆角 18px、首字母色块、风味/烘焙度/处理法、时长、箭头）；页脚 `Roasted in small batches. Brewed slowly.`；无裁切。
- **检查方法**：对照 task/images/home-390x844.png；DOM 文案与数据比对；测量 hero/row/chip 尺寸；V9 像素回归。
- **参考实现/预期证据**：home-390x844.png 0/329,160 像素差异；tokens.spec.ts 与 home.spec.ts 通过。
- **门禁**：是（mustPass=true）

### V5 · 配方详情构图、数据与参考图一致

- **判定条件（是/否）**：顶栏返回/Recipe/收藏；详情主视觉 176px 高、圆角 28px、topo 插画、bag 插画；`Single origin · Washed`、`Aster Vale`、`Aster Vale, Ethiopia · 1,950 m`；描述；3 个风味胶囊；6 个参数格（Dose/Water/Ratio/Temp/Grind/Time，52px 高、圆角 14px、间距 8px）；`Brew steps` 与 4 行步骤（42px 高，含时间、序号、名称、备注、水量）；`Start brew` 52px 高；无裁切。
- **检查方法**：对照 task/images/recipe-aster-vale-390x844.png；与 recipes.json 字段比对；测量尺寸；V9 像素回归。
- **参考实现/预期证据**：recipe-aster-vale-390x844.png 0/329,160 像素差异；recipe.spec.ts 与 tokens.spec.ts 通过。
- **门禁**：是（mustPass=true）

### V6 · 计时未开始构图与参考图一致

- **判定条件（是/否）**：深绿渐变全屏；顶栏返回/`Brewing`/`15 g / 250 g`；overline `Step 1 of 4`；标题 `Bloom`；副标题 `Swirl gently · 40 g at 00:00`；252px 进度环（10px 描边、gold 进度弧）与中心 54px `03:30`/`of 03:30`；4 行步骤面板（当前行 cream 底/墨色字、`aria-current=step`，其余 upcoming）；底部 68px 圆形 Start/Reset 与标签；无裁切。
- **检查方法**：对照 task/images/brew-idle-390x844.png；timer.spec.ts 初始态与 layout 测试；V9 像素回归。
- **参考实现/预期证据**：brew-idle-390x844.png 0/329,160 差异；timer.spec.ts 初始态通过。
- **门禁**：是（mustPass=true）

### V7 · 计时进行中（72 秒）构图与参考图一致

- **判定条件（是/否）**：开始后经过 72 秒：剩余 `02:18`、标题 `Pour 1`、overline `Step 2 of 4`、副标题 `Slow spiral · 120 g at 00:45`、进度环约 34%、步骤 0 为 done、步骤 1 为 current、主按钮为 Pause 图标与 `Pause` 标签；无裁切。
- **检查方法**：用 Playwright 的时钟控制（安装时钟 → 点 Start → fastForward 72.05s）；对照 task/images/brew-running-390x844.png；检查 aria-valuenow=34；V9 像素回归。
- **参考实现/预期证据**：brew-running-390x844.png 0/329,160 差异；timer.spec.ts 的 72 秒用例通过。
- **门禁**：是（mustPass=true）

### V8 · 计时完成构图与参考图一致

- **判定条件（是/否）**：倒计时到 0：`00:00`、overline `Brew complete`、标题 `Ready to serve`、副标题 `Aster Vale · 250 g`、进度环 100%、4 行全部 done（金色对勾）、主按钮 `Brew again`、次按钮 `Done`（home 图标，点击回首页）；不再有 Reset；无裁切。
- **检查方法**：Playwright 时钟 fastForward 到 210.05s；对照 task/images/brew-complete-390x844.png；检查所有步骤 data-state=done、aria-valuenow=100。
- **参考实现/预期证据**：brew-complete-390x844.png 0/329,160 差异；timer.spec.ts 完成态用例通过。
- **门禁**：是（mustPass=true）

### V9 · 五张参考图可复现，且图标/插画来源一致

- **判定条件（是/否）**：在文档化环境（Chromium 151.0.7922.34、Playwright 1.62.0、DPR 1、390×844、en-US、UTC、reduced-motion=reduce）下，逐张对比 home、recipe、brew-idle、brew-running、brew-complete，pixelmatch threshold=0.1，每张差异像素比例 ≤0.5%；18 个图标与 3 张插画来自 task/icons 与 task/art 或为逐形状等价重绘，不引入第三方图标/图片。其他环境至少完成 V1–V8 的结构断言并附并排截图。
- **检查方法**：构建后运行 `node scripts/visual-check.mjs`，读取 reference/artifacts/visual-report.json；检查任务包与 reference 的 SVG 路径/数量；对比五张截图。
- **参考实现/预期证据**：visual-check 5/5 通过，全部 0/329,160（0.0000%）；reference/src/assets 下的 18 个图标与 3 张插画与 task 字节一致。
- **门禁**：是（mustPass=true）

## F · 功能

### F1 · 路由、直达、刷新与未知路径回退

- **判定条件（是/否）**：存在 `#/`、`#/recipe/:id`、`#/brew/:id` 三条路由；可直接打开、刷新、使用浏览器前进/后退；4 个配方 id 均可进入详情与计时；未知 recipe/brew id 回到首页且不白屏；页面标题随路由更新。
- **检查方法**：Playwright 直接 goto 三个路由、reload、goBack、访问不存在 id；检查 screen 根节点与标题。
- **参考实现/预期证据**：recipe.spec.ts 的直达/回退/未知路由与 runtime.spec.ts 的标题用例通过。
- **门禁**：是（mustPass=true）

### F2 · 4 个配方全部数据驱动，不写死 Aster Vale

- **判定条件（是/否）**：详情页的标题、产地、描述、3 个风味、6 个参数与 4 个步骤来自 `recipes.json`；计时页读取当前配方的 totalSeconds 与步骤；例如 Night Orchard 显示 03:45、1:15.6、Wet-hulled、4 步，Bellwether 03:15，Ochre Line 03:20；主视觉与筛选选项也从数据读取。
- **检查方法**：逐配方直接访问详情与计时路由，与 JSON 字段比对；检查源码是否存在按 id 写死的文案/时长；参考 recipe.spec.ts 与 timer.spec.ts。
- **参考实现/预期证据**：recipe.spec.ts 的 4 个配方计数与 Night Orchard 用例、timer.spec.ts 的 Night Orchard 用例通过。
- **门禁**：是（mustPass=true）

### F3 · 烘焙度筛选只筛货架并保持主视觉

- **判定条件（是/否）**：4 个筛选按钮 `All`/`Light`/`Medium`/`Dark`；选中态有 `aria-pressed=true`；货架条数为 All=4、Light=1、Medium=2、Dark=1；计数文本为 `1 recipe` 或 `2 recipes`/`4 recipes`；筛选不改变主视觉 `featuredId`；筛选后仍能进入对应配方详情。
- **检查方法**：Playwright 逐个点击筛选，检查行数、计数文本、aria-pressed 与主视觉 href；home.spec.ts。
- **参考实现/预期证据**：home.spec.ts 的筛选用例通过；行为见 task/spec.md 第 5 节。
- **门禁**：是（mustPass=true）

### F4 · 专题链接与返回路径正确

- **判定条件（是/否）**：首页主视觉与 4 行配方都进入正确详情；详情的返回回首页、`Start brew` 进计时；计时返回回配方、完成态 `Done` 回首页；点击后 URL hash 与画面一致。
- **检查方法**：Playwright 点击并断言 URL 与 screen；recipe.spec.ts、timer.spec.ts；浏览器后退辅助检查。
- **参考实现/预期证据**：home.spec.ts 的导航用例、recipe.spec.ts 的 back/start、timer.spec.ts 的 Done 用例通过。
- **门禁**：是（mustPass=true）

### F5 · 收藏切换、持久化与存储边界

- **判定条件（是/否）**：收藏按钮初始 `aria-pressed=false`、`Add to favorites`；点击后为 true、`Remove from favorites`、图标切换为实心；写入 `localStorage['kettlefold:favorites']`，值为 JSON 字符串数组，只存配方 id；刷新后保持；不同配方互不影响；损坏/缺失的存储值不导致崩溃；不写其它业务键。
- **检查方法**：Playwright 点击、读取 localStorage、reload、再次点击；检查键与 JSON；recipe.spec.ts。
- **参考实现/预期证据**：recipe.spec.ts 的收藏用例通过；storage.ts 对损坏 JSON 做容错。
- **门禁**：是（mustPass=true）

### F6 · 计时初始态不自动开始

- **判定条件（是/否）**：进入计时页时 remaining=配方 totalSeconds，running=false；Aster Vale 显示 03:30；步骤 0 为 current，其余 upcoming；主按钮为 `Start timer`，Reset 可见；等待 5 秒（无任何点击）仍为 03:30、Start；不消耗时间。
- **检查方法**：Playwright 时钟安装后直接进入并 fastForward 5s，再检查时间/按钮/步骤；timer.spec.ts 初始态用例。
- **参考实现/预期证据**：timer.spec.ts 初始态与“等待 5 秒仍为 03:30”的断言通过。
- **门禁**：是（mustPass=true）

### F7 · Start/Pause/Resume 与 wall clock 一致

- **判定条件（是/否）**：点击 Start 后按 deadline 计时；30.1 秒后为 03:00；点击 Pause 后标签变 `Start timer`，暂停 10 秒时间不变；再点 Start 后 10.1 秒为 02:50；按钮可访问名称为 `Pause timer` / `Start timer`；不靠累计 setInterval 次数造成读数漂移。
- **检查方法**：Playwright 时钟（Date/interval 可控）；点击、fastForward、读取 timer-time 与 aria-label；timer.spec.ts。
- **参考实现/预期证据**：timer.spec.ts 的 30.1s→03:00、暂停保持、恢复→02:50 用例通过。
- **门禁**：是（mustPass=true）

### F8 · 步骤按数据阈值推进且进度正确

- **判定条件（是/否）**：Aster Vale：开始后 45 秒进入 Pour 1（02:45），95 秒进入 Pour 2（01:55），150 秒进入 Finish（01:00）；72 秒时 02:18、Pour 1、progress 34%；当前步骤 `aria-current=step`，之前 done，之后 upcoming；进度条 `aria-valuenow` 相应更新；步骤标题/副标题/备注随当前步骤变化。
- **检查方法**：Playwright 时钟在各阈值后读取标题、时间、data-state、aria-current 与 aria-valuenow；timer.spec.ts。
- **参考实现/预期证据**：timer.spec.ts 的 72 秒与 45/95/150 秒边界用例通过。
- **门禁**：是（mustPass=true）

### F9 · Reset、Brew again 与 Done 行为

- **判定条件（是/否）**：运行中点击 Reset 回到 totalSeconds/未开始，步骤回到 0 current，主按钮回 Start；完成后点击 `Brew again` 做同样重置；完成后点击 `Done` 回首页；Reset 后不残留旧的 interval，页面离开计时器后不会继续计时。
- **检查方法**：Playwright 时钟：运行中 reset；完成态 brew again；完成态 Done；离开计时页 10 秒后再进入检查 03:30 与 Start；timer.spec.ts。
- **参考实现/预期证据**：timer.spec.ts 的 reset、auto-completes + Brew again、Done、离开再进入用例通过。
- **门禁**：是（mustPass=true）

### F10 · 完成态内容、实时区与所有配方计时

- **判定条件（是/否）**：到 0 自动停止并显示 `Brew complete`/`Ready to serve`/`00:00`；所有步骤 done；主按钮 `Brew again`、次按钮 `Done`、无 Reset；隐藏实时区更新为 `Brew complete. Time to serve.`；4 个配方均可用自己的总时长和步骤完成（Aster 210s、Bellwether 195s、Ochre 200s、Night Orchard 225s）。
- **检查方法**：Playwright 时钟推进至完成；检查标题/按钮/步骤/status；对 4 个配方分别打开并核对总时长；timer.spec.ts、recipe.spec.ts。
- **参考实现/预期证据**：timer.spec.ts 完成态与 Night Orchard 用例通过；数据报告 4 配方 × 4 步。
- **门禁**：是（mustPass=true）

## Q · 定量结果

### Q1 · 数量与结构定量核对

- **判定条件（是/否）**：4 个配方；每个 4 步（共 16）；每个 3 个风味（共 12）；4 个烘焙度筛选；3 条路由；5 张参考状态；6 个详情参数格；4 个计时步骤行；18 个图标；3 张插画；4 个配方的总时长分别为 210/195/200/225 秒。README/VERIFICATION 中的数字与实际文件一致。
- **检查方法**：运行 `node scripts/check-inputs.mjs`；读取 recipes.json 与目录计数；Playwright 统计 DOM 元素数。
- **参考实现/预期证据**：input-check 报告：recipes 4、steps 16、icons 18、art 3、images 5、参数格 6、计时步骤 4；README 数字一致。
- **门禁**：是（mustPass=true）

### Q2 · 计时读数与百分比精确

- **判定条件（是/否）**：Aster Vale：初始 03:30；30.1s 后 03:00；72.05s 后 02:18 且 ring 34%；45s 后 02:45；95s 后 01:55；150s 后 01:00；210.05s 后 00:00 且 ring 100%；work 均为 mm:ss，progress 按四舍五入取整（0/21/34/100）。
- **检查方法**：Playwright fake clock 精确推进并读取 timer-time、aria-valuenow；timer.spec.ts；visual baseline 辅助。
- **参考实现/预期证据**：timer.spec.ts 相关断言通过；visual-report 中 running 为 72s 状态。
- **门禁**：是（mustPass=true）

### Q3 · 布局量度、滚动与桌面宽度的数值结果

- **判定条件（是/否）**：390×844 下 5 个参考状态：`app.scrollWidth ≤ 390`、`app.scrollHeight ≤ 844`、`document.scrollWidth ≤ 390`；430×932 与 320×568 下不横向溢出；1440×900 下应用列宽 430px、x=505；状态栏 40px、底部指示条 20px；计时环 252px、主按钮 68px、开始按钮 52px、筛选 38px、配方行 58px、参数格 52px。
- **检查方法**：Playwright 读取 getBoundingClientRect、scrollWidth/scrollHeight；layout.spec.ts 与 tokens.spec.ts；截图复核。
- **参考实现/预期证据**：layout.spec.ts 4 个用例与 tokens.spec.ts 几何断言全部通过。
- **门禁**：是（mustPass=true）

### Q4 · 无障碍、键盘与对比度达标

- **判定条件（是/否）**：在首页、详情、计时 idle/running/complete 用 axe-core 扫描，0 violations（含 color-contrast）；图标按钮均有可访问名；筛选有 aria-pressed；当前步骤有 aria-current；进度环为 progressbar（0–100）；隐藏实时区在状态变化时更新；键盘 Space/Enter 可切换筛选与 Start/Pause；Tab 焦点可见且轮廓为 2px；焦点色浅色 #1D4ED8、深色 #F4CC83；`prefers-reduced-motion` 下过渡时长 ≤0.01ms。
- **检查方法**：a11y.spec.ts 4 个用例（6 次 axe 扫描）、keyboard.spec.ts 2 个用例；Playwright 读取 outline；CSS 媒体查询检查。
- **参考实现/预期证据**：axe 6 次扫描 0 违规；键盘用例 2/2；focus outline 2px solid；reduced-motion 规则存在。
- **门禁**：是（mustPass=true）

### Q5 · 运行期网络、字体与错误为零

- **判定条件（是/否）**：首页、详情、计时全流程 0 个外部请求（字体、JS、CSS 均同源或内联）；2 个变量字体从本地 woff2 加载；0 个 console error、0 个 pageerror、0 个失败请求；无 cookie/分析/跟踪脚本。
- **检查方法**：Playwright request/console/pageerror 监听；runtime.spec.ts 与 visual-check 的请求日志；查看 reference/artifacts/initial-load.json。
- **参考实现/预期证据**：runtime.spec.ts 3 个用例通过；首屏 5 个请求（document + JS + CSS + 2 个字体文件）；无外部域名。
- **门禁**：是（mustPass=true）

### Q6 · 干净安装、构建与验证入口可复跑

- **判定条件（是/否）**：Node ≥20 下，删除 node_modules 的干净副本执行 `npm ci`（成功、无阻断性错误）、`npm run build`（tsc + vite 成功）、`npm run verify`（输入检查 + 35 个 Playwright 用例 + 5 张视觉回归 + 首屏测量）均退出 0；`package-lock.json` 存在；README 的命令与实际一致；VERIFICATION.md 记录实际输出。
- **检查方法**：复制仓库到干净目录，删除 node_modules/dist；运行命令并保存日志；读取 artifacts 的 4 个报告。
- **参考实现/预期证据**：干净复测结果见 VERIFICATION.md；e2e-report expected=35、unexpected=0；visual-report passed=true；input-check passed=true。
- **门禁**：是（mustPass=true）

### Q7 · 首屏传输与资源体积在预算内

- **判定条件（是/否）**：冷上下文首屏总传输 ≤ 300 KiB；JS encoded body ≤ 150 KiB；CSS ≤ 30 KiB；实际加载字体 ≤ 150 KiB；只加载 Inter/Fraunces 的 latin 子集；构建产物 JS gzip 与 CSS gzip 达到相应量级。
- **检查方法**：`node scripts/measure-initial.mjs`（构建后）读取 performance API 与报告；对照 budgets；参考 initial-load.json。
- **参考实现/预期证据**：总传输 143,745 B；JS 52,612 B；CSS 4,174 B；加载字体 84,812 B（2 个文件）；全部低于预算。
- **门禁**：是（mustPass=true）

## E · 本包参考实现实测证据（不计分）

### E1 · 参考实现干净安装与构建实测

- **判定条件（是/否）**：记录本包 reference/ 在干净环境的实际安装/构建/预览结果。
- **检查方法**：干净副本执行 npm ci、npm run build、npm run preview；保存输出。
- **参考实现/预期证据**：干净副本：npm ci 安装 81 个包（0 vulnerabilities）；npm run build 生成 55 个模块（JS 52.61 KB gzip、CSS 4.17 KB gzip）；npm run verify 退出 0。详见 VERIFICATION.md。
- **门禁**：否（仅记录证据）

### E2 · 参考实现自动化测试实测

- **判定条件（是/否）**：记录 Playwright 测试数量、通过数、失败/跳过/flaky 数。
- **检查方法**：npm run verify 或 playwright test；读取 artifacts/e2e-report.json。
- **参考实现/预期证据**：35 个用例，35 passed，0 failed / 0 skipped / 0 flaky。
- **门禁**：否（仅记录证据）

### E3 · 五张参考图回归实测

- **判定条件（是/否）**：记录 5 张图的像素差异、阈值、环境与结果。
- **检查方法**：node scripts/visual-check.mjs；读取 artifacts/visual-report.json。
- **参考实现/预期证据**：5/5 通过，全部 0/329,160 像素差异（0.0000%），容差 0.5%。
- **门禁**：否（仅记录证据）

### E4 · 无障碍扫描与键盘实测

- **判定条件（是/否）**：记录 axe 扫描次数与违规数、键盘用例数。
- **检查方法**：a11y.spec.ts、keyboard.spec.ts；查看 e2e-report。
- **参考实现/预期证据**：6 次 axe 扫描，0 violations；键盘用例 2/2 通过。
- **门禁**：否（仅记录证据）

### E5 · 首屏传输实测

- **判定条件（是/否）**：记录首屏请求数量、同源总传输字节数和按 JS / CSS / 字体分类的大小，并与预算对比。
- **检查方法**：node scripts/measure-initial.mjs；读取 artifacts/initial-load.json。
- **参考实现/预期证据**：总传输 143,745 B；JS 52,612 B；CSS 4,174 B；字体 84,812 B；2 个字体文件。
- **门禁**：否（仅记录证据）
