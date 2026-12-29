# 来源与授权（Provenance）

- 版本：1.0.0
- 生成日期：2026-12-29（Asia/Shanghai）

## 1. 一句话披露

本包是 **AI 生成的原创合成题**：Kettlefold、4 个配方、18 个图标、3 张插画、5 张参考图、界面、数据、代码与文档均为本包内新作；**没有真实客户委托，也没有真人设计师/前端工程师参与制作或署名**。本包**不满足**“真实委托脱敏”或“人类从业者按真实项目制作”的来源路径，也不声称满足；没有用虚构的客户、术语或履历去补齐这一来源差异。

## 2. 制作方式与作者

- 制作工具：AI 编程助手 **DeepSeek Harness**。
- 生成时间：2026-12-29。
- 原始需求、规格、图标/插画 SVG、参考实现、测试、rubric 与文档：由 AI 在 `2026-12-29` 生成并写入本仓库。
- 5 张参考图：由本包参考实现（React + Vite）在 Chromium 中运行后，用 `reference/scripts/visual-check.mjs --write-baseline` 截图生成；**不是外部下载，也不是文生图/扩散模型产物**。
- 没有向真实客户、咖啡品牌、设计师、前端工程师或数据提供方取材；没有模仿可识别的真实品牌界面。
- 本包没有真人作者署名；如接收方需要人类作者、人类审校或特定来源路径，请按自身规则决定是否采用。本包不会用虚构署名满足此类要求。

## 3. 资产逐项

| 资产 | 位置 | 来源与制作方式 | 许可 |
| --- | --- | --- | --- |
| 原始需求（三轮演进） | `task/brief.md` | AI 原创虚构委托简报，按真实前端工作流组织 | CC BY 4.0 |
| 复刻规格 | `task/spec.md` | AI 原创行为/视觉/无障碍规格 | CC BY 4.0 |
| 设计令牌 | `task/design-tokens.json` | AI 原创令牌值，与 `reference/src/styles.css` 一致 | CC BY 4.0 |
| 5 张参考图 | `task/images/*.png` | 由参考实现在受控环境运行并截图；同时作为输入与像素基线 | CC BY 4.0 |
| 18 个图标 | `task/icons/*.svg` | AI 在本仓库内原创编写 SVG path；24×24 网格、1.8px 描边 | CC BY 4.0 |
| 3 张插画 | `task/art/{cup,bag,topo}.svg` | AI 在本仓库内原创编写 SVG；不含第三方图片 | CC BY 4.0 |
| 配方数据 | `task/data/recipes.json` | AI 原创合成：4 个配方、每个 4 步、每个 3 个风味；无真实生产数据 | CC BY 4.0 |
| rubric | `task/rubric.json` / `.md` | AI 原创；由 `scripts/render-rubric.mjs` 从 JSON 渲染 Markdown | CC BY 4.0 |
| 参考实现 | `reference/src`、`reference/scripts`、`reference/tests` | AI 原创编写；未复制任何现成 UI 组件库、模板、他人项目源码或真实品牌页面 | MIT（根 `LICENSE`） |
| 字体 | `@fontsource-variable/inter@5.3.2`、`@fontsource-variable/fraunces@5.3.2` | Inter Project Authors；Fraunces Project Authors | SIL OFL 1.1（原文在 `task/licenses/`） |
| 运行时 React | `react@18.3.1`、`react-dom@18.3.1` | Meta Platforms, Inc. and affiliates | MIT（原文在 `task/licenses/React-MIT.txt`） |
| 开发/测试工具 | Playwright、Vite、TypeScript、axe-core、pixelmatch、pngjs | 仅开发/验证使用，除 React 外不进入应用运行库 | 见 `THIRD_PARTY_NOTICES.md` |

**没有使用**：真实客户资料、真实咖啡品牌/包装、库存照片、Figma 社区文件、第三方图标库/UI 组件库/CSS 框架、真实个人数据、真实生产数据、账号、Cookie、API key、内网地址或受限素材。

说明：配方中的国家/产区名（Ethiopia、Colombia、Brazil、Sumatra）是真实地理名称，只作为咖啡风味的通用背景；配方/农庄/批次名（Aster Vale、Bellwether、Ochre Line、Night Orchard）与所有数值均为虚构。

## 4. 许可与 AI 训练/改写授权

- **代码**：`reference/src`、`reference/scripts`、`reference/tests` 与根 `scripts/` 采用 **MIT License**；可自由使用、复制、修改、合并、发布、分发、再许可及销售，须保留版权与许可声明（见根 `LICENSE`）。
- **文档、数据、SVG 资产、参考图与截图**：采用 **Creative Commons Attribution 4.0 International（CC BY 4.0）**；可复制、再分发、修改、重混、商用与再许可，须给予适当署名、附许可链接并注明是否修改。署名示例：
  `Kettlefold synthetic task (2026), licensed CC BY 4.0; modified by <your name>.`
- **字体**：SIL Open Font License 1.1。字体通过 npm 安装并在构建时自托管；再分发字体文件时须随附 OFL 文本并遵守保留字体名称规则。OFL 不限制其渲染结果用于训练/评测。
- **明确许可**：在适用法律允许且制作方可授权的范围内，**明确允许**将本包的代码、规格、rubric、数据、图标、插画与参考图用于机器学习/深度模型的训练、微调、评测、基准测试、检索增强与改写加工（包括自动生成衍生物与商业用途）。CC BY 4.0 的署名要求适用于非代码内容；MIT 的声明适用于代码；第三方依赖保留自身许可。
- **AI 生成物的权属提示**：制作方不保证 AI 生成内容在所有法域都当然可受版权保护，也不对权属作法律保证；上述许可是在制作方可授权范围内的许可。若接收方所在法域要求人类作者，请按当地规则处理。接收方应自行确认其使用场景的法律要求；本包不构成法律意见。

## 5. 合规与隐私

- 数据为合成数据；没有真实个人数据、真实生产数据、地理位置轨迹、客户信息、通信内容、账号或凭证。
- 界面中没有真实人物照片、签名、水印、设备信息、手机号、邮箱或身份证号。品牌与所有配方名均为虚构；如与真实公司或产品重名，属巧合，不代表隶属或背书。
- 页面运行时不发起外部网络请求，不加载分析/追踪脚本，不设置 Cookie。唯一持久化是 `localStorage['kettlefold:favorites']`（合成配方 id 数组）；计时状态不持久化。
- 参考实现中的状态栏（9:41、信号、Wi-Fi、电池）与底部指示条是装饰性视觉外壳，不读取真实设备状态。
- 本包不提供任何真实咖啡、健康、安全或商业建议；界面与数据只用于界面复刻练习与模型评测。

## 6. 可追溯性与重建

| 需要重建的内容 | 命令 | 说明 |
| --- | --- | --- |
| 图标/插画与 reference 数据副本 | `node scripts/sync-inputs.mjs` | 图标/插画由本仓库内 SVG 常量重新生成；把 `task/data/recipes.json` 复制到 `reference/src/data` |
| rubric markdown | `node scripts/render-rubric.mjs` | 从 `task/rubric.json` 生成 |
| 5 张参考图与视觉基线 | `cd reference && npm run capture:reference` | 会重写 `task/images`；仅维护者确需刷新基线时运行 |
| 输入完整性 | `cd reference && npm run check:inputs`（或 `node ../scripts/check-inputs.mjs`） | 计数、数据结构、图片尺寸、许可文件、rubric 字段 |
| 构建 + 测试 + 视觉回归 + 首屏测量 | `cd reference && npm run verify` | 需要 Node ≥20 与 npm；安装依赖后运行 |
| 依赖锁定 | `reference/package-lock.json` | `npm ci` 复现；本包实测 Node 24.14.0 / npm 11.9.0 |

参考实现的 SVG 输入副本与 `task/icons`、`task/art` 内容一致；`reference/src/data/recipes.json` 与 `task/data/recipes.json` 内容一致。

## 7. 唯一性与交付用途

- 本包的独特组合是：**Kettlefold 手冲咖啡移动端三屏流程 + 5 个固定状态 + 4 个数据驱动配方 + 固定时钟冲煮状态机 + 暖纸张/深绿冲煮屏 + 可复跑的像素/无障碍/首屏验证**。它不是来自某个现成 UI 库的默认主题，也不是公开模板；没有复用团队已公开的 Eaves Post、Voice Dashboard 或其他订单的设计、数据、代码与素材。
- 作为 AI 训练/评测数据：可把 `task/brief.md`、`task/spec.md`、`task/design-tokens.json`、`task/images`、`task/icons`、`task/art`、`task/data` 作为解题者输入；`reference/` 与 `task/rubric.json` 作为评测/参考。不要让解题者在作答前看到参考实现。
- 作为人工评审样本：根 `README.md` 与 `VERIFICATION.md` 给出可复跑入口与实测结果。
- 交付方式：本包可按公开可复现的方式发布（公开仓库/数据归档）；平台或客户的最终使用条款若与本文件冲突，以双方约定为准。公开范围不含内部报价、平台对话、审查记录或本机路径。

## 8. 未确认事项与已知差距

1. **来源路径差距**：如第 1 节所述，本包不是真实委托脱敏，也没有真人设计师/工程师制作或署名；若某项验收硬性要求该路径，本包不满足。此点不通过虚构材料补齐。
2. **AI 权属**：未做法律意见；不同法域对 AI 生成物版权适格性的规则不同。接收方需自行确认。
3. **商标检索**：“Kettlefold”为虚构品牌名，未做正式商标检索；如用于商业发布前应另行核查。
4. **人类审校**：本包没有人类设计与代码签收记录；由独立评审/验收方决定是否采用。
5. **环境**：参考实现只在 Chromium（实测 151.0.7922.34）和 Node 24.14.0 下验证；Firefox/Safari、真实移动设备与屏幕阅读器未实测。像素基线依赖 Windows 11 字体渲染。
