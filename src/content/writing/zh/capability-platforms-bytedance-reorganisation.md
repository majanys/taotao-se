---
title: "从事业部到能力平台：字节跳动的组织调整，给大公司的 AI 转型带来什么启示"
seoTitle: "从事业部到能力平台：字节跳动组织调整与 AI 转型"
description: "一项初步研究。2026 年 12 月，字节跳动把抖音、TikTok 等业务的产品、研发、算法团队抽出来集中建设。这对大公司（包括非科技公司）如何为 AI 重组意味着什么：先有 vision，数据和平台集中，创新放权但要横向连接。"
pubDate: 2026-12-28
pillar: ai-transformation
tags: [AI 转型, 组织设计, 字节跳动, TikTok, 运营模式, 能力平台, 初步研究]
image: /images/capability-platform-zh.jpg
translationKey: capability-platforms-bytedance-reorganisation
video: "https://www.youtube.com/watch?v=lbCa3DkZbjg"
videoTitle: "字节跳动为什么动了自己的组织？AI 转型第一步，不是买工具"
related: [ai-six-percent-what-they-do-right, working-with-ai-58-companies]
faq:
  - q: "字节跳动 2026 年 12 月的组织调整改了什么？"
    a: "2026 年 12 月 8 日，字节跳动把抖音、TikTok、头条、番茄小说和红果短剧等信息平台业务的产品战略、研发、算法团队跨业务整合，业务线本身保持相对独立；CEO 梁汝波同时兼任大模型 Seed 部门负责人。"
  - q: "为什么大公司都在把 AI、数据和平台集中起来？"
    a: "AI 让模型、数据和算力变成所有业务共用的底层能力。每个业务单独建设，就意味着重复投入、争抢人才，所以公司把这些能力上收到公司层面，让各业务线在上面搭建应用。"
  - q: "非科技公司能从字节的调整中借鉴什么？"
    a: "不是照搬“CEO 亲自管大模型”，而是分层的思路：重新映射核心能力，数据和平台集中，创新放权但横向连接，并且从领导者清晰的 vision 出发。"
sources:
  - name: "京报网：字节跳动最新组织调整，2026 年 12 月 8 日"
    url: "https://news.bjd.com.cn/2026/12/08/12059861.shtml"
  - name: "凤凰网科技：字节发内部全员信，宣布组织架构调整"
    url: "https://tech.ifeng.com/c/8yh4dXNiOGA"
  - name: "虎嗅：字节跳动大调整，AI 正在改变大厂的组织逻辑"
    url: "https://www.huxiu.com/article/4912019.html"
  - name: "36Kr：ByteDance undergoes massive organisational overhaul"
    url: "https://eu.36kr.com/en/p/4104383594759937"
  - name: "Chip Dispatch：ByteDance dismantles its business lines, citing Apple and TSMC"
    url: "https://chipdispatch.com/articles/bytedance-dismantles-its-business-lines-citing-apple-and-tsmc"
  - name: "第一财经：腾讯撤销 AI Lab，部分人员并入混元"
    url: "https://www.yicai.com/news/103097489.html"
  - name: "Microsoft：Introducing CoreAI – Platform and Tools"
    url: "https://blogs.microsoft.com/blog/2025/01/13/introducing-core-ai-platform-and-tools/"
  - name: "McKinsey：The state of AI in 2026，2026 年 8 月"
    url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai"
  - name: "McKinsey：The state of AI，2025 年 3 月"
    url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-how-organizations-are-rewiring-to-capture-value"
  - name: "BCG：The formula for agentic AI value（10-20-70）"
    url: "https://www.bcg.com/publications/2026/the-formula-for-agentic-ai-value"
  - name: "Gartner：Operating model alignment is the key to driving AI value"
    url: "https://www.gartner.com/en/articles/operating-model-alignment-driving-ai-value"
---

**初步研究 · 2026 年 12 月**\
Tao Ma · 瑞典 Älmhult

*本文是一项初步的探索性研究：以字节跳动 2026 年 12 月的组织调整为切入点，结合公开报道、咨询公司研究和作者在大型跨国企业内部的一线观察。文中事实均标注来源；尚未核实和有待深入的部分，列在文末后记。*

---

## 摘要

AI 正在让大公司从“围绕业务线建技术”，转向“围绕核心能力建业务”。2026 年 12 月 8 日，TikTok 和抖音的母公司字节跳动，把旗下信息平台业务的产品战略、研发、算法团队跨业务整合，并由 CEO 直接负责大模型部门。这是这一趋势迄今最清晰的案例。

- **发生了什么**：业务线保持相对独立，但产品、研发、算法、模型、数据和算力上收为公司级共享能力。
- **不是孤例**：阿里、腾讯、Microsoft、Google 在科技侧，Siemens、宜家两大集团、Volvo Cars、Tetra Pak 在传统产业侧，都在 2025–2026 年做了方向相同的整合或简化。
- **背后的逻辑**：AI 让模型、数据和平台变成所有业务共用的底层能力，分散建设意味着重复花钱、争抢人才。
- **作者对非科技公司的观点**：数据和平台需要集中；创新需要相对放权，但要横向连接。真正决定成败的，是领导者强有力的 vision；在 vision 之下，才是业务方向与整合、技术与业务的连接方式，以及与之配套的文化。

## 1 字节跳动：从事业部制回到职能型组织

据多家媒体 2026 年 12 月 8 日报道的全员信，字节把抖音、TikTok、头条、番茄小说和红果短剧等信息平台业务，从按产品组织改为按职能组织（[京报网](https://news.bjd.com.cn/2026/12/08/12059861.shtml)，[凤凰网科技](https://tech.ifeng.com/c/8yh4dXNiOGA)）：

| 职能 | 整合范围 | 负责人 |
|---|---|---|
| 产品战略（新成立） | 统筹各信息平台产品的业务规划 | 支颖 |
| 工程研发 | 各业务的研发与工程架构 | 梁宇明 |
| 算法 | 各业务的算法团队 | 刘作涛 |
| 大模型 Seed | 字节的基础模型部门 | CEO 梁汝波兼任 |
| 创造力服务平台 | 企业 AI 销售（火山引擎 + 飞书的对企业销售） | 谭待，向 CEO 汇报 |

业务线本身仍然相对独立运营，变的是“能力”的归属。这一步早有铺垫：2025 年分散的 AI 研究团队陆续并入 Seed；2026 年 7 月飞书产品团队并入豆包，飞书与火山引擎的对企业销售团队合并；2026 年 8 月，散落在各业务的数据团队合并为统一的 AI 数据与安全部门（[36Kr](https://eu.36kr.com/en/p/4104383594759937)）。

公司给出的理由，是提升“计算换智能”的效率，让技术和基础设施跨产品复用，摊薄每一份投入的边际成本。全员信把职能型组织称为字节创业时的原始形态，把事业部制视为高速增长期的妥协，并以苹果和台积电为参照（[Chip Dispatch](https://chipdispatch.com/articles/bytedance-dismantles-its-business-lines-citing-apple-and-tsmc)）。分析人士补充了一个更朴素的原因：抖音、剪映、即梦、豆包都依赖同样的视频理解、多模态模型和算力；而前沿大模型投入大、周期长，事业部的利润考核会压制这种投入（[虎嗅](https://www.huxiu.com/article/4912019.html)）。

**一句话**：字节没有拆业务，而是把能力从业务里抽出来集中建设，再让所有业务在上面搭建。

## 2 不是孤例

### 科技公司

| 公司 | 时间 | 做了什么 |
|---|---|---|
| [阿里巴巴](https://www.tmtpost.com/8111873.html) | 2025 年 8 月–2026 年 8 月 | 告别“1+6+N”分拆；成立技术委员会、通义大模型事业部、由 CEO 直管的 Token Foundry 事业部；最终把电商、云与芯片、AI 模型与应用合并为几大板块 |
| [腾讯](https://www.yicai.com/news/103097489.html) | 2026 年 3 月、7 月 | 撤销成立近十年的 AI Lab，部分人员并入混元大模型团队；7 月再把多模态与大语言模型部门合并为基础模型部（[澎湃](https://www.thepaper.cn/newsDetail_forward_33657686)） |
| [Microsoft](https://blogs.microsoft.com/blog/2025/01/13/introducing-core-ai-platform-and-tools/) | 2025 年 1 月 | 成立 CoreAI – Platform and Tools，合并开发者部门、AI 平台和 CTO 办公室的部分团队 |
| [Google](https://techcrunch.com/2025/01/09/google-folds-more-ai-teams-into-deepmind-to-accelerate-the-research-to-developer-pipeline) | 2023 年–2025 年 1 月 | 合并 Brain 与 DeepMind；2024 年 10 月把 Gemini 应用团队、2025 年 1 月把 AI Studio 和 Gemini API 团队并入 Google DeepMind |

### 欧洲传统大集团

| 公司 | 时间 | 做了什么 |
|---|---|---|
| [Siemens](https://www.siemens.com/global/en/home/company/about/strategy/overview.html) | 2024 年起 | “ONE Tech Company”：一个数据底座、一个技术底座、一个销售底座；拆除部门墙，核心研发集中推进，避免重复建设（[MarketScreener](https://www.marketscreener.com/news/insider-siemens-poised-for-major-overhaul-si-and-di-units-to-be-disbanded-ce7e51d9da81fe20)） |
| [Ingka Group（宜家零售）](https://www.ingka.com/?p=165145) | 2026 年 3 月 | 简化组织、聚焦零售核心，集团职能约 800 个岗位可能裁撤，同时加强数字能力 |
| [Inter IKEA Group](https://finance.yahoo.com/economy/policy/articles/ikea-franchisor-cuts-850-jobs-090957145.html) | 2026 年 5 月 | 全球裁撤约 850 个岗位，理由是集团变得“过于复杂、过于碎片化” |
| [Volvo Cars](https://www.volvocars.com/intl/media/press-releases/D1177979D7A4CB2A/) | 2026 年 8 月 | 2027 年 3 月前关闭斯德哥尔摩软件、AI 与数字体验中心（约 450 人），集中到哥德堡，以减少复杂度、加快跨职能协作 |
| [Tetra Pak](https://www.tetrapak.com/content/dam/tetrapak/publicweb/gb/en/mima-2026-scale-award/MIMA_2026_Scale_award_press_release_FINAL.pdf) | 2025–2026 年 | Factory OS 把不同年代、不同供应商的设备数据统一成一个“为 AI 准备好”的平台 |
| [LEGO](https://news.bgov.com/artificial-intelligence/lego-ceo-rules-out-ai-designed-toys-as-record-growth-rolls-on) | 2026 年 | 未见大规模 AI 组织重构；AI 用于行政和标准化工作，不用于设计玩具 |

规律很清楚：科技公司先整合**模型和算力**，工业公司先整合**数据和平台**，零售和消费品公司先做**简化**。三者走的是同一条路的不同阶段。

## 3 背后的逻辑：从 SaaS 时代的事业部，到 AI 时代的能力

| | 事业部 / SaaS 时代 | AI 时代 |
|---|---|---|
| 技术的角色 | 支持某条业务的工具，按需采购 | 所有业务共用的底层能力 |
| 组织单元 | 业务线各自拥有产品、研发、IT | 业务线保留客户与损益，能力上收公司层面 |
| 数据 | 分散在各系统、各部门 | 统一的数据底座，AI 能直接调用 |
| 系统 | 每个部门一套工具，接口拼接 | 一套平台 + 共享的 AI 与 Agent 能力 |
| 决策者 | 业务线负责人 | CEO 直接抓核心能力 |

一旦数据和能力梳理清楚，AI Agent 和公司自身的能力就可以用同一套体系管理，整个公司的运营也会更加一体化。

![三层组织模型：业务线在上层，中间是公司层面集中建设的共享能力层，底层是数字底座，起点是重新映射核心能力](/images/capability-platform-zh.jpg)

## 4 非科技大公司可以借鉴什么

宜家、乐高、利乐、沃尔沃这样的公司，不需要自己训练前沿大模型。可以借鉴的是分层的思路，而不是“CEO 亲自管大模型”。从案例中可以归纳出四个步骤：

1. **重新映射核心能力**：列出公司真正擅长什么，以及同一种能力被重复建设了几次。
2. **归纳背后的数字系统**：梳理每种能力背后的数据、系统和工具，找出分散和冗余。
3. **决定上收什么**：共用、投入大、复用价值高的能力（数据、平台、模型与 Agent、工程标准）上收；必须贴近客户的留在业务线。
4. **重设治理**：共享能力的优先级由谁决定、成本如何分摊、技术人员如何考核。这三个问题解决不好，集中化就会变成内耗（[虎嗅](https://www.huxiu.com/article/4912019.html)）。

## 5 作者的观点：真正决定成败的是什么

从我在大型跨国企业内部的观察看，非科技公司组织重构的核心不在技术，而在业务；而业务的方向，取决于领导者的 vision。几个层次有先后顺序：

**vision → 业务方向与整合 → 技术与业务的连接方式 → 配套的文化。**

### 5.1 起点：领导者的 vision

决定成败的，是领导者是否有真正的战略水平：对时代和对自己行业的精准把控，并形成一个强有力、符合公司方向的 vision。没有这个 vision，再好的架构调整也只是重画组织图。字节、阿里的 CEO 亲自管大模型，本质上都是把 vision 和资源分配放在同一个人手里。

### 5.2 vision 之下：业务方向与整合

- **职能重复设置非常普遍**：同类职能在不同部门、不同层级反复出现，重复率很高。
- **数据和平台集中**：全公司只建一次，供所有业务复用。
- **创新相对放权，但放权不等于分散**：创新团队留在业务身边、自主探索，但归入同一个部门，在横向上连在一起。它们不需要密切协作，但要有一定的整合与连接，避免各自为战、重复探索。
- **战略判断是第一位的**：哪个方向加大投入、哪些业务要收、哪些地方要重视，这些判断比任何系统整合都更关键。
- **最大的痛点是业务分散**：在矩阵式组织和强烈的部门割裂下，如何让各部门走统一的战略方向、对齐目标，并让重复的职能有效协作。

### 5.3 技术与业务之间的墙：搭桥，还是握手？

做 AI、数据、平台的团队和做业务的团队之间，普遍存在一堵墙。企业已经尝试过多种方式把两者连接起来。这堵墙处理得是否聪明、是否合适，在很大程度上决定了公司未来的效率和生存成本，甚至是效率的核心。

| 模式 | 典型做法 | 优点 | 风险 |
|---|---|---|---|
| **搭桥** | 在中间设一层专职的“翻译”角色：AI 卓越中心、业务伙伴、产品负责人 | 分工清楚，技术标准统一 | 桥本身变成新的部门墙，信息层层传递，速度变慢 |
| **握手** | 业务和技术组成共同团队，共用目标和考核，技术人员嵌入业务 | 反馈快，方案贴近业务 | 依赖人和文化，难以规模化，技术标准容易碎片化 |

这一对比是作者的分析框架，不是对某家公司的描述。字节的做法更接近“集中能力 + 业务保持独立”的混合模式，它是否适合非科技公司，值得进一步研究。

### 5.4 文化也需要进化

处在转折期，公司文化本身也需要与时俱进：能否快速适应、快速创新、快速演变。组织架构可以一夜之间改变，文化却要更长时间。文化跟不上，新架构就会退回旧的工作方式。

## 6 研究报告中的佐证

上述观点都能在 McKinsey、BCG、Gartner 和 MIT 的公开研究中找到支持。共同结论是：AI 的价值问题主要是组织问题，不是技术问题。

| 观点 | 佐证 | 来源 |
|---|---|---|
| vision 和领导力是起点 | 约 6% 的受访者属于 AI 领先者，把公司至少 5% 的息税前利润归功于 AI；他们表示高层领导切实投入 AI 的可能性，是其他受访者的两倍 | [McKinsey, 2026](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai) |
| 业务方向第一 | AI 领先者聚焦少数重点方向和核心业务流程；转型应由业务主导 | [BCG, 2024](https://web-assets.bcg.com/a5/37/be4ddf26420e95aa7107a35aae8d/bcg-wheres-the-value-in-ai.pdf)；[BCG, 2025](https://www.bcg.com/publications/2025/agents-accelerate-next-wave-of-ai-value-creation) |
| 重设流程，而不是叠加工具 | 近四分之三的 AI 领先者从根本上重新设计了工作流程，其他受访者中只有四分之一 | [McKinsey, 2026](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai) |
| 数据平台集中，创新放权但横向连接 | 大公司对风险与数据治理多采用集中模式，对技术人才和推广多采用混合模式；Gartner 把卓越中心、实践社群和平台团队列为三种关键结构 | [McKinsey, 2025](https://www.mckinsey.com/~/media/mckinsey/business%20functions/quantumblack/our%20insights/the%20state%20of%20ai/2025/the-state-of-ai-how-organizations-are-rewiring-to-capture-value_final.pdf)；[Gartner, 2026](https://www.gartner.com/en/documents/7352330) |
| 技术与业务之间的墙决定效率 | “AI 的价值是运营模式的挑战，不是技术的挑战”；MIT 发现约 95% 的企业生成式 AI 试点没有可衡量的损益影响，原因之一是与日常运营脱节 | [Gartner](https://www.gartner.com/en/articles/operating-model-alignment-driving-ai-value)；[MIT NANDA, 2025](https://campustechnology.com/articles/2025/08/26/mit-report-most-organizations-see-no-business-return-on-gen-ai-investments.aspx) |
| 人和文化是大头 | BCG 的 10-20-70 法则：算法 10%，技术与数据 20%，人、组织与流程 70% | [BCG, 2026](https://www.bcg.com/publications/2026/the-formula-for-agentic-ai-value) |

这些大多是企业自评的问卷调查，说明的是相关性而非因果。

## 7 风险与反面论点

- **优先级、成本分摊和考核**：多个业务共用同一批工程师时谁优先？共享成本怎么算？技术人员怎么考核？解决不好就会扯皮（[虎嗅](https://www.huxiu.com/article/4912019.html)）。
- **权力过度集中**：CEO 既是资源分配的裁判，又是大模型团队的队长，角色存在冲突；也有分析认为真正的动机是集中算力分配权（[Chip Dispatch](https://chipdispatch.com/articles/bytedance-dismantles-its-business-lines-citing-apple-and-tsmc)）。
- **调整太频繁**：阿里 2026 年 4 月成立通义大模型事业部，两个月后又并入 Token Foundry。频繁重组会消耗信任和精力。
- **人才流失**：字节商业化生成式 AI 团队 4 个月内三名核心成员全部离职（[36Kr](https://eu.36kr.com/en/p/4046842478171782)）。
- **传统企业不能照搬**：把“AI 部门”简单上收到总部，反而可能脱离业务。更适合的是“平台与数据集中、创新分散但相连”。
- **人的代价**：简化往往伴随裁员。如何在变革中保住文化和信任，是传统大公司比科技公司更敏感的问题。

## 8 常见问题

**字节跳动 2026 年 12 月的组织调整改了什么？**
2026 年 12 月 8 日，字节跳动把抖音、TikTok、头条、番茄小说和红果短剧等信息平台业务的产品战略、研发、算法团队跨业务整合，业务线本身保持相对独立；CEO 梁汝波同时兼任大模型 Seed 部门负责人。

**为什么大公司都在把 AI、数据和平台集中起来？**
AI 让模型、数据和算力变成所有业务共用的底层能力。每个业务单独建设，就意味着重复投入、争抢人才，所以公司把这些能力上收到公司层面，让各业务线在上面搭建应用。

**非科技公司能从字节的调整中借鉴什么？**
不是照搬“CEO 亲自管大模型”，而是分层的思路：重新映射核心能力，数据和平台集中，创新放权但横向连接，并且从领导者清晰的 vision 出发。

---

## 后记（P.S.）：研究的局限与后续方向

这份研究是未来写一篇完整论文的基础，希望以后有机会深入。

**已经确认的部分**：字节 2026 年 12 月 8 日调整的内容、负责人和汇报关系，由多家媒体交叉印证；阿里、腾讯、Microsoft、Google 的调整，以公司公告或主流媒体报道为准；Siemens、Ingka、Inter IKEA、Volvo Cars、Tetra Pak、LEGO 的动作，以公司官网或新闻稿为准；咨询研究的佐证，引自公开发布的报告或摘要。

**尚未确认的部分**：字节全员信原文未公开，细节来自媒体转述；Meta 在 2025 年多次重构 AI 组织、Amazon 合并 AGI、芯片和量子团队的说法，来自 [36Kr 的二手综述](https://www.36kr.com/p/3844363177544194)，尚未逐一核实；宜家、乐高、利乐、沃尔沃的 AI 组织细节公开信息有限；“搭桥还是握手”框架尚未经过实证检验。

**未来研究可以补充的**：

1. 学术文献综述：动态能力理论、组织设计中的集权与分权、平台型组织、矩阵式组织的协作研究。
2. 访谈：访谈大型企业的高管、AI 与数字化负责人、业务负责人，检验上述观点。
3. 案例评估：选取几家企业，评估组织调整前后的效率、重复职能和 AI 落地效果。
4. 持续追踪：观察字节这次调整在 12–24 个月后的实际效果，以及是否又回到分散。

这些方向，也可以作为未来博士研究计划的基础。欢迎交流和指正。
