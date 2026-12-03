/* =====================================================================
   启动页目录数据 —— 新增 demo / 分析 / 材料，只改这个文件。

   顶层是「分类」（也是左侧导航栏的分组），每个分类下是一组条目（卡片）。
   分类再归进 sections 里的「大类」：创新方向 / 版本 / 分析与研究 / 设计与材料 / 毕方，
   左侧导航按大类分段，点大类标题看它下面的全部分类（#analysis 等旧链接照样能用）。
   创新方向下的分类就是《鸿蒙开发工具 · 创新方向》deck 里的方向，创新点一条一张卡。

   分类 group 字段：
     id / section（所属大类 id）/ title / icon（index.html 里 <symbol id="i-cat-*">）/ note（分类说明）/ items
   新分析报告：竞品对照放「竞品与趋势」，讲开发者 / 生态 / 用户研究放「开发者与生态」，
   单个体验问题的专题研究放「体验专题」；都加在该分类 items 的最前面。

   卡片 item 字段：
     no       创新点编号 "01"–"21"（deck 里的编号，可省略）
     title    标题
     subtitle 英文 / 技术向副标题，可省略
     desc     一两句话说清是什么、能看到什么
     mark     deck 里的标记：投 | 半投 | 补齐 | 搭车 | 顺手做（可省略；只进搜索，卡片上不显示）
     view     'ready' 可体验（有实际界面可点） · 'doc' 文档（读的东西） · 'sketch' 原型（还没做，占位）
     date     最近更新 YYYY-MM-DD，可省略
     href     点卡片打开的相对路径；sketch 没有 href
     links    次要链接 [{label, href}]
     tags     小标签（这里放主要改善的指标）
     note     一行补充（放在卡片底部灰字），例如排期批次
     key      规划重点：写上它承接的是哪一个规划点（字符串）。卡片会打「重点」角标、描边，
              左侧导航多一个「规划重点」筛选；在所属分类里自动排到最前
     thumb    {type:'image', src:'site/thumbs/xxx.jpg'} 真实截图
              {type:'doc', kind:'MD'|'PPTX'|'BUNDLE'|'README'} 文档骨架预览
              {type:'sketch'} 或省略 → 按 view 自动兜底

   新 demo 的约定：放在 demos/<slug>/index.html，复用 demos/_shared/ 的 IDE 骨架；
   `python3 site/tools/thumb.py <slug>` 出缩略图；然后在这里把对应条目的 view 改成 'ready'、补 href 与 thumb。
   ===================================================================== */
window.DEVECO_CATALOG = {
  updated: '2026-11-30',
  title: '鸿蒙开发工具体验',
  lede: '围绕 DevEco Studio / DevEco Code / DevEco CLI 的体验设计：29 条创新点各一个可点的界面稿 demo（其中 9 条是新一轮规划重点），全部按鸿蒙电脑版蓝本与 AI Coding / 多 Agent 场景重做；加上设计系统、分析与汇报材料。全部是本地静态文件，双击即开。',

  /* 一年节奏，来自《创新方向》deck 的落地页。date 用于判断是否已过 */
  milestones: [
    { date: '2026-09-30', label: '9/30 · 发布 7.0' },
    { date: '2026-11-15', label: '11 月 · 创新方案汇报' },
    { date: '2026-12-15', label: '11–12 月 · BP 规划' },
    { date: '2026-12-30', label: '12/30 · 发布 7.1（融合方案随版本上线）' },
    { date: '2027-06-30', label: '2027-06 · 发布 8.0 · HDC 2027' },
  ],

  /* 左侧导航的大类：分类按 section 归进来；点大类标题看这一类下的全部分组 */
  sections: [
    { id: 'directions', title: '创新方向' },
    { id: 'release',    title: '版本' },
    { id: 'analysis',   title: '分析与研究' },
    { id: 'support',    title: '设计与材料' },
    { id: 'bifang',     title: '毕方' },
  ],

  groups: [
    /* ================= 方向一 ================= */
    {
      id: 'basics',
      section: 'directions',
      title: '基础易用性',
      icon: 'i-cat-basics',
      note: '把第一次上手、日常排查、发版前检查这几段路铺平——这一类不靠 AI，靠把界面和流程理顺。4 条。',
      items: [
        {
          no: '01', title: '工具栏自定义：界面跟着任务走', subtitle: 'Task-based Layout Presets', mark: '顺手做',
          desc: '布局跟着 Agent 走：它干活时看 DevEco Code 和本机应用，停下等你切到审阅，上真机验证摆好应用、手机镜像与 Profiler；多个 Agent 只跟最挡路的那件切，MateBook Fold 展开、悬停各记一套。',
          view: 'ready', date: '2026-09-25', href: 'demos/01-layout-presets/index.html',
          tags: ['步数与切换次数'], thumb: { type: 'image', src: 'site/thumbs/01-layout-presets.jpg' },
        },
        {
          no: '02', title: '场景化应用体检', subtitle: 'Scenario App Check', mark: '投',
          desc: '交给 Agent 按上架规则扫全工程、每条出补丁，机械改动默认勾上、文案与隐私用途标「要你看」；接受后在本机窗口回归，和别的 Agent 撞同一行先 rebase 再问。一句话旅程可在本机加碰一碰真机并行跑。',
          view: 'ready', date: '2026-09-25', href: 'demos/02-scene-check/index.html',
          tags: ['步数与切换次数'], note: '第二批：上架问题提前暴露', thumb: { type: 'image', src: 'site/thumbs/02-scene-check.jpg' },
        },
        {
          no: '03', title: '调优：从「症状」进入，AI 修复闭环', subtitle: 'Symptom-first Tuning Loop', mark: '投',
          desc: '说一句哪里卡或碰一下同事手机，Agent 读 trace 定位到 ArkTS 行并出补丁；接受后它独占那台手机用同一手势复测、各跑 5 次判显著，别的 Agent 装包排在后面。',
          view: 'ready', date: '2026-09-25', href: 'demos/03-symptom-tuning/index.html',
          tags: ['步数与切换次数', '审阅与回退'], note: '空位是立论支点，建议实机复现一次再对外讲', thumb: { type: 'image', src: 'site/thumbs/03-symptom-tuning.jpg' },
        },
        {
          no: '04', title: '安卓应用一键转化', subtitle: 'Android → ArkTS Migration', mark: '投',
          desc: '交给 Agent 在同一台鸿蒙电脑上并排回放安卓原版与鸿蒙版，找差异、按原版改并热重载验证；撞上功能 Agent 的改动和没有对应 Kit 的项进统一「在等你」队列由你定。',
          view: 'ready', date: '2026-09-25', href: 'demos/04-android-migration/index.html',
          tags: ['步数与切换次数'], note: '连着产品线一起排', thumb: { type: 'image', src: 'site/thumbs/04-android-migration.jpg' },
        },
      ],
    },

    /* ================= 方向二 ================= */
    {
      id: 'ai',
      section: 'directions',
      title: 'AI 辅助开发',
      icon: 'i-cat-ai',
      note: '这一类竞争最挤。七家都在解「让 AI 干得更多」，没人解「人对这一串过程能不能看清楚、挑着退回去」——十二条里的空位集中在这儿。',
      items: [
        {
          no: '31', title: 'Agent 工作台：AI Coding 下，你真正看的是任务、决定、结果和证据', subtitle: 'Agent Workspace · Tasks, Decisions, Results & Evidence', key: '鸿蒙电脑版默认视图',
          desc: '默认视图不再是文件树 + 编辑器：左边是任务列表（多个 Agent 并行，各有状态），中间是当前任务（可改的计划、收起的步骤、置顶的「在等你」），右边是应用在鸿蒙电脑上原生运行的 sm / md / lg 多形态，Agent 在验哪台哪台上台。改动按风险排、只看需要你看的几处，每行标是哪个 Agent 写的；证据页签放构建、ArkTS 检查、多设备验证和滑动帧率改前改后。多 Agent 共用一个按阻塞排序的「在等你」队列，真机按租约排队、两个 Agent 撞到同一行时先停下问你。点改动行或结果上的元素才「接手」打开编辑器，你改一个值，Agent 接着你的改动继续；随时可切回经典编辑视图，同一个任务。',
          view: 'ready', date: '2026-09-25', href: 'demos/31-agent-workspace/index.html',
          links: [{ label: '设计说明', href: 'analysis/agent-workspace/README.md' }],
          tags: ['多 Agent', '默认视图'], note: '鸿蒙电脑版的默认视图蓝本，待确认后推到其余 demo', thumb: { type: 'image', src: 'site/thumbs/31-agent-workspace.jpg' },
        },
        {
          no: '05', title: '就地对话：从编辑器长进 Build、Debug、HiLog', subtitle: 'Inline AI · Editor / Build / Debug / HiLog', mark: '半投', key: 'AI 和 IDE 的深度融合',
          desc: '构建失败、断点、崩溃栈上就地问，Agent 读现场给补丁并重建复测；改到别的 Agent 正在写的文件先停下问你并进哪边，写进去的行带来源、可退回；测试机碰一碰把截图和 HiLog 变成上下文。',
          view: 'ready', date: '2026-09-25', href: 'demos/05-inline-chat-everywhere/index.html',
          tags: ['步数与切换次数'], note: '补齐，并进日常迭代', thumb: { type: 'image', src: 'site/thumbs/05-inline-chat-everywhere.jpg' },
        },
        {
          no: '06', title: 'Voice coding：语音开发模式', subtitle: 'Voice Coding Loop', mark: '补齐',
          desc: '拿着测试机说一句，Agent 按工程符号识别并读回理解，一句话里的多件事先复述派给哪个 Agent，说「对」才开工；离开工位在手机、手表上接着说，回到电脑对话接回 IDE，提交前再等你一句。',
          view: 'ready', date: '2026-09-25', href: 'demos/06-voice-coding/index.html',
          tags: ['步数与切换次数'], note: '补齐，并进日常迭代', thumb: { type: 'image', src: 'site/thumbs/06-voice-coding.jpg' },
        },
        {
          no: '07', title: 'Agent Team：多 Agent 分工、交接与冲突合并', subtitle: 'Multi-agent Team · Handoff & Merge', mark: '投', key: '多 Agent、Agent team',
          desc: '主 Agent 拆给五个子 Agent 在隔离副本里并行；撞同一文件、要占真机、要你选文案的都进同一个「在等你」队列，按挡路程度排，胶囊和实况窗只推队首；规则闸门自动改写，真机和模拟器走通才合入 main。',
          view: 'ready', date: '2026-09-25', href: 'demos/07-agent-team/index.html',
          tags: ['等待可见'], note: '第一批：成本最低、证据最硬', thumb: { type: 'image', src: 'site/thumbs/07-agent-team.jpg' },
        },
        {
          no: '08', title: 'AI 输出内容压缩：结论先行', subtitle: 'Conclusion-first Replies', mark: '半投',
          desc: '回复先给结论和改动清单，过程折叠；警告与危险操作永不折叠，危险操作只在 IDE 确认；长任务交给另一个 Agent 在后台跑，结论一句话推到电脑和手机的实况窗，多个 Agent 同时等你时只推最挡路的一件，点开直接落到那处。',
          view: 'ready', date: '2026-09-25', href: 'demos/08-answer-compression/index.html',
          tags: ['审阅与回退'], thumb: { type: 'image', src: 'site/thumbs/08-answer-compression.jpg' },
        },
        {
          no: '09', title: '可视化编程：画布与代码并排', subtitle: 'Canvas ⇄ Code', mark: '投',
          desc: '拖一条线交给 Agent：它补 onCode()、防重复提交和断网分支，补的节点与代码行带来源；和 Agent·多语言 撞在同一行时并排两版让你挑，Mate 70 Pro 上验完给结论；M-Pen 连线、Fold 悬停照用。',
          view: 'ready', date: '2026-09-25', href: 'demos/09-visual-programming/index.html',
          tags: ['步数与切换次数'], thumb: { type: 'image', src: 'site/thumbs/09-visual-programming.jpg' },
        },
        {
          no: '10', title: '可视化调优：图上一处异常，直接落到代码行', subtitle: 'Visual Profiling', mark: '半投',
          desc: 'Agent 读完火焰图、内存与并发轨迹，把结论标在图上并落到 ArkTS 行；你点一下它就改并用同一手势复测，真机被 Agent·回归 占着时先让它暂停；泳道标出是谁加的任务，三台同采找只在某台掉帧。',
          view: 'ready', date: '2026-09-25', href: 'demos/10-visual-profiling/index.html',
          tags: ['步数与切换次数'], thumb: { type: 'image', src: 'site/thumbs/10-visual-profiling.jpg' },
        },
        {
          no: '11', title: '互动式意图确认：问你的时候它不停', subtitle: 'Confirm Without Stopping', mark: '补齐',
          desc: '动手前它先摆出理解与可改的计划（模块拓扑、关键流程、验证），等你时照读文件；计划写明会碰哪个 Agent 正在改的文件，执行到那步先等它提交；偏离就地说明，离开工位推到手机确认。',
          view: 'ready', date: '2026-09-25', href: 'demos/11-intent-confirm/index.html',
          tags: ['审阅与回退'], note: '补齐，并进日常迭代；与 07 是同一个题', thumb: { type: 'image', src: 'site/thumbs/11-intent-confirm.jpg' },
        },
        {
          no: '12', title: '自动化 Workflow：不用你想起来要固化', subtitle: 'Proactive Workflow Capture', mark: '半投',
          desc: '它看出你重复就提议存成一句命令；在 IDE、小艺或手机上说一句，它后台跑完整串，发给测试组前停下等你；顶栏胶囊即实况窗，和 Agent·回归 抢 hvigor 时自动排队。',
          view: 'ready', date: '2026-09-25', href: 'demos/12-auto-workflow/index.html',
          tags: ['步数与切换次数'], thumb: { type: 'image', src: 'site/thumbs/12-auto-workflow.jpg' },
        },
        {
          no: '13', title: '设计稿到代码、模拟器上直接改，全部写回源码', subtitle: 'D2C · Live Emulator Edit · Round Trip', mark: '投', key: 'D2C、模拟器直接修改与调试',
          desc: '你在预览上拖一下、圈一块或说一句，Agent 把裸值翻成 token、问改到哪与哪些断点；写回后 sm/md/lg 三档自验，生成中你一动它就停；每处改动记来源可单退，设计稿漂移三选一。',
          view: 'ready', date: '2026-09-25', href: 'demos/13-ui-code-roundtrip/index.html',
          tags: ['步数与切换次数'], thumb: { type: 'image', src: 'site/thumbs/13-ui-code-roundtrip.jpg' },
        },
        {
          no: '14', title: 'AI 协作时间轴：刻度是执行步骤，能挑着退', subtitle: 'Step-level Timeline & Rewind', mark: '补齐',
          desc: 'Agent 每一步就是时间轴上一格，悬停看进度、挑一步只退它；和多语言 Agent 撞在同一行时先问你、按行合并；MateBook Fold 悬停时下屏拖到哪步，上屏回放那步代码。',
          view: 'ready', date: '2026-09-25', href: 'demos/14-ai-timeline/index.html',
          tags: ['审阅与回退'], note: '补齐，并进日常迭代；21 跟着它一起做', thumb: { type: 'image', src: 'site/thumbs/14-ai-timeline.jpg' },
        },
        {
          no: '29', title: '多语言：让 Agent 做本地化', subtitle: 'Agent-driven Localization · Review, Plurals & RTL',
          desc: '说一句加英文和阿拉伯语：Agent 抽硬编码、翻译含复数、对照截图查 RTL 与截断，只把拿不准的留给你；撞上别的 Agent 的改动会给合并版等你定。本机窗口切语言、拖宽度复核。',
          view: 'ready', date: '2026-09-25', href: 'demos/29-agent-localization/index.html',
          tags: ['审阅与回退'], note: '对照友商 2026 年新增的 Agent 本地化能力补齐', thumb: { type: 'image', src: 'site/thumbs/29-agent-localization.jpg' },
        },
      ],
    },

    /* ================= 方向三 ================= */
    {
      id: 'harmony',
      section: 'directions',
      title: '鸿蒙特征 / 首发',
      icon: 'i-cat-harmony',
      note: '没有对标，因为别人没有这个题——多形态、分布式、一次开发多端部署，只有我们手里有。做错了没人提醒，每条都要自己把判断规则定下来。10 条。',
      items: [
        {
          no: '33', title: '端侧模型调试台：以应用能力为对象', subtitle: 'On-device Model Debugger · Capability Trace',
          desc: '对标 Apple Core AI Debugger：调试对象从模型文件换成应用能力。① 能力链路（可下钻算子耗时与 NPU/CPU）② 逐算子比对（同步点、节点图、热力图、源码回溯）③ Agent 原生 CLI/MCP。任意 Agent 可调，DevEco Code 预装即用。',
          view: 'ready', date: '2026-11-30', href: 'demos/33-model-debugger/index.html',
          links: [{label:'研究与设计方向', href:'analysis/core-ai-debugger/index.html'}, {label:'单文件版', href:'demos/33-model-debugger/standalone.html'}],
          tags: ['算子级', '能力追踪', 'Agent 原生', '小艺意图'], note: '规划外新增', key: '端侧模型调试',
          thumb: { type: 'image', src: 'site/thumbs/33-model-debugger.jpg' },
        },
        {
          no: '32', title: 'Device Box：模拟器、真机、远端设备一个窗口', subtitle: 'DevEco Device Box · HarmonyOS 7 visual',
          desc: '参照 Xcode 27 Device Hub 的「侧栏整理 / 画布操控 / 检查器配置」，把 17–20 的模拟器特性收进一个独立窗口，视觉用鸿蒙 7 的沉浸光感与粒子：多台画布与一多检查、鸿蒙特征与手势、场景一键应用到全部、远端借机、五步连接、分布式时间轴；点「特性来源」可看每处出自哪条。',
          view: 'ready', date: '2026-11-03', href: 'demos/32-device-box/index.html',
          links: [{label:'交互专利候选点分析',href:'analysis/device-canvas-interaction/index.html'}],
          tags: ['步数与切换次数', '等待可见'], note: '收拢 17 / 18 / 19 / 20；对标 Xcode 27 Device Hub', thumb: { type: 'image', src: 'site/thumbs/32-device-box.jpg' },
        },
        {
          no: '15', title: '一多联动＋跨端开发：任务状态跟着人走', subtitle: 'Task State Follows You', mark: '投',
          desc: 'Agent 停在第 4 步等你批时离开工位：锁屏即变手机实况窗，在手机上就能批；回来碰一下鸿蒙电脑，真机、断点、HiLog 行和整个在等你队列（含另一个 Agent 借设备的请求）原位接上。',
          view: 'ready', date: '2026-09-25', href: 'demos/15-cross-device-handoff/index.html',
          tags: ['步数与切换次数', '等待可见'], note: '连着产品线一起排', thumb: { type: 'image', src: 'site/thumbs/15-cross-device-handoff.jpg' },
        },
        {
          no: '16', title: '真机多设备：差异并排，替你圈出来', subtitle: 'Multi-device Diff Verdict', mark: '投',
          desc: '说一句，Agent 在桌上几台真机并行跑这次改动，逐处预判适配还是缺陷并给补丁，判到哪台哪台上台；你只确认缺陷。真机被别的 Agent 占用时先用本机窗口验，空了再真机复核。',
          view: 'ready', date: '2026-09-25', href: 'demos/16-multi-device-verify/index.html',
          tags: ['步数与切换次数', '审阅与回退'], note: '第二批：差异化最高', thumb: { type: 'image', src: 'site/thumbs/16-multi-device-verify.jpg' },
        },
        {
          no: '17', title: '模拟器多端：鸿蒙特征 · 跨屏 · 手势', subtitle: 'Multi-device Canvas · HarmonyOS Traits', mark: '投', key: '模拟器多端：鸿蒙特征、跨屏、手势',
          desc: '说一句「弱网下全形态过一遍」，Agent 在画布 7 台上跑场景与一多检查，验哪台哪台上台、名称签写明每台归谁；补丁备好等你接受，全部热重载复验。真机被别的 Agent 占用就改用本机窗口代验；手动工具仍在。',
          view: 'ready', date: '2026-09-25', href: 'demos/17-multi-device-canvas/index.html',
          tags: ['步数与切换次数'], note: '第二批', thumb: { type: 'image', src: 'site/thumbs/17-multi-device-canvas.jpg' },
        },
        {
          no: '18', title: '模拟器 · 分布式调试', subtitle: 'Distributed Debug Timeline', mark: '投',
          desc: '说一句「流转到手表没接上」，Agent 在两端装包、抓 HiLog、对齐时钟复现，结论先行指出断在交接第 2 步并给补丁，你拍板后两端复测；别的 Agent 要装包到这两台先问你。',
          view: 'ready', date: '2026-09-25', href: 'demos/18-distributed-debug/index.html',
          tags: ['步数与切换次数', '审阅与回退'], note: '对齐两端时钟有技术前提，需与调试服务侧确认', thumb: { type: 'image', src: 'site/thumbs/18-distributed-debug.jpg' },
        },
        {
          no: '19', title: '模拟器 · 远端调试', subtitle: 'Remote Device into Canvas', mark: '搭车',
          desc: '说一句要验哪些形态，Agent 按形态借远端真机、装包、跑复现脚本，带坏的设备上台标红并给修复，你拍板后 5 台复验、租约到期自动归还；机位被别的 Agent 占着时问你等不等。',
          view: 'ready', date: '2026-09-25', href: 'demos/19-remote-device/index.html',
          tags: ['步数与切换次数'], note: '跟着 17 一起做；对我们是追平不是首发', thumb: { type: 'image', src: 'site/thumbs/19-remote-device.jpg' },
        },
        {
          no: '20', title: '模拟器 · 连接状态体验创新', subtitle: 'Connection as Five Visible Steps', mark: '投',
          desc: '连接卡住点一下交给 Agent：它诊断卡在五步里的哪一步，能修的自己修；要重启 hdc 会打断别的 Agent 时，先列出受影响的会话再问你等不等。碰一碰、手动排查保留为次路径。',
          view: 'ready', date: '2026-09-25', href: 'demos/20-connect-status/index.html',
          tags: ['等待可见'], note: '第一批：成本最低，新人第一印象在这里定', thumb: { type: 'image', src: 'site/thumbs/20-connect-status.jpg' },
        },
        {
          no: '21', title: '智慧胶囊：状态栏上常驻的一小块', subtitle: 'Status-bar Capsule', mark: '搭车',
          desc: '多个 Agent 同时在跑时，顶栏胶囊只推最挡路的一件并写「还有 N 件」，点开是统一的在等你队列；升到实况窗后电脑、Mate 70 Pro 锁屏、WATCH 5 同步，锁屏直接批准，装机后本机验证。',
          view: 'ready', date: '2026-09-25', href: 'demos/21-capsule/index.html',
          tags: ['等待可见'], note: '第一批；跟着 14 AI 协作时间轴一起做', thumb: { type: 'image', src: 'site/thumbs/21-capsule.jpg' },
        },
        {
          no: '30', title: '折叠屏鸿蒙电脑上开发：上屏写码，下屏运行与调试', subtitle: 'Develop on MateBook Fold · Code Up, Run & Debug Down',
          desc: 'MateBook Fold 折到悬停：上屏写码，下屏摆好 sm / lg 本机窗口和调试台；M-Pen 圈一处，Agent 读圈选和截图给改法，你接受后热重载比对，进度就在下屏，只列与当前文件相关的 Agent。',
          view: 'ready', date: '2026-09-25', href: 'demos/30-fold-dev/index.html',
          tags: ['鸿蒙电脑', '折叠屏'], note: '鸿蒙电脑版首发：本机就是真机，免连线免模拟器', thumb: { type: 'image', src: 'site/thumbs/30-fold-dev.jpg' },
        },
      ],
    },

    /* ================= 规划重点 · 新方向 ================= */
    {
      id: 'open',
      section: 'directions',
      title: '开放生态',
      icon: 'i-cat-open',
      note: '规划重点里新增的一类。38+ 家头部公司有自己的 IDE 和 Agent，不会换工具——那就把门开出去：编译、签名、真机、上架这段通用 Agent 做不到的能力，做成 MCP、Skill 与插件，用在别人的工具里。2 条。',
      items: [
        {
          no: '23', title: '开放 MCP 与 Skill：把真机这段开给外部 Agent', subtitle: 'DevEco MCP Server & Skills', key: 'DevEco Code / Studio 开放 MCP、Skill',
          desc: '外部 Agent 按任务调构建、签名、装机、HiLog 工具，敏感步骤在调用流里就地等你授权；授权按 Agent 分开记，可只撤一个；两个 Agent 抢同一台真机时排队、不打断。',
          view: 'ready', date: '2026-09-25', href: 'demos/23-mcp-skill-open/index.html',
          tags: ['步数与切换次数'], note: '对标 Xcode 27 mcpbridge；DevEco CLI 已有 serve mcp', thumb: { type: 'image', src: 'site/thumbs/23-mcp-skill-open.jpg' },
        },
        {
          no: '24', title: '插件化开放：模拟器、调测、调优拆成插件', subtitle: 'Pluggable Tools & Implicit Extension Points', key: '插件 + 第三方工具（隐性开放）',
          desc: '插件装上即是 Agent 的工具：说一句「查掉帧」，Agent 调 Profiler、HiLog 和三方抓包，结果落回原生页签并标来源；三方插件第一次被调时等你批；两个 Agent 抢同一采集会话时排队。',
          view: 'ready', date: '2026-09-25', href: 'demos/24-plugin-open/index.html',
          tags: ['步数与切换次数'], thumb: { type: 'image', src: 'site/thumbs/24-plugin-open.jpg' },
        },
      ],
    },
    {
      id: 'lite',
      section: 'directions',
      title: '轻量与云端',
      icon: 'i-cat-cloud',
      note: '规划重点里新增的一类。IDE 大、不够轻量，模拟器吃内存——把「想验证一下」的门槛降下来：手机上说一句就调、浏览器里打开就跑、模拟器放到云端多开。3 条。',
      items: [
        {
          no: '25', title: '手机客户端：对话直接真机调试', subtitle: 'Debug on the Phone in Your Hand', key: '手机客户端：对话直接真机调试',
          desc: '手机上说一句，Agent 在这台手机上装包、复现、抓 HiLog、定位到行、出补丁，停下等你批；多个 Agent 在等你时只推最挡路的一件；碰一下电脑接着审，保存即在手机上复测。',
          view: 'ready', date: '2026-09-25', href: 'demos/25-phone-client-debug/index.html',
          tags: ['步数与切换次数', '等待可见'], thumb: { type: 'image', src: 'site/thumbs/25-phone-client-debug.jpg' },
        },
        {
          no: '26', title: 'IDE Web：打开链接就能写、就能跑', subtitle: 'IDE Lite / Web · Quick Validation', key: 'IDE Lite / IDE Web',
          desc: '在浏览器里说一句就建鸿蒙工程：Agent 出方案停下等你改，确认后写码、云端构建、在手机和平板上拉起；桌面端其他 Agent 的待决也排进同一个胶囊，网页里就能批。碰一碰到鸿蒙电脑接着做。',
          view: 'ready', date: '2026-09-25', href: 'demos/26-ide-web-lite/index.html',
          tags: ['步数与切换次数', '等待可见'], thumb: { type: 'image', src: 'site/thumbs/26-ide-web-lite.jpg' },
        },
        {
          no: '27', title: '云端模拟器：本机不跑，云端多开', subtitle: 'Cloud Emulator · Multi-instance', key: '云端模拟器',
          desc: '说一句「全形态过一遍」，Agent 按 deviceTypes 挑形态、云端并行跑旅程，自己修失败格、只重跑那台，看到被带坏的红点会细化，提交前等你批。每个 Agent 各占一套云端实例互不抢。',
          view: 'ready', date: '2026-09-25', href: 'demos/27-cloud-emulator/index.html',
          tags: ['等待可见'], note: '17 多设备画布、19 远端设备的底座', thumb: { type: 'image', src: 'site/thumbs/27-cloud-emulator.jpg' },
        },
      ],
    },

    /* ================= 版本需求 ================= */
    {
      id: 'requirements',
      section: 'release',
      title: '版本需求',
      icon: 'i-cat-version',
      note: '不是创新方向 deck 里的假设点，是对着已有真机报告 / 已知问题提出的具体版本需求，直接对应一次迭代能排的活。',
      items: [
        {
          title: '子 Agent 并行协作与 AI 结构化输出', subtitle: 'Subagent Orchestration & Structured AI Output · DevEco Code',
          desc: '基于 DevEco 设计系统（#agent-orchestration）与 Codex / Claude 简洁中性范式，按 L1 计数入口 / L2 对话流行 / L3 侧面板三层重构子 Agent 展示，覆盖 5 场景 × 6 状态与停止边界，并将 AI 正文优化为无卡片轻量化结构排版，附区域标注与交互说明。',
          view: 'ready', date: '2026-11-30', href: 'demos/34-subagent-chat/standalone-new.html',
          links: [
            { label: '源文件', href: 'demos/34-subagent-chat/index.html' },
            { label: '竞品调研依据', href: 'analysis/multi-agent-lifecycle/index.html' },
          ],
          tags: ['子 Agent', '结构化输出', 'DevEco Code'], note: '对照现有子 Agent 对话界面优化，附完整交互说明', thumb: { type: 'image', src: 'site/thumbs/34-subagent-chat.jpg' },
        },
        {
          title: '冷启动分析报告：总览下钻，打分 + 时延瀑布 + 根因', subtitle: 'Cold Start Report · Overview to Root Cause',
          desc: '报告由 Agent 生成，结论先行，每条根因标证据或推断；点「让 Agent 修」出补丁，停下等你确认装机，在 Mate 70 Pro 上冷启动 5 次复测，分数和瀑布回填；别的 Agent 在修的项只读。',
          view: 'ready', date: '2026-09-18', href: 'demos/22-coldstart-report/index.html',
          links: [{ label: '单文件版', href: 'deveco-intui-kit/dist/coldstart-report.html' }],
          tags: ['步数与切换次数'], note: '对照真机体检报告提出的具体需求', thumb: { type: 'image', src: 'site/thumbs/22-coldstart-report.jpg' },
        },
        {
          title: '冻屏分析报告 V2：原文不动，只改呈现', subtitle: 'AppFreeze Report · Same Content, New Layout',
          desc: '内容、章节顺序、用词都跟原报告一致；证据折叠成清单，根本原因配主线程时间线。',
          view: 'ready', date: '2026-10-08', href: 'demos/28-appfreeze-report/v2.html',
          links: [
            { label: '源码不可达版', href: 'demos/28-appfreeze-report/v2.html#v1' },
            { label: 'V1 · Agent 版', href: 'demos/28-appfreeze-report/index.html' },
            { label: '原始 · 源码不可达', href: 'analysis/appfreeze-report/input/v1-源码不可达-210435.html' },
            { label: '原始 · 源码可达', href: 'analysis/appfreeze-report/input/v2-源码可达-220705.html' },
            { label: '分析报告', href: 'analysis/appfreeze-report/REPORT-分析报告.html' },
          ],
          tags: ['步数与切换次数'], thumb: { type: 'image', src: 'site/thumbs/28-appfreeze-report-v2.jpg' },
        },
      ],
    },

    /* ================= 版本走查 ================= */
    {
      id: 'walkthrough',
      section: 'release',
      title: '版本走查',
      icon: 'i-cat-check',
      note: '按版本对已上线 / 待发布的界面做体验走查：先按用户任务流把页面串起来，再逐页、逐步记问题，给出严重度与改法。',
      items: [
        {
          title: 'DevEco Code 26.0 融合版本 · 上线走查', subtitle: 'v26.0 Walkthrough · Install to First Use',
          desc: '从安装到使用：设置里从磁盘装插件 → 首次进入 → 一句话建工程写 PRD → 打开新建的工程。18 步、73 个问题，左图右文，问题直接框在截图上，悬停联动；附问题总表与待补页面。',
          view: 'doc', date: '2026-09-24', href: 'analysis/walkthrough-26.0/REPORT-走查报告.html',
          links: [{ label: '流程清单', href: 'analysis/walkthrough-26.0/flows.md' }, { label: '走查说明', href: 'analysis/walkthrough-26.0/README.md' }],
          tags: ['26.0', '走查', '从安装到使用', 'DevEco Code'], thumb: { type: 'image', src: 'site/thumbs/walkthrough-26.jpg' },
        },
      ],
    },

    /* ================= 分析与研究：按主题分三组 ================= */
    {
      id: 'competitors',
      section: 'analysis',
      title: '竞品与趋势',
      icon: 'i-cat-chart',
      note: '同类产品怎么做、行业往哪走：对照 Claude Code、Codex、Cursor、Xcode 等，落到 DevEco 的建议。',
      items: [
        {
          title: '端侧模型调试：对标 Apple Core AI Debugger', subtitle: 'On-device Model Debugging · Core AI Debugger',
          desc: '闫浩 11-25 布置：参考 Core AI Debugger，面向鸿蒙 IDE 做新特性，考虑屏蔽底座、面向 Agent。比对按算子做；调试对象换成应用能力（三层：模型比对 / 能力追踪 / Agent 原生）。并入 11-30 关于 DevEco Code 分工与小艺底层模型的 findings。',
          view: 'doc', date: '2026-11-30', href: 'analysis/core-ai-debugger/index.html',
          links: [
            { label: '结论', href: 'analysis/core-ai-debugger/index.html#tldr' },
            { label: 'Apple', href: 'analysis/core-ai-debugger/index.html#apple' },
            { label: '三层方向', href: 'analysis/core-ai-debugger/index.html#design' },
            { label: '与 DevEco Code', href: 'analysis/core-ai-debugger/index.html#relation' },
            { label: 'Demo', href: 'demos/33-model-debugger/index.html' },
          ],
          tags: ['竞品分析', 'Core AI Debugger', '算子', '端侧模型', '小艺', 'DevEco Code', 'Agent'],
          thumb: { type: 'doc', kind: 'MD' },
        },
        {
          title: '消息锚点导航（对话「钢琴键」）：六家做法对照', subtitle: 'Message Anchor Navigation · Codex / OpenBitfun / Antigravity / WorkBuddy / CodeBuddy / Claude Code',
          desc: '对话左侧那排「钢琴键」的专业名称是消息锚点导航：每根刻度锚定一条用户提问，当前位置加长加深、滚动联动，悬停预览，点击跳转。Antigravity 官方 2.28.1 上线 conversation navigator，长对话按日期分章节、2.29.0 起章节有 AI 短标题；WorkBuddy 官方文档写明对话右侧刻度导航，悬停展开成提问列表，附两张官方截图；Codex 截图有刻度 + 书签，但各端不一致、GitHub 上用户一直在要；Claude Code /rewind 是回退不是浏览。拆出六个设计决策，更正上一版误读；评估 DevEco Code「刻度 + 三段卡片」方案（五个理由逐条核对），给出热区（整列 32px + 8px 桥接、纵向无缝、±3px 滞后、长对话参照 Codex 窗口跟随：间距固定 18px 不压缩，上下端淡出、轨道占满对话区高度，不做 token 度量）与悬停时间（首次 300ms、打开后 0ms 切换、离开 300ms、800ms 热态），附可交互 demo 与十条验收条件。',
          view: 'doc', date: '2026-11-18', href: 'analysis/conversation-piano-keys/index.html',
          links: [
            { label: '结论', href: 'analysis/conversation-piano-keys/index.html#keys' },
            { label: '总表', href: 'analysis/conversation-piano-keys/index.html#matrix' },
            { label: '各产品', href: 'analysis/conversation-piano-keys/index.html#products' },
            { label: '六个设计决策', href: 'analysis/conversation-piano-keys/index.html#decisions' },
            { label: '方案评估', href: 'analysis/conversation-piano-keys/index.html#plan' },
            { label: '热区与悬停时间', href: 'analysis/conversation-piano-keys/index.html#hotzone' },
          ],
          tags: ['竞品分析', '消息锚点导航', '钢琴键', '对话时间线', '消息定位器', '对话历史', '跳转', '预览', '书签', '一手截图', 'Codex', 'OpenBitfun', 'Antigravity', 'WorkBuddy', 'CodeBuddy', 'Claude Code', 'DevEco Code'],
          thumb: { type: 'image', src: 'site/thumbs/conversation-piano-keys.jpg' },
        },
        {
          title: '触屏与触控笔：Agent / IDE 的输入变化', subtitle: 'Touch & Pen × Agents / IDEs · Keyboard / Mouse Baseline',
          desc: '以键鼠为对照，区分手指命中、多触点、主动笔笔迹与手掌取消、悬停与笔键的实际变化；点选委派、审阅和设备接管归回通用基线。对照 Codex、Claude Code、Cursor、Android Studio、Xcode 与 DevEco Studio，含 27 项来源、12 幅界面图、6 张示意，收敛为鸿蒙版 DevEco Studio 设计机会与验证方案；Fold 单列为形态因素。',
          view: 'doc', date: '2026-11-03', href: 'analysis/touch-agent-ide/index.html',
          links: [{ label: '手指 / 笔与键鼠对照', href: 'analysis/touch-agent-ide/index.html#platform' }, { label: '六款工具', href: 'analysis/touch-agent-ide/index.html#matrix' }, { label: '鸿蒙版设计机会', href: 'analysis/touch-agent-ide/index.html#deveco' }, { label: '截图与示意图', href: 'analysis/touch-agent-ide/materials/evidence.html' }],
          tags: ['竞品分析', '触屏', '触控笔', '主动笔', 'M-Pen 3', 'MacBook', '鸿蒙电脑', 'MateBook Fold', 'Agent', 'Codex', 'Claude Code', 'Cursor', 'Android Studio', 'Xcode', 'DevEco Studio', '设计机会'],
          thumb: { type: 'image', src: 'site/thumbs/touch-agent-ide.jpg' },
        },
        {
          title: 'AI 成果验收与验证竞品分析：准出标准、无人值守时段的成果、看不见的结果', subtitle: 'Acceptance & Verification of AI Work · Claude Code, Codex, Cursor, Devin, Copilot, Jules, Kiro, Xcode 27',
          desc: '回应 10-29 汇报后领导的三个问题：用户在 AI 协作中如何形成准出标准、减少检查成本；非工作时段 AI 产出的成果如何检验；后端逻辑、脚本、配置等不可视结果如何管控、理解和验证；以及评审追问的 AI 代码冗余、规则检查与二次编辑，只看应用结果够不够。对照九款产品，归出「先写标准 / 沉淀进仓库 / 自动关卡 / 只看证据和例外」「隔离 / 护栏 / 证据包 / 可回看」「跑出证据 / 变成可观察 / 讲给人听 / 管住边界」三组做法，指出设备与平台这一段的空位，落到 27X 的验收卡、带设备的证据、夜间云端多设备与按鸿蒙业务含义分级。',
          view: 'doc', date: '2026-10-29', href: 'analysis/ai-acceptance-verification/REPORT-AI成果验收与验证竞品分析.html',
          links: [{ label: '总表', href: 'analysis/ai-acceptance-verification/REPORT-AI成果验收与验证竞品分析.html#matrix' }, { label: '准出标准', href: 'analysis/ai-acceptance-verification/REPORT-AI成果验收与验证竞品分析.html#q1' }, { label: '无人值守', href: 'analysis/ai-acceptance-verification/REPORT-AI成果验收与验证竞品分析.html#q2' }, { label: '不可视结果', href: 'analysis/ai-acceptance-verification/REPORT-AI成果验收与验证竞品分析.html#q3' }, { label: '代码质量追问', href: 'analysis/ai-acceptance-verification/REPORT-AI成果验收与验证竞品分析.html#q4' }, { label: '27X 启示', href: 'analysis/ai-acceptance-verification/REPORT-AI成果验收与验证竞品分析.html#deveco' }],
          tags: ['竞品分析', '验收', '准出标准', '验证', '后台任务', '证据', '代码质量', '冗余', 'Claude Code', 'Codex', 'Cursor', 'Devin', 'Copilot', 'Jules', 'Kiro', 'Xcode'],
          thumb: { type: 'image', src: 'site/thumbs/ai-acceptance-verification.jpg' },
        },
        {
          title: 'AI 开发工具趋势分析', subtitle: 'AI Development Tools · Trends & Evidence',
          desc: '从会话脱离窗口、能力开放、信任与审阅回退等六个趋势，串起八家头部产品和新兴工具案例；包含 DevEco 机会、四项体验指标、五条基准任务及术语说明。依据 1025 材料 P115–167 整理，逐页原文、原图及待核实项完整保留。',
          view: 'doc', date: '2026-10-24', href: 'analysis/ai-ide-landscape/index.html',
          links: [{ label: '六个趋势', href: 'analysis/ai-ide-landscape/index.html#trends' }, { label: '八家对照', href: 'analysis/ai-ide-landscape/index.html#matrix' }, { label: 'DevEco 机会', href: 'analysis/ai-ide-landscape/index.html#deveco' }, { label: '逐页材料', href: 'analysis/ai-ide-landscape/index.html#archive' }],
          tags: ['趋势分析', '竞品分析', 'AI IDE', 'Agent', '会话', '审阅', '回退', 'MCP', '体验评估'],
          thumb: { type: 'image', src: 'site/thumbs/ai-ide-landscape.jpg' },
        },
        {
          title: '主子 Agent：展示、默认折叠与停止逻辑', subtitle: 'Multi-agent Display & Lifecycle',
          desc: '六产品对照：Claude Code、Codex、Cursor、VS Code Copilot、Gemini CLI、DeepSeek Harness。分析主子 Agent 显示、子任务内容、默认折叠、停止逻辑与对话状态；包含源码与文档证据、用户反馈和 DevEco 建议。',
          view: 'doc', date: '2026-10-22', href: 'analysis/multi-agent-lifecycle/index.html',
          links: [{ label: '六产品对照', href: 'analysis/multi-agent-lifecycle/index.html#matrix' }, { label: '前台与后台', href: 'analysis/multi-agent-lifecycle/index.html#model' }, { label: '会话列表状态', href: 'analysis/multi-agent-lifecycle/index.html#sessions' }, { label: '子 Agent 管理', href: 'analysis/multi-agent-lifecycle/index.html#manage' }, { label: 'DevEco 建议', href: 'analysis/multi-agent-lifecycle/index.html#deveco' }],
          tags: ['竞品分析', '主agent', '子agent', '停止', '默认折叠', '对话状态'], thumb: { type: 'doc', kind: 'MD' },
        },
        {
          title: '输入框场景提示竞品分析：豆包、WorkBuddy 有，编码工具为什么没有',
          subtitle: 'Scene Prompts Above the Composer · Doubao, WorkBuddy, Codex, Claude Code, IDE Assistants',
          desc: '豆包、WorkBuddy 在输入框上方放场景按钮，Codex、Claude Code 没有。把场景提示拆成固定场景入口、情境建议、用户沉淀的快捷方式三种形态，九款产品按网页、桌面、手机、IDE 插件、终端逐端对照；从体验角度给出编码工具不放按钮的六个原因；再看 DevEco 的直接竞品 Android Studio、Xcode 在新建工程、构建失败、崩溃分析、依赖升级、上架预检、大屏适配上怎么放入口，落到 DevEco：空态场景卡按工程状态生成、问题发生处放入口、场景沉淀为可共享的 / 命令。官方、社区、推断、待确认分开标注。',
          view: 'doc', date: '2026-10-20', href: 'analysis/input-scene-prompts/REPORT-输入框场景提示竞品分析.html',
          links: [
            { label: '按客户端总表', href: 'analysis/input-scene-prompts/REPORT-输入框场景提示竞品分析.html#matrix' },
            { label: '为什么不放', href: 'analysis/input-scene-prompts/REPORT-输入框场景提示竞品分析.html#why' },
            { label: 'DevEco 竞品', href: 'analysis/input-scene-prompts/REPORT-输入框场景提示竞品分析.html#peers' },
            { label: '对 DevEco 的建议', href: 'analysis/input-scene-prompts/REPORT-输入框场景提示竞品分析.html#deveco' },
          ],
          tags: ['竞品分析', '输入框', '场景提示', '提示词', '空态', '多端', '豆包', 'WorkBuddy', 'Codex', 'Claude Code', 'Copilot', 'Android Studio', 'Xcode'], thumb: { type: 'image', src: 'site/thumbs/input-scene-prompts.jpg' },
        },
        {
          title: '会话单元呈现竞品分析：思考与工具调用的可见性和折叠策略',
          subtitle: 'Agent Conversation Units · Codex, Claude, DeepSeek, WorkBuddy, Cursor',
          desc: '先讲折叠发生在单元 / 步骤组 / 整轮三层与折叠时机；再把一轮 Agent 回复拆成思考、读与搜、执行命令、改文件、子 Agent、计划、产物、状态计时八类单元，逐个看 Codex（CLI / App）、Claude（Claude.ai / Claude Code）、DeepSeek（网页 / Harness）、WorkBuddy、Cursor 在生成中和生成后长什么样、默认是否折叠；附各家生成中 / 生成后示意、用户反弹、DevEco 对话流默认策略与消融记录。官方、社区、推断分开标注；DeepSeek Harness、Codex 按源码复核。',
          view: 'doc', date: '2026-10-19', href: 'analysis/agent-conversation-units/REPORT-会话单元显示竞品分析.html',
          links: [
            { label: '三层折叠', href: 'analysis/agent-conversation-units/REPORT-会话单元显示竞品分析.html#layers' },
            { label: '总表', href: 'analysis/agent-conversation-units/REPORT-会话单元显示竞品分析.html#matrix' },
            { label: '对 DevEco 的建议', href: 'analysis/agent-conversation-units/REPORT-会话单元显示竞品分析.html#deveco' },
            { label: '消融记录', href: 'analysis/agent-conversation-units/REPORT-会话单元显示竞品分析.html#ablation' },
          ],
          tags: ['竞品分析', '对话流', '思考', '工具调用', '默认折叠', '生成态', 'Codex', 'Claude Code', 'DeepSeek Harness', 'WorkBuddy', 'Cursor'], thumb: { type: 'image', src: 'site/thumbs/agent-conversation-units.jpg' },
        },
        {
          title: '会话基本单元怎么显示：思考与工具调用，默认折到哪一层', subtitle: 'Agent Session Units · Thinking, Tool Calls, Collapse',
          desc: 'Codex、Claude Code、DeepSeek Harness、WorkBuddy 四家把一次会话切成哪些块：思考、工具调用、工具结果、计划、收尾。逐家给「生成中 / 生成后」两帧结构示意，回答是否默认折叠、折在单元 / 步骤组 / 整轮哪一层、什么时候折、展开入口有几个。四家都不默认展开过程，但思考的处理分成三种：完成后不显示（Codex）、关在 transcript 里（Claude）、只给首行（DeepSeek）；WorkBuddy 的对话里没有独立思考单元，用计划卡承担过程。末尾是六条可抄与两条别抄，以及可点的「同一段过程三种密度」对照。',
          view: 'doc', date: '2026-10-19', href: 'analysis/agent-session-units/index.html',
          links: [
            { label: '四家总表', href: 'analysis/agent-session-units/index.html#matrix' },
            { label: '折叠发生在三层', href: 'analysis/agent-session-units/index.html#layers' },
            { label: '落到 DevEco', href: 'analysis/agent-session-units/index.html#ours' },
            { label: '来源与局限', href: 'analysis/agent-session-units/index.html#src' },
          ],
          tags: ['竞品分析', '思考', '工具调用', '默认折叠', '生成态', 'Agent', 'Codex', 'Claude Code', 'DeepSeek Harness', 'WorkBuddy'],
          thumb: { type: 'image', src: 'site/thumbs/agent-session-units.jpg' },
        },
        {
          title: '生成中状态的位置：那一行不该跟着内容跳', subtitle: 'Status Anchor · Layout Stability While Streaming',
          desc: 'DevEco Code 生成内容时，下面那行「进行中」随内容上下跳。四种成因、四个同类产品（Codex CLI / Claude Code / Gemini CLI / Cline）的一手做法、五条改法与推荐组合，以及六条可勾的验收条件。页面内自带一块实时测量的对照：两种放法跑同一段内容，算出的位移是 114px 与 0px。',
          view: 'doc', date: '2026-10-16', href: 'analysis/status-anchor/index.html',
          links: [
            { label: '为什么会跳', href: 'analysis/status-anchor/index.html#m' },
            { label: '别的产品怎么做', href: 'analysis/status-anchor/index.html#peer' },
            { label: '落到 DevEco Code', href: 'analysis/status-anchor/index.html#plan' },
            { label: '验收条件', href: 'analysis/status-anchor/index.html#ac' },
          ],
          tags: ['生成态', '布局稳定', 'CLS', '滚动锚定', '状态机', 'DevEco Code'],
          thumb: { type: 'image', src: 'site/thumbs/status-anchor.jpg' },
        },
        {
          title: 'Xcode 27 新特性研究：Device Hub 与另外七项更新', subtitle: 'Xcode 27 · Device Hub, Agents, Workspace, Localization, Instruments…',
          desc: '一个页签一个特性：Device Hub 最详细，另有编码 Agent、工作区与主题、新建项目与原型、本地化、Organizer、Instruments、Xcode Cloud。每页同一结构、分点短句、从交互与体验看：理念、为什么现在做（场景 / 技术 / 平台 / 竞争）、Apple 演示的场景、交互 → 给谁 → 解决什么、Apple 文档截图、体验评价、鸿蒙电脑版可参照。来源是 WWDC26 逐字稿、release notes 与官方文档，第三方与推断另标。',
          view: 'doc', date: '2026-10-08', href: 'analysis/xcode27/REPORT-Xcode27新特性研究.html',
          links: [{ label: 'Device Hub', href: 'analysis/xcode27/REPORT-Xcode27新特性研究.html#device-hub' }, { label: '编码 Agent', href: 'analysis/xcode27/REPORT-Xcode27新特性研究.html#agents' }],
          tags: ['Xcode 27', 'Device Hub', '友商研究', '鸿蒙电脑版', '截图'], thumb: { type: 'image', src: 'site/thumbs/xcode27.jpg?v=20261008h' },
        },
      ],
    },
    {
      id: 'developers',
      section: 'analysis',
      title: '开发者与生态',
      icon: 'i-cat-people',
      note: '鸿蒙开发者是谁、要什么：用户研究、AI 开发准备、生态位与舆情、三端差异。',
      items: [
        {
          title: '鸿蒙开发者用户旅程图（总）', subtitle: 'HarmonyOS Developer Journey Map · Two Batches · 19 Interviews',
          desc: '合并两批访谈 19 位受访者（第一批 6 月 J01–J13，第二批 11–12 月 I01–I06，含首位鸿蒙 PC 版与内置 DevEco Code 深度样本 I06 汪洋）的总用户旅程：8 大阶段、32 小阶段，按 6 类角色分泳道，544 条证据，标出批次和低价值样本；含角色画像、情绪曲线、鸿蒙差异与机会点、证据覆盖，可只看某一批。',
          view: 'doc', date: '2026-12-03', href: 'analysis/user-research-2026/journey-map.html',
          links: [
            { label: '用户分析与原声汇总', href: 'analysis/user-research-2026/user-analysis.html' },
          ],
          tags: ['用户旅程', '用户研究', '角色画像', '两批访谈', 'J01–J13', 'I01–I06', '机会点'],
          thumb: { type: 'doc', kind: 'HTML' },
        },
        {
          title: '鸿蒙开发者访谈：用户分析与原声汇总（两批 19 位）', subtitle: 'User Interview Analysis & Transcripts · Batch 1 (J01–J13) + Batch 2 (I01–I06)',
          desc: '两批访谈的综合分析：跨两批核心发现（含首位鸿蒙 PC 版 + 内置 Code 深度样本 I06 汪洋）、8 阶段瓶颈、合并后的 P0–P2 产品机会与 30 项待办；第一批 13 位按阶段整理做法、卡点和原话，第二批 6 位含单用户分析与完整原声。支持全文检索。',
          view: 'doc', date: '2026-12-03', href: 'analysis/user-research-2026/user-analysis.html',
          links: [
            { label: '总用户旅程图', href: 'analysis/user-research-2026/journey-map.html' },
          ],
          tags: ['用户分析', '访谈纪要', '访谈原声', 'I01 施景翊', 'I05 王起旭', 'I02 鱼非', 'I06 汪洋', 'I04 桂党楼', 'I03 尧志波', '全文检索'],
          thumb: { type: 'doc', kind: 'HTML' },
        },
        {
          title: 'AI 软件开发人机交互：意图对齐、信任交付与系统交互（总体学习笔记）', subtitle: 'Research Notes · Verification, Attention & Trust · Intent Alignment',
          desc: '分两部分：先单独记录 2026-11-19 课题会上的说法（开发者角色、Agent 形态、三个研究缺口、多设备与个人应用、计划）；再是衍生的学习笔记，包括三个瓶颈（验证效率、注意力、信任）、意图表达（五个字段，含可交互演示）、外部研究核实、与会议观点的对照、成本收益和待深化。衍生部分标五档证据，更正了会上「中途介入 62% 被关闭」一条的转述。',
          view: 'doc', date: '2026-11-23', href: 'analysis/ai-hci-research/index.html',
          links: [
            { label: '会议记录', href: 'analysis/ai-hci-research/index.html#pc' },
            { label: '三个瓶颈', href: 'analysis/ai-hci-research/index.html#pa' },
            { label: '意图表达', href: 'analysis/ai-hci-research/index.html#pb' },
            { label: '外部研究核实', href: 'analysis/ai-hci-research/index.html#pd' },
            { label: '待深化', href: 'analysis/ai-hci-research/index.html#todo' },
          ],
          tags: ['学习笔记', '意图对齐', '信任校准', '注意力', '验证', '主动介入', '意图形式化', '生成式 UI', '多设备', '课题会', '/loop'],
          thumb: { type: 'doc', kind: 'HTML' },
        },
        {
          title: '鸿蒙开发者用户研究与竞品趋势分析计划', subtitle: 'HarmonyOS Developer Research Plan · Rolling Research',
          desc: '面向不同规模团队访谈鸿蒙开发者，研究鸿蒙与通用开发的差异、给 AI 的输入，以及让 AI 产出符合需求的 Spec 与协作规范。结合前期访谈和竞品对照，配套14题外部问卷、筛选规则、分阶段提纲及四轮时间线。',
          view: 'doc', date: '2026-11-06', href: 'analysis/user-research-plan/REPORT-鸿蒙开发者用户研究计划.html',
          links: [{ label: '分阶段访谈提纲', href: 'analysis/user-research-plan/interview-guide.html' }, { label: '外部招募问卷', href: 'analysis/user-research-plan/recruitment-questionnaire.html' }, { label: '筛选分类', href: 'analysis/user-research-plan/recruitment-screening-guide.html' }, { label: '竞品趋势计划', href: 'analysis/user-research-plan/REPORT-鸿蒙开发者用户研究计划.html#competition' }, { label: '目标与问题', href: 'analysis/user-research-plan/REPORT-鸿蒙开发者用户研究计划.html#goals' }, { label: '预期产出', href: 'analysis/user-research-plan/REPORT-鸿蒙开发者用户研究计划.html#deliver' }, { label: '分层样本', href: 'analysis/user-research-plan/REPORT-鸿蒙开发者用户研究计划.html#sample' }, { label: '时间线', href: 'analysis/user-research-plan/REPORT-鸿蒙开发者用户研究计划.html#timeline' }],
          tags: ['竞品趋势', '用户研究', '分阶段研究', '立项方案', '大厂样本', '招募', '时间线'],
          thumb: { type: 'image', src: 'site/thumbs/user-research-plan.jpg' },
        },
        {
          title: '鸿蒙 AI 开发准备：四类用户要导入什么，鸿蒙要开放什么', subtitle: 'AI Dev Readiness · Users, Imports, Skills & Specs',
          desc: '开发准备要交给 AI 的七类东西（规则、spec、设计稿、已有代码、知识、MCP / Skill / CLI、环境账号），按互联网头部、中型企业、小企业、个人开发者拆开要导入什么、要平台给什么；展开头部厂商工具链要的交付形式（开发、测试、鸿蒙独有能力、上架），盘点官方 Skill 仓库约 72 个 Skill 与 DevEco CLI、CodeGenie MCP；列出要对齐的公共规范和鸿蒙要自己定义的 5 个 spec。',
          view: 'doc', date: '2026-10-29', href: 'analysis/ai-dev-readiness/REPORT-鸿蒙AI开发准备分析.html',
          links: [{ label: '四类用户', href: 'analysis/ai-dev-readiness/REPORT-鸿蒙AI开发准备分析.html#users' }, { label: '头部厂商展开', href: 'analysis/ai-dev-readiness/REPORT-鸿蒙AI开发准备分析.html#top' }, { label: '已开放 Skill', href: 'analysis/ai-dev-readiness/REPORT-鸿蒙AI开发准备分析.html#opened' }, { label: '需要哪些 spec', href: 'analysis/ai-dev-readiness/REPORT-鸿蒙AI开发准备分析.html#spec' }],
          tags: ['用户分析', '开发准备', 'Skill', 'MCP', 'CLI', 'AGENTS.md', 'spec', '头部厂商', '生态'],
          thumb: { type: 'image', src: 'site/thumbs/ai-dev-readiness.jpg' },
        },
        {
          title: 'DevEco 生态位与体验舆情', subtitle: 'DevEco Ecosystem Position & Sentiment',
          desc: '外部事实、DevEco 家族的版本节奏、开发者原声（IDE 内 / IDE 外）、同行 2026 年把 IDE 做成了什么、从舆情到动作的三个同心圆、1100 万注册开发者里的七类人群与漏斗。',
          view: 'doc', date: '2026-09-03', href: 'deveco-ecosystem-sentiment.html',
          tags: ['舆情', '开发者原声', '同行对照'], thumb: { type: 'image', src: 'site/thumbs/sentiment.jpg' },
        },
        {
          title: 'DevEco Studio 三端交互差异：鸿蒙电脑版 vs Windows / macOS', subtitle: 'HarmonyOS PC Edition vs IntelliJ-based Editions',
          desc: '自研底座的鸿蒙电脑版（毕方平台、Rust 编辑器、盘古与小艺原生）和 IntelliJ 底座的 Windows / macOS 版，在装、写、跑、调、AI、输入与多设备上逐项对照，附社区反馈；再把碰一碰、键鼠穿越、自由窗口、折叠屏与手写笔推成 14 个突破 IntelliJ 底座的机会点，每条标档位与人无我有 / 人有我优。',
          view: 'doc', date: '2026-09-24', href: 'analysis/deveco-platforms/REPORT-三端交互差异.html',
          tags: ['鸿蒙电脑', '三端对照', '机会点', '社区反馈'], thumb: { type: 'image', src: 'site/thumbs/deveco-platforms.jpg' },
        },
      ],
    },
    {
      id: 'ux-topics',
      section: 'analysis',
      title: '体验专题',
      icon: 'i-cat-lens',
      note: '具体体验问题的专题研究与设计记录：生成态布局、文件树、demo 消融、冻屏报告。',
      items: [
        {
          title: '多设备画布：交互专利候选点与创新机制', subtitle: 'Device Canvas · Interaction Patent Study',
          desc: '围绕增删连续性、层级缩放、聚焦往返、1:1实物校准与窄屏渐进显示逐点分析；每点配操作流程与前后状态简图，明确布局规则、公开资料、实现边界与验证方法。',
          view: 'doc', date: '2026-11-03', href: 'analysis/device-canvas-interaction/index.html',
          links: [{label:'体验 Demo',href:'demos/32-device-box/index.html'}],
          tags: ['交互专利', '创新点', '多设备', '画布', '流程图'], thumb: {type:'doc',kind:'HTML'},
        },
        {
          title: '27X 整体体验规划：产品策略对齐与战略分析', subtitle: 'Overall Experience Planning · 26X → 27X',
          desc: '四条主线八个专题与后续机会点统一梳理；新增产品对齐策略图、ADE / IDE / Agent 职责关系、三类竞争壁垒、Studio / Code 定位建议与三项战略问题，聚焦插件化、多语言、多设备、跨端协作和调优。',
          view: 'doc', date: '2026-11-03', href: 'analysis/overall-planning/index.html',
          key: '整体规划与后续机会点',
          links: [{label:'战略分析',href:'analysis/overall-planning/index.html#strategy-analysis'},{label:'产品讨论重点',href:'analysis/overall-planning/index.html#product-focus'},{label:'策略总览',href:'analysis/overall-planning/index.html#strategy'},{label:'八个专题',href:'analysis/overall-planning/index.html#topics'},{label:'跨专题补充',href:'analysis/overall-planning/index.html#new'}],
          tags: ['整体规划', '27X', '机会点', '专题', '托付得放心', '验得了', '接得进'],
          thumb: {type:'doc',kind:'HTML'},
        },

        {
          title: '生成中状态的位置：那一行不该跟着内容跳', subtitle: 'Status Anchor · Layout Stability While Streaming',
          desc: 'DevEco Code 生成内容时，下面那行「进行中」随内容上下跳。四种成因、四个同类产品（Codex CLI / Claude Code / Gemini CLI / Cline）的一手做法、五条改法与推荐组合，以及六条可勾的验收条件。页面内自带一块实时测量的对照：两种放法跑同一段内容，算出的位移是 114px 与 0px。',
          view: 'doc', date: '2026-10-16', href: 'analysis/status-anchor/index.html',
          links: [
            { label: '为什么会跳', href: 'analysis/status-anchor/index.html#m' },
            { label: '别的产品怎么做', href: 'analysis/status-anchor/index.html#peer' },
            { label: '落到 DevEco Code', href: 'analysis/status-anchor/index.html#plan' },
            { label: '验收条件', href: 'analysis/status-anchor/index.html#ac' },
          ],
          tags: ['生成态', '布局稳定', 'CLS', '滚动锚定', '状态机', 'DevEco Code'],
          thumb: { type: 'image', src: 'site/thumbs/status-anchor.jpg' },
        },
        {
          title: 'IDE 文件树体验研究：间距、缩进与信息密度',
          author: '钱佳丽', subtitle: 'Tree Lab · UX Research',
          desc: '钱佳丽：比较 IntelliJ IDEA、Fleet、Xcode、Cursor、TRAE，提出 20px 箭头容器 / 20px 图标容器 / 16px 字号与 4px 图文间距方案。含 16 / 20 / 24px 缩进对比、Int UI Kit IDE 交互效果、截图与 CSS 导出；估算、上游参考与设计建议分开标注。',
          view: 'ready', date: '2026-10-15', href: 'analysis/ide-tree-lab/index.html',
          links: [
            { label: '当前方案', href: 'analysis/ide-tree-lab/index.html#solution' },
            { label: 'IDE 效果', href: 'analysis/ide-tree-lab/index.html#ide' },
            { label: '研究材料', href: 'analysis/ide-tree-lab/RESEARCH.md' },
          ],
          tags: ['钱佳丽', 'IDE', '文件树', '缩进', '图标', '字号', 'UX'],
          thumb: { type: 'image', src: 'analysis/ide-tree-lab/assets/ide-standard.png' },
        },
        {
          title: '消融记录：每个 demo 删了什么、为什么', subtitle: 'Ablation Records · What Was Cut and Why',
          desc: '终轮每个 demo 先写三种做法——没有 Agent 时怎么做、有 Agent 时操作变成什么、多个 Agent 同时在跑会遇到什么；再逐个元素问「它帮这一页任务的哪一步」，答不上就删、重复的只留一处。31 个 demo，逐条记元素、结果（删除 / 合并 / 保留）与依据。',
          view: 'doc', date: '2026-09-25', href: 'analysis/ablation/index.html',
          links: [{ label: '生成脚本', href: 'analysis/ablation/build.py' }],
          tags: ['消融', '多 Agent'], thumb: { type: 'image', src: 'site/thumbs/ablation.jpg' },
        },
        {
          title: '冻屏分析报告：两版低保真的需求分析', subtitle: 'AppFreeze Report · Phase 1 Analysis',
          desc: '两份原始报告的需求分析：16 页报告 + Demo 优化提示词。',
          view: 'doc', date: '2026-09-23', href: 'analysis/appfreeze-report/REPORT-分析报告.html',
          links: [{ label: '优化提示词', href: 'analysis/appfreeze-report/PROMPT-Demo优化提示词.md' }, { label: '产品文档', href: 'analysis/appfreeze-report/product-doc.md' }],
          tags: ['冻屏', '需求分析', '优化提示词'],
        },
      ],
    },
    /* ================= 支撑 ================= */
    {
      id: 'bitfun', section: 'bifang', title: '毕方形象', icon: 'i-cat-bitfun',
      note: 'OpenBitFun 吉祥物“毕方”：方块形象、14 个工作状态、统一色板与毛绒版。',
      items: [{
        title: '毕方形象 · 多状态设计与配色', subtitle: 'BitFun Mascot · States & Color System',
        desc: '天线球表示 Agent 状态，眼睛表示情绪。自己搭配（颜色、嘴型、腮红）、《山海经》典故与毛绒动态版、14 个状态、统一色板。单文件，双击即开。',
        view: 'ready', date: '2026-11-28', href: 'design/bitfun-mascot/index.html',
        links: [
          { label: '自己搭配', href: 'design/bitfun-mascot/index.html#customize' },
          { label: '形象与状态', href: 'design/bitfun-mascot/index.html#states' },
          { label: '配色方案', href: 'design/bitfun-mascot/index.html#palettes' },
          { label: '源码（OpenBitFun）', href: 'https://github.com/Cinnnnnnndy/OpenBitFun/tree/feat/bitfun-mascot/BitFun/mascot-states' },
        ],
        tags: ['吉祥物', '14 状态', '毛绒', '统一色板', 'OpenBitFun'],
        thumb: { type: 'image', src: 'site/thumbs/bitfun-mascot.jpg' },
      }],
    },
    {
      id: 'bifang-system', section: 'bifang', title: '毕方设计系统', icon: 'i-cat-bitfun',
      note: 'OpenBitFun 设计系统的交付物：Design Lab 组件库与对照页，以及约束 AI 生成界面的 Skill。',
      items: [
        {
          title: '毕方设计系统 · Design Lab', subtitle: 'OpenBitFun Design Lab · Web & Mobile',
          desc: '组件目录（Web 109 个、移动端 41 个）、移动端 demo 对照（首页、小应用、侧栏逐坐标比对，偏差标在表里）、图标库与色卡（按平台标注）、Token 与组件详情。组件和 token 都取自 @openbitfun/ui 与 design-tokens 包。',
          view: 'ready', date: '2026-11-26', href: 'design/bifang-system/lab/index.html',
          links: [
            { label: 'Demo 对照', href: 'design/bifang-system/lab/index.html#demo-compare' },
            { label: '图标库', href: 'design/bifang-system/lab/index.html#icons' },
            { label: '色卡', href: 'design/bifang-system/lab/index.html#colors' },
            { label: '移动端场景', href: 'design/bifang-system/lab/index.html#mobile-patterns' },
          ],
          tags: ['组件库', 'Web', '移动端', 'Token', 'Demo 对照'],
          note: '静态站，需经启动页或 GitHub Pages 打开，直接双击不能加载',
          thumb: { type: 'doc', kind: 'HTML' },
        },
        {
          title: '毕方设计系统 · Skill', subtitle: 'SKILL.md · AI generation limited to the library',
          desc: '让 AI 只按本组件库生成界面的 SKILL.md：列出全部组件与 token，写明硬规则（只用库内组件和已发布 token、不写原始颜色）和工作流。可放进 .openbitfun、.agents、.claude 或 .codex 的 skills 目录；由组件注册表生成，过期会被测试拦下。',
          view: 'doc', date: '2026-11-26', href: 'design/bifang-system/skill/SKILL.md',
          links: [{ label: '安装说明', href: 'design/bifang-system/README.md' }],
          tags: ['Skill', 'AI 生成', '150 组件', '974 token'],
          thumb: { type: 'doc', kind: 'MD' },
        },
      ],
    },
    {
      id: 'collaboration', section: 'support', title: '设计协作流程', icon: 'i-cat-check',
      note: '先评估设计投入，按需求类型协作，从 OCT 登记到研发实现后的交互与视觉联合走查。',
      items: [{
        title: '设计需求协作流程', subtitle: 'Design Collaboration Workflow',
        desc: '先评估设计投入：大颗粒度新增需求及涉及较强交互或视觉变化的历史改动走完整协作；其余历史改动按版本与原负责人延续。无需设计稿的给予交互与视觉建议，实现后统一联合走查。高保真设计阶段如需动效设计，提交给润老师；附鸿蒙版（Next）与当代（基于底座）的设计协作区别。',
        view: 'doc', date: '2026-11-02', href: 'design/workflow/index.html',
        tags: ['协作流程', '需求', 'OCT', '评审', '归档', 'Win', '鸿蒙', 'Pattern'],
        thumb: { type: 'doc', kind: 'HTML' },
      }],
    },

    {
      id: 'system',
      section: 'support',
      title: '设计系统与规范',
      icon: 'i-cat-chip',
      note: '所有 demo 背后的同一套 token 与组件，色值逐 key 取自 DevEco Studio 6.0.2 安装包的主题文件。',
      items: [
        {
          title: 'DevEco 设计系统（Pixso）', subtitle: 'HarmonyOS NEXT HDesign 2.0 & PC/Mac NewUI · 21 Components · 48 AI Agent Units',
          desc: '直接从本地 Pixso 矢量源码提取的双系统设计体系（已独立托管至 DevEco-Design-System）：含双端 Token、1007 矢量图标与 42 槽位速查、21 个核心组件文档、12 套页面脚手架、48 类 AI Agent 对话流与结构化输出规范、8 枚 3D Subagent 形象及 Pixso 原稿对照。',
          view: 'ready', date: '2026-12-01', href: 'https://cinnnnnnndy.github.io/DevEco-Design-System/',
          links: [
            { label: 'AI Agent (48)', href: 'https://cinnnnnnndy.github.io/DevEco-Design-System/#agent-units' },
            { label: 'AI 结构化输出', href: 'https://cinnnnnnndy.github.io/DevEco-Design-System/#agent-structure' },
            { label: '图标槽位速查', href: 'https://cinnnnnnndy.github.io/DevEco-Design-System/#icons' },
            { label: '组件文档 (21)', href: 'https://cinnnnnnndy.github.io/DevEco-Design-System/#components' },
            { label: 'SKILL.md', href: 'https://cinnnnnnndy.github.io/DevEco-Design-System/design-system/SKILL.md' },
          ],
          tags: ['Pixso', 'HDesign 2.0', 'NewUI', 'AI Agent', '42 图标槽位'],
          thumb: { type: 'image', src: 'site/thumbs/ds-pixso-preview.jpg?v=20261118' },
        },
        {
          title: 'DevEco Studio Windows 主窗口', subtitle: 'DevEco Studio · Windows Main Window',
          desc: '基于 IntelliJ Int UI 的整页界面稿，也是 21 个 demo 共用的 IDE 外壳：Header、工具窗、编辑器、CodeGenie 面板、构建 / 终端、状态栏。三主题可切，树、标签页、弹层、AI 问答都能点。',
          view: 'ready', date: '2026-09-09', href: 'deveco-intui-kit/demo/index.html',
          links: [{ label: '单文件版', href: 'deveco-intui-kit/dist/deveco-main-window.html' }, { label: 'demo 共享骨架', href: 'demos/_shared/frame.js' }],
          tags: ['Int UI', 'IntelliJ 243', '三主题'], thumb: { type: 'image', src: 'site/thumbs/studio.jpg' },
        },
        {
          title: 'Int UI 组件库与 Token 规范页', subtitle: 'Int UI Components & Design Tokens',
          desc: '调色板、语义 token、字号阶梯、尺寸与间距、组件画廊、编辑器语法色、CSS 变量清单，以及每个 token 的来源与已知局限。',
          view: 'ready', date: '2026-09-09', href: 'deveco-intui-kit/docs/index.html',
          links: [{ label: '单文件版', href: 'deveco-intui-kit/dist/intui-tokens-docs.html' }, { label: 'tokens.json', href: 'deveco-intui-kit/tokens/tokens.json' }, { label: '来源对照', href: 'deveco-intui-kit/tokens/SOURCES.md' }],
          tags: ['token', '组件画廊'], thumb: { type: 'image', src: 'site/thumbs/int-ui-docs.jpg' },
        },
        {
          title: 'DevEco 智能：视觉与交互体系', subtitle: 'DevEco Intelligence · Visual & Interaction System',
          desc: '智能色独立于品牌蓝（紫罗兰 → 兰紫 → 玫瑰，小字用纯色、过 AA）；‹✦› 标识、28 个 AI 图标与「基础字形 + 星芒徽标」派生规则；AI 代码高亮、8 个进行态、输入框 / 回答卡 / 审批卡 / 消息操作栏等组件；Agent 输入框九个场景（并入原「输入框场景与状态说明」）；专题：设计稿到代码之后，可视化修改 × AI Coding（作用范围 × 一多断点、人机冲突、设计稿漂移）。每条规则都从开发者任务出发，并配一张「在 IDE 里的样子」，共 70 张实时渲染配图。',
          view: 'ready', date: '2026-09-24', href: 'deveco-intui-kit/docs/ai-system.html',
          links: [{ label: 'ai.css', href: 'deveco-intui-kit/src/ai.css' }, { label: '图标', href: 'deveco-intui-kit/icons/ai-icons.svg' }],
          tags: ['智能色', '进行态', 'D2C'], thumb: { type: 'image', src: 'site/thumbs/ai-system.jpg' },
        },
        {
          title: '消息操作栏：组件 Pattern', subtitle: 'Message Action Bar · Component Pattern',
          desc: 'DevEco Code 对话面板里每条消息下面那一排。AI 回答：复制 · 重新回答 · 时间，靠左常显；你发的：时间 · 编辑 · 复制，靠右悬停才现；报错时栏不变，时间前写「失败」。结构、两种消息的六个状态、按钮状态、时间戳规则；样张都是真组件，能悬停能点。',
          view: 'ready', date: '2026-10-08', href: 'deveco-intui-kit/docs/message-actions.html',
          links: [{ label: '单文件版', href: 'deveco-intui-kit/dist/message-actions.html' }, { label: '回答卡（智能规范 08）', href: 'deveco-intui-kit/docs/ai-system.html#components' }, { label: 'ai.css', href: 'deveco-intui-kit/src/ai.css' }],
          tags: ['组件状态', '消息操作栏', 'Pattern'], thumb: { type: 'image', src: 'site/thumbs/message-actions.jpg?v=20261008f' },
        },
        {
          title: 'Kit 使用说明', subtitle: 'deveco-intui-kit · README',
          desc: '目录结构、怎么改配色 / 组件 / 图标、怎么打包成单文件、数据从哪来、还有哪些没取到。',
          view: 'doc', date: '2026-09-09', href: 'deveco-intui-kit/README.md',
          tags: ['README'], thumb: { type: 'doc', kind: 'README' },
        },
      ],
    },
    {
      id: 'materials',
      section: 'support',
      title: '汇报材料与结构',
      icon: 'i-cat-book',
      note: '21 条创新点的出处是《创新方向》deck；总体材料的骨架与框架版胶片也在这里。',
      items: [
        {
          title: '鸿蒙开发工具 · 创新方向（2026-09-13）', subtitle: 'Innovation Directions Deck · 62 slides',
          desc: '三个方向 21 条创新点，一条两页：先讲场景与别人做到哪，再讲我们怎么做。附体验评估策略（四个指标各自怎么测）、落地节奏、资产与来源局限。这个工作台上所有 demo 的出处。',
          view: 'doc', date: '2026-09-13', href: '鸿蒙开发工具_创新方向_20260913.pptx',
          tags: ['PPTX', '21 条创新点', '对标七家'], thumb: { type: 'doc', kind: 'PPTX' },
        },
      ],
    },
  ],
};

