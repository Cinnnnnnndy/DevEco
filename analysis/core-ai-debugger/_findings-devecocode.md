# 「AI 能力」规划与 DevEco Code 的关系 · 分析结论

> 2026-11-30 · 范围：仓库内规划材料 + I02 访谈纪要。标「推断」的是分析判断，不是材料原文。
> 对象：33 端侧模型调试台的三层（① 模型比对 ② 能力追踪 ③ Agent 原生），以及 demo 左侧「AI 能力」栏（应用自带模型 + 被小艺调用的意图）。

---

## 1. 现有规划怎么给 Studio / DevEco Code / CLI·MCP 定位

| 出处 | 原文要点 |
|---|---|
| `analysis/overall-planning/index.html` ·「分析 / 二 ADE、IDE 与 Agent：三类职责与调用关系」 | 三层：任务组织（ADE）→ 执行（Agent，「根据任务调用 IDE 提供的工程工具」）→ 工程基础（IDE，「提供上下文、工具与可验证环境……向执行层返回状态、日志和证据」）。调用闭环：目标 → ADE 组织 → Agent 调 IDE/工具 → 运行证据返回 → 验收 |
| 同上 ·「四 DevEco Studio 与 DevEco Code 的定位建议」 | **Studio：开放的工程能力平台**，「允许开发者选择 DevEco Code 或第三方 Agent」，并提醒「避免接入体系仅服务单一 Agent」。**DevEco Code：专业工程开发 Agent**，「以鸿蒙多设备开发、调测与性能调优为差异化方向」；标注「定位建议待验证」 |
| 同上 ·「五 三个战略问题」 | 「IDE 是否成为 Agent 的基础设施？若用户自由选择 Agent，Studio 如何保持工程价值，并与 DevEco Code 明确职责与开放边界？」 |
| 同上 ·「01 策略总览」 | 「26X DevEco Code CLI 已落地、GUI 落地中」；边界「不拼模型，不自建通用 Agent，不全面追赶通用 IDE 功能」 |
| 同上 ·「04 开放接入与工具基础 › 工程能力开放与扩展」 | 「按统一能力契约接入第三方 Agent，并提供授权、状态与证据回传」（11-02 重点：开发能力插件化） |
| `创新点_三个方向_202609_3.pptx` 第 3 页「两类客户、两种入口」 | **CLI / TUI / 插件入口**（DevEco CLI、MCP、Skills 包）服务 38+ 家头部；**GUI 入口**（DevEco Studio、DevEco Code）服务小厂与个人；共享同一套平台能力 |
| 同 deck 第 4 页 | 「CLI 开放 Skill／MCP，随 7.1 于 12/30 发布」「Studio／Code／CLI 三端融合推进中，阶段二已合入」「深层互动场景……列为 8.X 候选（阶段三）」 |
| 同 deck 第 7 页 | 「工具链（DevEco CLI）在被采纳，Agent（DevEco Code）没有被采纳」：30 日下载 CLI +127%，Code +1.2%（口径含 CI 重复安装，只看趋势） |
| 同 deck 第 9 页 | DevEco 现状属「闭门」（自研 AI 插件内置、MCP 只做客户端）；参照系应是「微软的渐进开放」 |
| `deveco-ecosystem-sentiment.html` | DevEco Code「不是一个 IDE」，是 HDC 2026 发布的终端 Agent，基于 OpenCode；CodeGenie 与 DevEco Code「尚未在 IDE 里形成统一入口」；**IDE、CLI、DevEco Code 均无 Linux**；DevEco CLI「依赖本机 DevEco Studio ≥ 6.1.0（社区转述）」 |
| `analysis/walkthrough-26.0/` | DevEco Code 26.0「融合版本」= **Studio 内的 DevEco Code 插件**。也就是说 DevEco Code 同时有 TUI 和 Studio 面板两种形态 |
| `analysis/agent-workspace/README.md` §4 | 编辑视图 =「项目树 + 编辑器 + 右侧 DevEco Code + 底部 Run」，和工作台共用同一份任务状态 |
| `analysis/ai-dev-readiness/…` ·「两个方向不要混讲」 | 「让外部 AI 会写鸿蒙」：DevEco 是**主场**。「让鸿蒙应用进 AI」（HMAF、意图框架、小艺）：DevEco 是**辅助**，负责「提供接入用的 Skill、调试和测试工具」 |

**小结**：规划里能力本体在 CLI/MCP/Skill 一侧，**Studio 是工程平台和查看器**，**DevEco Code 是众多调用方之一**（首方调用方，但不是唯一的）。两份材料都没有把 DevEco Code 定为独占入口。

---

## 2. 和哪些已有条目重叠或衔接；规划里有没有端侧模型和小艺意图

### 2.1 规划里没有：端侧模型调试、小艺意图调试

- 27X 整体规划（8 个专题、4 个新增专题、5 个发力场景）、两份创新方向 deck 里都**没有**端侧模型、推理、NPU、量化、意图调试这类条目。在 demo 和 analysis 全量 grep 了 NPU、推理、量化、PSNR、MindSpore，除 33 号外没有命中有效内容。
- `site/catalog.js` 的 33 号条目自己写着 `note: '规划外新增'`。闫浩 11-25 也说了「我看你们规划没有这个方向」。
- `changelog/2026-10-27.md` 明确划过边界：规划第 29 项「智能体与 Skill 开发」指的是开放工程工具，「**不是开发小艺智能体**」。
- 现有 demo 里的小艺，方向都是**反的**：小艺是调用 DevEco 的入口，不是被调试的对象。例子有 12 号「注册为小艺意图」跑 Workflow、23 号「系统意图」页（把 DevEco 工具注册成意图）、06 号语音、25 号手机。`deveco-platforms` 写的「盘古 + 小艺原生」，说的也是 IDE 自身的 AI。
- 唯一沾边的是 `ai-dev-readiness` 的「方向二：让鸿蒙应用进 AI」：给 DevEco 的定位是「辅助：提供接入用的 Skill、调试和测试工具」，并指出「HMAF 接入还没有对应的开发 Skill」。官方仓库里有 `hmos-ability-insight-intent-generator`。**第二层的意图部分正好填这个「调试和测试工具」的空位**（推断）。

### 2.2 能衔接的已有条目

| 编号 / 条目 | 关系 | 对应层 |
|---|---|---|
| **23 开放 MCP 与 Skill** | 第三层就是 23 号的具体案例：开放的是一项可验证的工程能力。23 号的「模型来源 / 本地模型」指 Agent 自己用的大模型，和「应用的端侧模型」容易混淆（见 §4） | ③ |
| **24 插件化开放** | 模型调试可以做成插件，推理泳道复用 Profiler 的采集 | ①② |
| **03 症状调优 / 10 可视化调优** | 都属于「调优与问题闭环」专题（11-02 重点）。改前改后对比、落到代码行，和「方案 A–D 对比」「Code Lens 推理统计」思路相同；要和 Profiler 智慧调优划清边界 | ② |
| **22 冷启动报告 / 28 冻屏报告 / 08 结论先行** | 「Agent 生成报告 + 结论卡 + 可点开详情」的呈现方式可以直接复用到比对报告 | ③ |
| **31 Agent 工作台** | 「证据归档到任务」：比对报告和评测结果就是一类证据 | ③ |
| **12 自动化 Workflow** | 夜间长任务、固化流程。「转换→真机→比对→评测」可以存成 Workflow | ③ |
| **32 Device Box / 19 远端 / 27 云端模拟器** | NPU 比对要在真机上跑；远端或云端真机对应 Google AI Edge Portal 的做法。模拟器能否跑 NPU 待确认 | ① |
| **02 场景化体检** | 意图回放可以作为上架前的一项自检 | ②（意图） |
| **05 就地对话** | 代码行上的推理统计、从事件就地交给 AI | ② |
| **34 子 Agent / DevEco Code 结构化输出** | 长任务结论卡在 DevEco Code GUI 里怎么显示 | ③ |
| 规划专题「工程能力开放与扩展」「调优与问题闭环」「可信审阅与可追溯交付」 | 依次对应 ③、①②、证据卡 | — |

---

## 3. 建议分工：三层分别归谁，以及用户怎么走

**原则（推断）**：沿用规划的三层职责，**能力本体放在 CLI / MCP，Studio 负责看和深挖，DevEco Code 和第三方 Agent 负责执行和改代码**。同一份 JSON + HTML 报告是这三方共用的边界。

| 层 | 能力本体（算 / 采） | 谁来看 | 谁来执行、改 |
|---|---|---|---|
| ① 模型比对 | **CLI / MCP**：`inspect / run / compare`，Linux 可跑，`--gate` 可进门禁 | **Studio**：结构图、同步点、热力图、源码回溯，这些本身就要图形界面；浏览器打开 HTML 报告兜底 | Agent 按建议改混合精度配置后复跑，DevEco Code 或任意 Agent 都行 |
| ② 能力追踪 | **CLI / MCP + 运行时埋点**：`capability.trace / capture / eval`、`intent.replay` | **Studio** 为主：Code Lens、五段泳道、事件表都要编辑器加设备现场；放进 Profiler 或 Device Box，不另起窗口 | **DevEco Code 最适合**：错在前后处理或意图描述时，修复就是改 ArkTS、改意图声明，属于专业工程任务 |
| ③ Agent 原生 | **CLI + MCP + 官方 Skill**（如 harmony-model-tuning），进官方 Skill 仓库，`devecocli init` 可装进 Claude Code、Codex | 结论卡：在调用方里显示，DevEco Code 面板或终端都可以 | 调用方**不限**：Claude Code、Codex、DevEco Code、CI。DevEco Code 的优势是预装、零配置，不是独占 |

**DevEco Code 的角色（推断）**：它是第三层的**首方默认调用方**，也是第二层**修复环节的主力**。它的差异化来自「预装 Skill + 内置工具 + 在 Studio 融合面板里一键跳到比对视图」，**不应该把工具做成它独有**。

### 三条用户路径

**A 头部团队（I02 型，不开 IDE）**
自有 Agent（Claude Code / Codex）装官方 Skill → 调 `deveco model compare` / `capability.eval` 跑夜间任务 → 早上看结论卡 → 流水线用 `--gate` 做门禁 → 偶尔用浏览器或 Studio 打开 HTML 报告。
全程不碰 DevEco Code。

**B 小厂和个人（Studio + 融合版 DevEco Code）**
1. Studio 里真机运行，「AI 能力」栏标出用户改过的两次识别。
2. 在事件上「存为评测样本」，或者「交给 DevEco Code」。
3. DevEco Code 调同一套 MCP 工具跑比对和多方案评测。
4. 面板出结论卡，点「在 Studio 中看比对」跳到第一层视图。
5. 接受 `model-config.json` 的 diff，回到真机复验。

**C 意图（小艺调用应用）**
1. 声明或修改意图。
2. `intent replay` 用一组话术批量回放，看匹配和参数抽取。
3. DevEco Code 改意图描述和参数约束。
4. 再次回放。
5. 作为上架前体检项（衔接 02 号和元数据预审 Skill）。

---

## 4. 冲突、风险与待确认问题

1. **调用方叙事不一致。** `parked-规划与接口草案.html` 07b 写「DevEco Code 是这个方向的首选调用方」，demo ③ 演示的却是「Claude Code · 终端」，工具清单写「Claude Code、Codex、DevEco Code」。再加上 deck 第 7 页的采纳数据（Code +1.2%）和 I02 的访谈（只用 Claude Code、Codex），**建议汇报口径用「任意 Agent 可调，DevEco Code 预装即用」**。可以考虑在 demo ③ 加一个 DevEco Code 版本，或者加切换。
2. **开放和闭门之间的取舍。** 如果模型调试工具只给 DevEco Code，就和规划里「避免只服务单一 Agent」、deck 第 9 页的「渐进开放」相冲突。反过来全开放，DevEco Code 又少一个差异化点。这需要产品给一个立场。
3. **「不拼模型」容易被误读。** 规划边界写着「不拼模型」，本方向却全是模型字眼。汇报时要先讲清楚：这是**开发者自己模型的调试工具**，不是我们去训练或比拼模型。
4. **名字撞车（推断）。** 23 号和 DevEco Code 里的「模型」指 Agent 用的大模型（内置、自带 Key、本地），`deveco model` 很可能被理解成「切换 AI 模型」。建议命名空间改用 `deveco aimodel` 或 `deveco ml`，或者统一挂在 `deveco capability` 下。需要和 CLI 团队对齐。
5. **「屏蔽 IDE 底座」目前还做不到。** 有两个现实约束：CLI 依赖本机 Studio ≥ 6.1.0（社区转述）；IDE、CLI、DevEco Code 都不支持 Linux。第三层的「Linux 门禁」以 CLI 去掉 Studio 依赖、支持 Linux 为前提，要写进 P0 依赖。
6. **跨出了规划已划定的范围。** `ai-dev-readiness` 定的是「DevEco 主承接方向一，方向二只辅助」，10-27 也澄清过「不是开发小艺智能体」。第二层的意图部分会把 DevEco 带进方向二，**需要 HMAF / 小艺团队认领数据接口**（匹配结果、参数、话术回放权限），否则只能停在概念演示。
7. **小艺有两种角色，容易讲混。** 已有 demo 里小艺是「调用 DevEco 的入口」，33 号里小艺是「被调试的调用方」。同一场汇报里要分开说。
8. **和 Profiler / 调优专题的边界。** 推理耗时泳道建议复用 Profiler 的采集，数值比对和能力追踪是新增部分。归属要和 03、10、24 的负责人对齐。
9. **规划挂在哪条主线（推断建议）。** ①② 挂「03 运行验证 › 问题定位、复验与交付检查」（验得了，11-02 调优重点）；③ 挂「04 工程能力开放与扩展」（接得进，开发能力插件化）。时间上，7.1（12/30）CLI 开放 Skill / MCP 是第三层接口最早能搭上的窗口；GUI 部分落在 8.X 更现实。
10. **仍缺数据。** 上架应用里用 MindSpore Lite / CANN 的数量、意图调用成功率基线、MindSpore Lite / CANN 能否按算子导出中间值，都沿用主报告第 12 节的待确认项。

---

## 5. 可直接贴进报告的结论段

端侧模型调试是现有 27X 规划之外新增的方向：规划和两份创新方向 deck 都没有端侧模型或小艺意图调试的条目，已有材料里的小艺只是「调用 DevEco 的入口」。它和规划的衔接点很清楚，也正好落在规划对三者的分工上。规划把 IDE 定为「提供上下文、工具与可验证环境」的工程基础，把 DevEco Code 定为「以调测与性能调优为差异化」的专业工程 Agent，并要求能力按统一契约开放给第三方 Agent。据此建议：三层能力的本体放进 DevEco CLI / MCP 和官方 Skill，作为「开发能力插件化」的一个可验证案例；DevEco Studio 承担模型比对和能力链路的可视化深挖；DevEco Code 作为预装即用的首方调用方，负责夜间调优和「改 ArkTS / 改意图描述」的修复环节，但不独占这些工具。这样第三层能搭上 7.1 的 CLI 开放窗口，并服务 I02 这类不开 IDE 的头部团队，前提是 CLI 解除对 Studio 的依赖并支持 Linux。第二层的意图部分会把 DevEco 从「让外部 AI 会写鸿蒙」扩展到「让鸿蒙应用进 AI」，需要 HMAF / 小艺团队开放调用数据后才能落地。（以上分工与时间窗为推断，待产品评审确认。）
