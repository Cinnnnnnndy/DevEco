# 交接文档 · 端侧模型调试（对标 Apple Core AI Debugger）

> 更新：2026-11-30 · 负责人：王欣迪（与昱程共同推进）· 汇报节点：**11-30 汇报**
> **本轮（cloud agent · 2026-11-30）已完成**：文件入库；`_findings-*` 并入报告 05/07b/12/13；demo ① 推理泳道可展开算子子泳道、② 结构图改为算子节点+数据流；`standalone-new.html` 已删；catalog 已挂 33 与报告；standalone 已重建。待办：重截缩略图、与昱程对齐、intent「重放」按钮。

> 所有文件都在 `01_DevEco/DevEco-repo/` 下，**全部未 commit / 未 push**，由仓库主人自己提交（身份见仓库 `CLAUDE.md`）。

---

## 1. 任务来源

2026-11-25 闫浩在 WeLink 交代（原话在 `analysis/core-ai-debugger/index.html#brief`）：

- 和昱程做一个面向鸿蒙 IDE 的新特性，研究 https://developer.apple.com/core-ai-debugger/ 。
- 闫浩汇报时已经给毛总讲过，**昱程知道大概思路**；现有规划里没有这个方向，做出来备着给毛总呈现。
- 看能否**屏蔽 IDE 底座、面向 Agent 使用**；判断是「未来手机系统就是 AI，底层就是模型」。
- ArkTS / ArkUI 要介入「**以应用能力为对象**」的端侧模型调试调优；对标 Swift + Core AI。

另有一条 ChatGPT 分享链接（chatgpt.com/share/6b06aa59…）一直抓取失败，内容**从未纳入**。

## 2. 核心主张（当前版本）

把调试对象从「模型文件」换成「应用能力」，分三层：

| 层 | 内容 | 定位 |
|---|---|---|
| ① 模型比对 | 真机/NPU 执行，逐算子中间张量，与 PyTorch 参考按同步点比对（PSNR 等五指标），A/B/差值热力图，回溯源码 | 补齐，对齐 Core AI Debugger |
| ② 能力追踪 | 一次能力调用拆成 ArkUI 事件 → ArkTS 前处理 → 推理 → 后处理 → 渲染；覆盖小艺调用应用意图；错例一键进评测集或带输入进 ① | 差异化 |
| ③ Agent 原生 | 同一套能力做成 CLI + MCP + Skill，Linux 可跑、可做门禁；IDE 只是查看器 | 屏蔽底座 |

## 3. 文件清单与状态

| 文件 | 是什么 | 状态 |
|---|---|---|
| `analysis/core-ai-debugger/index.html` | 研究与设计方向主报告（浅色）：任务来源 → 结论 → Apple → 其他厂商 → 鸿蒙缺口 → I02 用户证据 → 三层方向 → 07b 与 DevEco Code 关系 → 接口草案 → Demo 说明 → 待确认 → 来源 | 11-27 最后改过（另一会话），**还没并入 11-30 的两份 findings** |
| `analysis/core-ai-debugger/_findings-devecocode.md` | 子 Agent 分析：AI 能力这块规划和 DevEco Code 的关系 | 11-30 新增，待并入报告 |
| `analysis/core-ai-debugger/_findings-xiaoyi.md` | 子 Agent 调研：小艺底层模型 | 11-30 新增，待并入报告 |
| `analysis/core-ai-debugger/core-ai-debugger-学习笔记01/02-*.md` | Apple 调试器界面与分析逻辑、场景价值与截图研究 | 11-26/27 另一会话产出 |
| `analysis/core-ai-debugger/parked-规划与接口草案.html` | 从主报告移出暂存的规划与接口草案 | 暂存 |
| `demos/33-model-debugger/index.html` | Demo 主文件，三场景 `#trace` `#compare` `#agent`，鸿蒙 HDesign 2.0 | 11-30：① pto 泳道；② 对齐 Apple 比对能力（同步点 A↔B、阈值图例、五种指标着色、参考/配置会话、Table/Image/Split）；门禁 ✅ |
| `demos/33-model-debugger/standalone.html` | 单文件版（内联样式和图标），给 Cowork 预览面板、发附件用 | 随 index 重建 |
| `demos/33-model-debugger/standalone-new.html` | 11-27 另一会话留下的单文件版本 | 旧，确认无用后可删 |
| `site/tools/inline.py` | 单文件打包脚本：`python3 site/tools/inline.py demos/33-model-debugger/index.html` | 可用于其他 demo |
| `site/catalog.js` | 启动页加了两张卡：「鸿蒙特征/首发」第一张（33 号，key 标重点），「竞品与趋势」第一张（报告） | 已改，和其他未提交改动混在一起 |
| `site/thumbs/33-model-debugger.jpg` | 启动页缩略图 | **11-25 截的，demo 已改，需重截** |

## 4. 11-30 这轮做了什么

用户要求（四条）及结果：

1. **能力链路复用 pto-design-system 的 swimlane-task（canvas `drawTaskBar` / tooltip；vendored 于 `demos/_shared/pto-swimlane-task.js`）** —— 已完成。
   - 参考：`github.com/yinyucheng0601/pto-design-system`，用户给的 `swimlane/` 只有 `styles.css`，完整 pattern 在 `patterns/swimlane-task/`。
   - 改动：泳道名列 + 时间刻度头 + 实色条（模型条带 IN/OUT 端头）+ 首个错误红线与旗标 + 悬停提示 + 点选淡化其他泳道。泳道数据改为真实毫秒（ocr 83 ms / 超分 146 ms / 记一笔 548 ms / 查账单 377 ms）。
   - 左侧「AI 能力」列表：选中的能力展开为链路小导图，点某一步会联动选中对应泳道。（原 pattern 没有导图，这部分是按同一视觉自行设计的。）
2. **推理事件、评测集无法点击** —— 已修。
   - 原因：旧 `standalone.html` 是 11-26 的版本，没有切换代码；`index.html` 里事件表一直显示在泳道下方，点了像没反应。现在三个视图互斥，四个能力都测过。查账单补了 3 条回放样本。
3. **AI 能力规划和 DevEco Code 的关系** —— 见 `_findings-devecocode.md`。要点：
   - 现有 27X 规划和两份创新方向 deck **都没有**端侧模型或小艺意图调试条目；已有 demo 里的小艺都是「调用 DevEco 的入口」，方向相反。
   - 建议分工（推断）：能力本体放 CLI / MCP / 官方 Skill；Studio 做比对和链路的可视化深挖；DevEco Code 是预装即用的首方调用方，负责夜间调优和改 ArkTS / 改意图描述，**不独占**。
   - 风险：`deveco model` 易被理解为切换 AI 大模型，建议换名（如 `deveco aimodel`）；CLI 目前依赖本机 Studio、不支持 Linux，「屏蔽底座」和 Linux 门禁要以此为前提；口径要统一为「任意 Agent 可调，DevEco Code 预装即用」（demo 场景 ③ 演示的是 Claude Code）。
4. **小艺使用的底层模型** —— 见 `_findings-xiaoyi.md`。要点：
   - 云侧以盘古为主（openPangu 2.0，HDC 2026），解题走「盘古-DeepSeek」（官方支持页原文），小艺 Claw 接入 Kimi K3 可自选模型。
   - 端侧：HarmonyOS 7 起高端机有 30B MoE 全模态模型（Mate XT 2 首发、Mate 90 Pro Max 及以上）。
   - **意图匹配和参数抽取用哪个模型、在端侧还是云侧，华为没有公开。** 三方应用能用的端侧大模型是 Data Augmentation Kit 的 Qwen2.5-7B（需白名单、手机侧可能不支持）。
   - 对 demo 的启示：意图这一段只能做「模型无关的调用链可观测」，并标注端/云、按机型对比；前提是小艺侧开放 trace。

## 5. 用户最新反馈（未处理）

- **「现在做的没有到算子级别 —— 1130 汇报」**：11-30 汇报前需要把「算子级」讲清楚、做实。目前算子级只在 demo 场景 ② 有（同步点列表 + 结构图按模块分组 + 单个算子检查器），场景 ① 能力链路停在「推理」一整段。建议的下一步：
  - 场景 ① 的推理泳道可展开为算子子泳道（每个算子耗时、计算单元 CPU/NPU、是否回落 CPU），对齐 Apple Instruments 的 Core AI 模板；
  - 场景 ② 结构图改为真正的算子节点图（数据流连线、算子类型、输入输出 shape），对齐 Core AI Debugger 的 Structure Viewer；
  - 报告 03 章已写「比对按算子做」，07 章第一层和 Demo 说明要同步强调算子级；
  - 先和用户确认「算子级」指的是数值比对（已有），还是性能剖析（没有），还是结构可视化（较粗）。
- 用户贴过另一会话对 Apple 官网的「场景 + 竞品趋势」总结（三场景：可视化结构 / 真机执行 / 验证推理正确性；趋势：端侧部署期调试、软硬一体护城河、正确性验证自动化、可视化变成可执行可交互、工具链下沉）。内容与报告 03、04 章基本一致，可作为汇报口径参考；其中「竞品」写了 TensorBoard、ONNX Runtime/Olive 等，与报告 04 章选的不完全一样，汇报时以报告为准。

## 6. 待办

| 优先级 | 事项 |
|---|---|
| P0 | ~~算子级~~：demo ① 算子子泳道 + ② 算子节点图；报告 02/03/07/09 已强调 |
| P0 | ~~比对场景对齐 Apple Core AI Debugger~~：同步点配对、按相似度/执行顺序、指标阈值着色、对照参考或另一配置、张量三视图随算子/切片变化 |
| P0 | ~~并入 findings~~：已写入报告 05 / 07b / 12 / 13 |
| P1 | 和昱程对齐闫浩给毛总讲的思路；请对方补 ChatGPT 分享链接内容 |
| P1 | ~~重截缩略图~~：已更新 `site/thumbs/33-model-debugger.jpg` |
| P1 | ~~确认 `standalone-new.html`~~：已删除 |
| P2 | intent 表里的「重放」按钮还不能用 |
| P2 | 待补数据：使用 MindSpore Lite/CANN 的应用数；意图调用成功率基线；CLI 命令命名与 Linux 支持节奏（问 DevEco CLI 团队）；HMAF/小艺能否开放调用 trace |

## 7. 规则与工具备忘

- **Demo 必须遵守** `design-system/SKILL.md`：只用 `.de-*` 组件和 token，图标只从 `design-system/icons/sprite.svg` 取（ID 查 `manifest.json`），不手绘 svg、不用 emoji。改完跑门禁：
  `node design-system/scripts/verify-fidelity.js demos/33-model-debugger/index.html`
- **改完 index.html 要重建单文件版**：`python3 site/tools/inline.py demos/33-model-debugger/index.html`。Cowork 预览面板只能看单文件版，`index.html` 在预览面板里会显示成无样式。
- **报告类 HTML 默认浅色**，不跟随系统深色；会议记录放最前；卡片不加彩色描边。
- **沙箱截图**：playwright chromium 已装，启动前需 `export LD_LIBRARY_PATH=~/libroot/usr/lib/aarch64-linux-gnu`（手动解包的 libXdamage）；本地服务在同一条 bash 命令里起、用完 kill。
- **Git**：提交身份 `Cindy_wxd <209322477+Cinnnnnnndy@users.noreply.github.com>`，不加 Claude 署名；push 由用户在终端执行。
