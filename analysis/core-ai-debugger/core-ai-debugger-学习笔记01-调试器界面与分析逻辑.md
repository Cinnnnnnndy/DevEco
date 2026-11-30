# Core AI Debugger · 学习笔记 01：界面、分析粒度与使用场景

> 整理日期：2026-11-26
> 资料来源：Apple Core AI Debugger 产品页（developer.apple.com/core-ai-debugger/，已抓取）；用户提供的两张应用截图（比对视图、模型结构视图，截图时间戳 Wed Apr 1 9:41 AM）
> 核实来源：产品页原文；Apple 文档三篇（见参考，沿用 `analysis/core-ai-debugger/index.html` 研究阶段读过的原文，本次未重抓）；截图为用户提供的一手画面
> 定位：系列第 01 篇。补充 `analysis/core-ai-debugger/index.html` 里「Apple 怎么做」一节，那一节偏结论，这里偏界面和操作路径

---

## 0. 一句话结论

Core AI Debugger 的分析单位是**单个算子（operation）**，按**模块（module）**归组浏览，每个算子与 PyTorch 参考里的算子配成一对**同步点（sync point）**，并显示一个**相似度分数**；用户从分数低的算子出发，在源码、计算图和张量预览之间来回跳转。（截图中的列表是按执行顺序排列的，Similarity 列没有排序；能否按分数排序，页面没有写。）

---

## 1. 用语约定

| 本篇用语 | 指什么 | 易混点 |
|---|---|---|
| 算子 operation | 模型图里的一个节点，如 `Sdpa 0x1C2D`、`Concat 0x204D`、`Reshape 0x29CA` | 截图里 Concat / Reshape 这类名字后面的十六进制是图内编号，不是数据 |
| 模块 module | 按 PyTorch 模块层级归组的一组算子，如 `Sam3ViTLayer 1`、`Sam3MaskDecoder 1` | 同名模块在不同层级会重复出现（`Sam3ViTLayer 1` … `Sam3ViTLayer 12`） |
| 同步点 sync point | 一对配对成功的算子：Core AI 侧一个，PyTorch 参考侧一个 | 页面没有给出配对规则的细节，见第 6 节 |
| 相似度 similarity | 每个同步点的分数，截图里以 dB 显示（如 `16.03 dB`） | 当前选的是 PSNR 指标；dB 越高越接近参考 |
| 张量 tensor | 算子的输入或输出，带形状与类型，如 `1×200×512×float32`、400 KB | 页面可以展开张量预览并并排比较 |
| 参考运行 reference run | 用 PyTorch 原模型导出的逐算子中间值 | 页面只写「loading reference intermediate values」，文件格式与导出命令未在页面给出 |

---

## 2. 分析粒度：算子是最小单位，模块是浏览单位

截图和页面给出了四个层级，粒度从粗到细：

| 层级 | 在界面里怎么出现 | 用来做什么 |
|---|---|---|
| 模型 | 窗口标题 `sam3.aimodel`；结构树根 | 看模型整体形状 |
| 模块 | 左侧列表 `Group by Module`，每行带 `modeling_sam3.py:2377` 这样的源码行号 | 定位问题属于哪一块，如「neck.fpn 集中出错」这类判断 |
| 算子 | 左侧列表的每一行、计算图里的每个方框 | 比对的基本单位：每个算子一个相似度分数 |
| 张量 | 右侧 Inspector 的 Inputs / Outputs，以及 Comparison 表格的 Rows / Columns / Slice | 逐元素看差值，判断是量化误差还是结构错误 |

**关键观察：比对是按算子做的，不是按模块做的。** 模块只是归组。同一个模块里可以同时有绿点和黄点，所以排查时要先看算子，再回到模块看有没有聚集。

---

## 3. 分析逻辑：从参考运行到排好序的误差列表

按截图和页面描述，流程是：

```
① 准备参考   PyTorch 原模型导出逐算子中间值（reference intermediate values）
② 加载       在 Comparison 里选择 A（设备上的 Core AI 模型）和 B（参考）
③ 配对       自动把算子两两配成同步点
④ 打分       对每个同步点算相似度；页面明确说 PSNR，截图里的指标下拉框可切换
⑤ 列表       左侧列表逐个显示算子和分数；截图里列表按 Operation 排序（列头有箭头），Similarity 列未排序
⑥ 定位       选中算子 → 右侧看张量 → 中间看源码行 → 计算图里高亮该节点
```

截图里的具体数字可以用来核对这条链路：左侧列表第一项 `Sdpa 0x1C2D` 为 24.62 dB，可见范围内最低的是 `Concat 0x203D` 的 14.13 dB；中部代码区第 1755 行对应 `query_sine_embed` 那一步，旁边标注 16.03 dB，第 1764 行 `F.pad(rpb_matrix …)` 标 29.43 dB。**同一段代码里两行的分数相差 13.40 dB，说明误差在算子层面是可以分开看的。**

---

## 4. 布局：三栏加中间的代码与计算图

截图里的窗口可以拆成五个区域（以比对视图为例）：

```
┌───────────────┬─────────────────────────────────┬──────────────────┐
│ 模式切换      │ 顶部：计算图（节点图）            │ Inspector        │
│ A │ ⇆ │ B    │   选中的算子在图里高亮             │ 算子说明         │
│               │                                  │ Attributes       │
│ 指标下拉框    ├─────────────────────────────────┤ Inputs / Outputs │
│ PSNR ▾        │ 底部：源码（带行号）              │ 张量预览          │
│               │   每行右侧标该行的 dB 值          │                  │
│ 算子列表      │   面包屑：模块层级                 │                  │
│ 按 Similarity │                                  │                  │
│ 排序          │                                  │                  │
└───────────────┴─────────────────────────────────┴──────────────────┘
```

**比对的张量视图**（截图第二张，比对面板）：

- 三行：A（设备输出）、|A − B|（差值）、B（参考）
- 三种查看方式：Table（数值表）、Image（热力图）、Split（并排）
- 左侧 Summary 给出格式 float32、形状 1×200×512、长度 400 KB
- Slice 控件逐维选择切片范围（如 `2 → 1…200 (Rows)`、`3 → 1…512 (Columns)`），用于在大张量里找一块看

**设计上的几个点：**

1. 左侧列表是**入口**，不是导航。如果按分数排序，列表会直接告诉用户先看哪里；截图里当前是执行顺序，需要用户自己扫。
2. 计算图和源码共用同一个选中状态：选中算子，图里高亮、代码里跳到对应行。
3. Inspector 放在右边，平时收起，选中算子后才需要。
4. 两个视图底部都有 Inputs / Outputs 缩略预览，用户不必切换就能看到数据长什么样。

---

## 5. 用户在什么场景下使用

页面写的功能和截图操作可以推出四个场景（场景 1–3 页面有对应文字，场景 4 是从截图推断）：

| 场景 | 用户做什么 | 依据 |
|---|---|---|
| ① 模型转换或量化之后，结果不对，想知道哪一层开始偏 | 打开比对，按 Similarity 升序看最差的算子，沿计算图往上游找第一个明显下降的点 | 页面：「troubleshoot divergence in models from a reference run」「giving you hints about where the model is introducing more divergence」 |
| ② 看懂一个从 PyTorch 导入的模型结构，并回到源码 | 打开结构视图，按模块浏览，点算子跳到 Python 源码行 | 页面：「supports source mapping for Core AI models imported from PyTorch」 |
| ③ 在连接的设备上跑模型，检查中间输出 | 选择配对设备，specialize 后执行，逐个算子看中间值 | 页面：「Choose a paired device to specialize your model and run it right from Core AI Debugger」 |
| ④ 怀疑某个张量的某一块有问题，要逐元素看 | 进入张量比对，用 Slice 选区域，切 Table / Image / Split | 截图（比对面板）；页面只提到「expand the tensor preview to compare the tensor values side by side」 |

**和 Xcode 调试仪表（debug gauge）的分工：** 页面没有直接写这一点，但从两者的入口看，仪表是运行中出现异常时的入口，Core AI Debugger 是离线深挖的工具。这一判断依据的是 Apple 文档「Monitoring model performance with the debug gauge」里「Open in Core AI Debugger」这一入口，已在 `index.html` 第 03 节记录。

---

## 6. 概念间关系

| 概念对 | 关系 |
|---|---|
| 算子 ↔ 模块 | 多对一。算子是比对的单位，模块只做归组和浏览 |
| 算子 ↔ 同步点 | 一对一（配对成功时）。没配上的算子不会有分数，页面没说这种情况怎么显示 |
| 同步点 ↔ 相似度 | 一对一，但分数依赖当前选的指标。同一对算子，切换 PSNR / MAE 等指标，分数和颜色都会变 |
| 张量 ↔ 算子 | 一对多。每个算子有若干输入、输出张量；比对的是输出 |
| 分数低 ↔ 定位 | 分数低的算子给的是**起点**，不是结论。它不一定是根因，根因常在它的上游 |

**常见误解：**

❌ **错误直觉**：列表第一项就是出错最严重的地方。
✅ **正确用法**：截图里第一项 `Sdpa 0x1C2D` 是 24.62 dB，而可见范围内最低的是 `Concat 0x203D`（14.13 dB）。要找误差，要看分数，不能只看列表顶部。分数低的算子也不一定是根因，要沿着计算图往上游看。

❌ **错误直觉**：相似度分数高就说明模型没问题。
✅ **正确用法**：页面明确说这是「hints」，只能指示哪里偏得更多。逐层比对只说明转换有没有改变输出，任务质量要靠评测集。这个边界页面里没有直接写，是从「hints」一词和 Apple 文档「Validating inference correctness」的表述合并得到的，标为【推断】。

---

## 7. 成本-收益

| 机制 | 代价 | 收益 | 净效果 |
|---|---|---|---|
| 参考运行（导出逐算子中间值） | 需要额外导出 PyTorch 中间值；页面没给出耗时 | 有了逐算子的参考，才能配对和打分 | 没有参考就没有比对，代价必须付 |
| 在真机上 specialize 并执行 | 需要配对设备，且设备需 iOS / macOS 27 或以上 | 中间值来自真实硬件，能抓到设备相关的误差 | 条件值得：只有真机上出的错才需要这一步 |
| 按算子配对并打分 | 页面未给出时间成本 | 把「结果不对」拆成逐算子的数字 | 几乎总是值得，是这个工具的核心 |

---

## 8. 手算示例

用截图第一张核对两组数字：

- 列表第 5 项 `Pad 0x1EEE`：42.70 dB；第 1 项 `Sdpa 0x1C2D`：24.62 dB。截图列表是执行顺序，两者的先后不代表分数高低。
- 中部代码区第 1755 行 16.03 dB，第 1764 行 29.43 dB。两行差 13.40 dB。

这两个数字只能说明分数的读数和代码行的对应关系，不能说明配对是否正确。配对规则页面没有写，这一点留到待深化。

---

## 9. 例外与边界

- **产品还是 beta，并且需要 macOS 27 或以上才能看 Core AI 模型**（页面原文）。
- **配对设备也要 iOS / iPadOS / macOS 27 或以上**才能 specialize 和运行（页面原文）。
- **截图里的颜色阈值未知。** 截图里 22.84 dB 是绿点，16.03 dB 是黄点，但 18.73 dB 也是黄点，颜色并不是单纯按 dB 数字切的。阈值和颜色规则页面没有给出，我们在 demo 里用的「PSNR ≥ 30 dB」是我们自己的门槛，**不是 Apple 的规则**，写材料时不能说成 Apple 的标准。
- **页面没有列出的指标。** 页面只提到 PSNR。Apple 文档里列出了 PSNR、MAE、MSE、Max Abs、Mean Relative 五种（见 `index.html` 第 03 节）。截图的指标下拉框也能证实有多种指标，但这次没有逐一核对。

---

## 待深化

- [ ] 配对规则：算子怎么和 PyTorch 算子配成同步点？配不上的算子怎么显示？
- [ ] 列表排序：Similarity 列能否排序？截图里列表为什么是执行顺序？排序切换在哪里？
- [ ] 颜色阈值：绿 / 黄 / 红按什么规则切换？是否随指标变化？
- [ ] 参考运行的导出命令、文件格式（`.aimodelintermediates`）和导出耗时
- [ ] 逐一核对 Apple 文档里五种指标的定义
- [ ] 截图里的 `Any Device` 与 `Nicole's MacBook Pro (27.0)` 切换的含义（分析设备 vs 执行设备？）
- [ ] 「Specialized」与「Unspecialized」两种状态在结构视图和比对视图里分别影响什么

---

## 参考

- [Core AI Debugger · Apple Developer](https://developer.apple.com/core-ai-debugger/)（产品页，已抓取）
- [Inspecting, debugging, and profiling Core AI models](https://developer.apple.com/documentation/coreai/inspecting-debugging-and-profiling-core-ai-models)（研究阶段读过，本次未重抓）
- [Validating inference correctness against a reference run](https://developer.apple.com/documentation/coreai/validating-inference-correctness-against-a-reference-run)（研究阶段读过，本次未重抓）
- [Monitoring model performance with the debug gauge](https://developer.apple.com/documentation/coreai/monitoring-model-performance-with-the-debug-gauge)（研究阶段读过，本次未重抓）
- 用户截图两张：比对视图（Comparison，PSNR，Similarity 排序）；结构视图（Any Device / Unspecialized，Group by Module）
