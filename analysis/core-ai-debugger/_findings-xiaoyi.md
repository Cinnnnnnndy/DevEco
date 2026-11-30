# 小艺底层模型调研（截至 2026-11-30）

> 子 Agent 网络调研结果，尚未并入 index.html。证据标签：官方原文 / 官方公告 / 多源媒体 / 单一来源 / 推断。

**结论：**小艺不靠单一模型，是多个模型组合起来用的。
- **云侧**：主力是盘古。2026-06 发布了 openPangu 2.0，同时接入第三方模型：DeepSeek 用在推理和解题场景，Kimi K3 用在小艺 Claw。
- **端侧**：HarmonyOS 7 起，高端机型上有一个 30B MoE 全模态模型。
- **调用应用**：通过 HMAF 2.0 和意图框架。**到底是哪个模型在做意图匹配和参数抽取，华为没有公开过。**

## 1. 云侧模型

| 时间 | 事实 | 证据 |
|---|---|---|
| 2023（HarmonyOS 4） | 在盘古 L0 基础上，用消费者场景数据精调出 L1 对话模型，用到小艺里 | 单一来源（券商研报）[方正证券](https://www.foundersc.com/u/cms/www/ZX/20231013/18f12777fd31457bae155ee5de7fe0dd.pdf) |
| 2025-02-05 | 小艺 App 接入 DeepSeek-R1 Beta，做成「智能体」形态（入口：发现-智能体）；算力来自昇腾，由硅基流动和华为云提供推理 | 多源媒体 [IT之家](https://www.ithome.com/0/828/781.htm)、[新浪](https://finance.sina.com.cn/tech/digi/2025-02-08/doc-ineistru9723935.shtml)、[观察者网](https://www.guancha.cn/economy/2025_02_06_764175.shtml) |
| 2025-02 | 网页版小艺：快捷问答用的是盘古，「深度思考」模式调用 R1 | 单一来源（博主实测）[豆瓣](https://www.douban.com/note/870298962/) |
| 2025-06 HDC | 华为云发布盘古 5.5（718B MoE）；「小艺深度整合盘古 5.5」只有一家媒体写过 | 盘古 5.5：多源媒体 [网易/智东西](https://m.163.com/dy/article/K2HC2EBM051180F7.html)；整合小艺：单一来源 [太平洋科技](https://www.pconline.com.cn/focus/1938/19389332.html) |
| 2025-06 起 | 开源 Pangu Pro MoE 72B、Embedded 7B，后续 openPangu-Ultra-MoE-718B、Embedded-1B/7B，训练与部署都在昇腾上 | 官方原文（模型卡）[HuggingFace](https://huggingface.co/openpangu/openPangu-Embedded-7B-model) |
| 2026-06-12 HDC | openPangu 2.0：Pro 总参 505B / 激活 18B；Flash 总参 92B / 激活 6B；上下文 512k，强化 Agent 能力 | 多源媒体 [网易/智东西](https://www.163.com/dy/article/KV8C1G6L051180F7.html) |
| 2026-06 HDC | 表态「持续引入业界优质大模型」 | 单一来源 [网易科技](https://www.163.com/tech/article/KV8766IS00099504.html) |
| 当前 | 小艺深度解题智能体「基于盘古-Deepseek大模型」，要求 HarmonyOS 6.1+ | 官方原文 [华为支持页](https://consumer.huawei.com/cn/support/content/zh-cn16051425/) |
| 2026-07-23 | 小艺 11.6.6.300：小艺 Claw「接入 Kimi K3 旗舰模型，多个模型自由选择」，选模型时显示 AI 点数消耗 | 多源媒体 [IT之家](https://www.ithome.com/0/980/861.htm)、[经济观察网](http://www.eeo.com.cn/2026/0724/972695.shtml)、[界面](https://www.jiemian.com/article/14823455.html) |
| 开发者侧 | 小艺开放平台有 LLM、工作流、A2A、OpenClaw 等模式，可自配模型 Endpoint/Key，第三方智能体背后可以是任意模型 | 单一来源 [CSDN](https://blog.csdn.net/weixin_42126677/article/details/169923057) |

**路由方式（推断）：**日常对话与系统任务走盘古；解题、深度推理走「盘古+DeepSeek」；小艺 Claw 用户自选；第三方智能体用开发者自选模型。自动路由规则未公开。通义、智谱直接接入小艺主对话的证据没有找到。

## 2. 端侧模型

- **早期做法：**云侧大模型经剪枝、量化、蒸馏放到端侧，负责预处理请求与上下文再转云端；参数规模未公开。官方原文 [华为云](https://www.huaweicloud.com/cloudplus/twentiethphase/detail07.html)、多源媒体 [澎湃](https://m.thepaper.cn/newsDetail_forward_25132803)
- **HDC 2026：**原生 30B 入端模型，针对麒麟量化剪枝，推理速度 +50%、内存 −20%、专家切换频率 −50%。多源媒体 [智东西](https://www.163.com/dy/article/KV8C1G6L051180F7.html)
- **首发机型：**Mate XT 2（2026-09，HarmonyOS 7）首发 30B MoE 全模态端侧模型；Mate 90 系列只有 Pro Max 及以上部署，另有 6B 图像编辑模型。多源媒体 [站长之家](https://www.chinaz.com/2026/0907/1775763.shtml)、[新浪](https://finance.sina.com.cn/tech/mobile/n/n/2026-10-01/doc-initsyam6779713.shtml)、[腾讯](https://news.qq.com/rain/a/20261001A070IU00)
- **激活参数「2B」**只见于 [爱企查词条](https://aiqicha.baidu.com/details/ugknowledge?id=39cb16997212e82f687e1a100fad3256)，未核实。
- **推理栈：**开发者可用 MindSpore Lite Kit / CANN Kit / NNRt（麒麟 NPU）。小艺自己的端侧模型是否也跑这套栈：推断。
- **端云分工**（意图识别、ASR、槽位抽取各在哪侧）官方没有明细；「端侧优先开关」只见低可信单一来源 [sjpdd](https://www.sjpdd.com/htmls/2114.html)。

## 3. 小艺怎么调用应用

- HMAF 1.0（HDC 2025）首发，小艺开放平台同期上线。多源媒体 [极客公园](https://www.geekpark.net/news/350673)
- HMAF 2.0（HDC 2026）「意图即服务」：Agent Skill、元服务、意图框架、MCP 接入，首次开放 GUI 操控，复杂任务成功率 >90%。多源媒体 [智东西](https://www.163.com/dy/article/KV8C1G6L051180F7.html)、[IT之家](https://www.ithome.com/0/963/548.htm)；开放平台支持端/云 A2A 与 A2UI 协议 [凤凰网](https://tech.ifeng.com/c/8txLwzidnt4)
- Intents Kit 把应用功能分发到小艺对话、搜索、建议三个入口；**意图能力申请注册只对企业开发者开放**。官方原文 [Intents Kit 简介](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/intents-introduction)
- **哪个模型做意图匹配和槽位抽取：没有任何公开说明。**
- 开发者工具：DevEco Studio 6.0.0 Beta2 起 CodeGenie 可生成 5 类 `@InsightIntent*` 装饰器，右键「Add Intent Plugin」注册到开放平台（多源媒体 [思否](https://segmentfault.com/a/1190000047414557)、[文档镜像](https://developer.harmonyos.cool/docs/tools/ai-assist/ide-insight-intent2/)）；官方指南「通过小艺端到端调测意图」（单一来源转引 [woshipm](https://www.woshipm.com/share/6400372.html)）；早期需邮件报备、真机打开「意图框架调试」开关（单一来源 [CSDN](https://blog.csdn.net/weixin_69135651/article/details/144033097)）。
- **没有发现**能看到「为什么匹配/没匹配到某个意图、抽出了哪些参数」的调试工具。

## 4. 三方应用能否调用系统端侧大模型

- Data Augmentation Kit：知识库、检索、RAG、端侧问答模型；端侧问答与 RAG **只支持 PC/2in1**，手机平板只有智能检索。官方原文 [文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/dataaugmentation-introduction)（经搜索摘要确认）
- 接口 `localChatModel.init()/chat()`，HarmonyOS 6.0.0(20) 起；默认模型 **Qwen2.5-7B-Instruct**（不是盘古），经「本地AI模型管理」下载；需提单申请白名单，企业优先。单一来源 [CSDN](https://harmonyosdev.csdn.net/6a0ed02110ee7a33f27425f9.html)
- 三方应用拿不到小艺自己用的 30B 端侧模型（推断）。

## 5. 对「应用能力被系统智能体调用」调试功能的启示

意图匹配和参数抽取这一段开发者完全看不到：模型不公开、端云分工不公开、不同机型（有无 30B 端侧模型）与不同模式（盘古 / DeepSeek / Kimi / 用户自选）结果可能不同，现有工具只覆盖生成、注册意图和真机端到端「跑通」。所以切入点应是**模型无关的调用链可观测**：用户语句 → 命中哪个意图/Skill → 抽出哪些槽位 → 应用收到什么入参 → 执行结果，并支持多设备对比、标注每一步在端侧还是云侧。前提是小艺侧开放 trace 接口，需要和内部团队协调（推断）。

## 无法核实

1. 小艺主对话当前默认云侧模型版本（盘古 5.5 / openPangu 2.0 / 内部版本）。
2. 30B 端侧模型的激活参数、品牌归属、支持机型。
3. 意图识别与槽位抽取用哪个模型、在端侧还是云侧。
4. ASR、图像理解的端云分工。
5. 小艺 Claw 除 Kimi K3 外还有哪些可选模型；通义、智谱是否接入。
6. 意图调试官方页面现行内容（需 JS 渲染未抓到）；HarmonyOS 7 / API 26 新调试能力。
7. Data Augmentation Kit 在 HarmonyOS 7 是否已支持手机（`textProcessing` API 仅单一来源 [掘金](https://juejin.cn/post/7669424835513925666)）。
8. 「盘古 5.5 和 DeepSeek V4 用于小艺」只见非官方导航站 [aitoolsnav](https://aitoolsnav.cn/tool/2851.html)，低可信。
