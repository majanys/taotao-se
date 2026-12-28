---
title: "From Business Units to Capability Platforms: What ByteDance’s Reorganisation Tells Large Companies About AI"
seoTitle: "From Business Units to Capability Platforms: ByteDance and AI"
description: "A preliminary study. In December 2026 ByteDance pulled product, engineering and algorithm teams out of TikTok, Douyin and its other apps and built them as shared capabilities. What this says about how large companies, including non-tech groups, should organise for AI: vision first, data and platforms central, innovation empowered but connected."
pubDate: 2026-12-28
pillar: ai-transformation
tags: [AI transformation, organisational design, ByteDance, TikTok, operating model, capability platform, preliminary study]
image: /images/capability-platform-en.jpg
translationKey: capability-platforms-bytedance-reorganisation
video: "https://www.youtube.com/watch?v=BNmPZ8-WfzI"
videoTitle: "AI transformation: step one isn't buying tools. What ByteDance's reorganisation shows"
related: [moving-the-channel-working-paper, ai-six-percent-what-they-do-right]
faq:
  - q: "What did ByteDance change in its December 2026 reorganisation?"
    a: "On 8 December 2026 ByteDance merged the product strategy, engineering and algorithm teams of Douyin, TikTok, Toutiao, Tomato Novel and Hongguo Short Drama across businesses, while keeping the business lines relatively independent. CEO Liang Rubo also took direct charge of the Seed large-model department."
  - q: "Why are large companies centralising AI, data and platforms?"
    a: "AI turns models, data and compute into shared infrastructure that every business line depends on. Building them separately in each unit duplicates investment and splits scarce talent, so companies are pulling these capabilities up to company level and letting business lines build on top of them."
  - q: "What should non-tech companies take from ByteDance’s reorganisation?"
    a: "Not the idea that the CEO should run a model lab, but the layering: re-map core capabilities, centralise data and platforms, keep innovation close to the business but connected across units, and start from a clear leadership vision of where the business is going."
sources:
  - name: "Beijing Daily (京报网): ByteDance reorganisation, 8 Dec 2026"
    url: "https://news.bjd.com.cn/2026/12/08/12059861.shtml"
  - name: "iFeng Tech (凤凰网科技): ByteDance all-hands letter on reorganisation"
    url: "https://tech.ifeng.com/c/8yh4dXNiOGA"
  - name: "Huxiu (虎嗅): AI is changing the organisational logic of big tech"
    url: "https://www.huxiu.com/article/4912019.html"
  - name: "36Kr: ByteDance undergoes massive organisational overhaul"
    url: "https://eu.36kr.com/en/p/4104383594759937"
  - name: "Chip Dispatch: ByteDance dismantles its business lines, citing Apple and TSMC"
    url: "https://chipdispatch.com/articles/bytedance-dismantles-its-business-lines-citing-apple-and-tsmc"
  - name: "Microsoft: Introducing CoreAI – Platform and Tools"
    url: "https://blogs.microsoft.com/blog/2025/01/13/introducing-core-ai-platform-and-tools/"
  - name: "Siemens: strategy and ONE Tech Company"
    url: "https://www.siemens.com/global/en/home/company/about/strategy/overview.html"
  - name: "McKinsey: The state of AI in 2026, August 2026"
    url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai"
  - name: "McKinsey: The state of AI, March 2025"
    url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-how-organizations-are-rewiring-to-capture-value"
  - name: "BCG: The formula for agentic AI value (10-20-70)"
    url: "https://www.bcg.com/publications/2026/the-formula-for-agentic-ai-value"
  - name: "Gartner: Operating model alignment is the key to driving AI value"
    url: "https://www.gartner.com/en/articles/operating-model-alignment-driving-ai-value"
---

**Preliminary study · December 2026**\
Tao Ma · Älmhult, Sweden

*This is a first, exploratory study. It uses ByteDance’s December 2026 reorganisation as an entry point and combines public reporting, consulting research and my own observations from inside large multinational companies. Every fact is sourced. What is not yet verified, and what a fuller study would need, is listed at the end.*

---

## Summary

AI is pushing large companies from *building technology around business units* to *building the business around core capabilities*. On 8 December 2026, ByteDance, the parent company of TikTok and Douyin, merged the product strategy, engineering and algorithm teams of its information-platform apps across businesses, and its CEO took direct charge of the large-model department. It is the clearest example so far of a wider pattern.

- **What happened:** business lines stay relatively independent, but product, engineering, algorithms, models, data and compute become company-level shared capabilities.
- **It is not an isolated case:** Alibaba, Tencent, Microsoft and Google on the tech side, and Siemens, the IKEA groups, Volvo Cars and Tetra Pak on the industrial and retail side, all made moves in the same direction in 2025–2026.
- **The logic:** AI turns models, data and platforms into shared infrastructure. Building them separately in each unit means paying twice and competing for the same talent.
- **My argument for non-tech companies:** data and platforms should be centralised; innovation should be relatively empowered, but connected across units. What decides success is a strong leadership vision, and under it, business direction and integration, the way technology and business are joined, and a culture that keeps up.

## 1 ByteDance: from business units back to a functional organisation

According to its all-hands letter, reported by several Chinese outlets on 8 December 2026, ByteDance reorganised its information-platform business (Douyin, TikTok, Toutiao, Tomato Novel and Hongguo Short Drama) along functions rather than products ([Beijing Daily](https://news.bjd.com.cn/2026/12/08/12059861.shtml), [iFeng Tech](https://tech.ifeng.com/c/8yh4dXNiOGA)):

| Function | Scope | Lead |
|---|---|---|
| Product strategy (new) | Business planning across the information-platform products | Zhi Ying |
| Engineering R&D | R&D and engineering architecture across those businesses | Liang Yuming |
| Algorithms | Algorithm teams across those businesses | Liu Zuotao |
| Seed large models | ByteDance’s foundation-model unit | CEO Liang Rubo |
| Creativity Service Platform | Enterprise AI sales (Volcano Engine + Feishu go-to-market) | Tan Dai, reporting to the CEO |

The business lines themselves keep running relatively independently. What moved is the ownership of *capabilities*. The step had been prepared: in 2025 scattered AI research teams were folded into Seed; in July 2026 Feishu’s product team joined Doubao and its go-to-market team merged with Volcano Engine’s; and in August 2026 data teams across the company were merged into one AI Data and Security department ([36Kr](https://eu.36kr.com/en/p/4104383594759937)).

The stated reasons are efficiency in “turning compute into intelligence”, and reusing technology and infrastructure across products to lower the marginal cost of each investment. The letter calls the functional organisation ByteDance’s founding model and the business-unit setup a compromise of the high-growth years, citing Apple and TSMC as functional organisations ([Chip Dispatch](https://chipdispatch.com/articles/bytedance-dismantles-its-business-lines-citing-apple-and-tsmc)). Analysts add a simpler reason: Douyin, CapCut, Jimeng and Doubao all depend on the same video understanding, multimodal models and compute, and frontier models need long, expensive investment that unit-level profit targets would discourage ([Huxiu](https://www.huxiu.com/article/4912019.html)).

**In one sentence:** ByteDance did not break up its businesses. It pulled the capabilities out of them, built those centrally, and let every business build on top.

## 2 Not an isolated case

### Tech companies

| Company | When | What changed |
|---|---|---|
| [Alibaba](https://www.tmtpost.com/8111873.html) | Aug 2025 – Aug 2026 | Ended the “1+6+N” split; created a technology committee, a Tongyi large-model unit and a Token Foundry unit run by the CEO; finally merged e-commerce, cloud and chips, and AI models and applications into a few large segments |
| [Tencent](https://www.yicai.com/news/103097489.html) | Mar and Jul 2026 | Closed its ten-year-old AI Lab and moved staff into the Hunyuan large-model team; in July merged its multimodal and language-model units into one foundation-model department ([The Paper](https://www.thepaper.cn/newsDetail_forward_33657686)) |
| [Microsoft](https://blogs.microsoft.com/blog/2025/01/13/introducing-core-ai-platform-and-tools/) | Jan 2025 | Created CoreAI – Platform and Tools, combining the developer division, AI platform and parts of the CTO office |
| [Google](https://techcrunch.com/2025/01/09/google-folds-more-ai-teams-into-deepmind-to-accelerate-the-research-to-developer-pipeline) | 2023 – Jan 2025 | Merged Brain and DeepMind; moved the Gemini app team (Oct 2024) and then AI Studio and the Gemini API teams into Google DeepMind |

### European industrial and retail groups

| Company | When | What changed |
|---|---|---|
| [Siemens](https://www.siemens.com/global/en/home/company/about/strategy/overview.html) | From 2024 | “ONE Tech Company”: one data fabric, one technology fabric, one sales fabric; silos dismantled and core development driven centrally to avoid duplication ([MarketScreener](https://www.marketscreener.com/news/insider-siemens-poised-for-major-overhaul-si-and-di-units-to-be-disbanded-ce7e51d9da81fe20)) |
| [Ingka Group (IKEA retail)](https://www.ingka.com/?p=165145) | Mar 2026 | Simplified organisation focused on core retail; around 800 group-function roles may become redundant, while digital capabilities are strengthened |
| [Inter IKEA Group](https://finance.yahoo.com/economy/policy/articles/ikea-franchisor-cuts-850-jobs-090957145.html) | May 2026 | Around 850 roles cut worldwide because the group had become “too complex and too fragmented” |
| [Volvo Cars](https://www.volvocars.com/intl/media/press-releases/D1177979D7A4CB2A/) | Aug 2026 | Closing its Stockholm software, AI and digital hub (about 450 people) by March 2027 and concentrating in Gothenburg to cut complexity and speed up cross-functional work |
| [Tetra Pak](https://www.tetrapak.com/content/dam/tetrapak/publicweb/gb/en/mima-2026-scale-award/MIMA_2026_Scale_award_press_release_FINAL.pdf) | 2025–2026 | Factory OS unifies equipment data across ages and suppliers into one AI-ready platform |
| [LEGO](https://news.bgov.com/artificial-intelligence/lego-ceo-rules-out-ai-designed-toys-as-record-growth-rolls-on) | 2026 | No major AI reorganisation visible; AI used for administrative and standardised work, not for designing toys |

The pattern is clear. Tech companies consolidate **models and compute** first. Industrial companies consolidate **data and platforms** first. Retail and consumer groups start with **simplification**. They are different stages of the same road.

## 3 The underlying logic: from SaaS-era units to AI-era capabilities

| | Business-unit / SaaS era | AI era |
|---|---|---|
| Role of technology | A tool for one business, bought as needed | Shared infrastructure every business depends on |
| Unit of organisation | Each business unit owns its product, R&D and IT | Business units keep customers and P&L; capabilities move to company level |
| Data | Scattered across systems and departments | One data foundation that AI can use directly |
| Systems | One toolset per department, stitched together | One platform plus shared AI and agent capabilities |
| Decision maker | Business-unit heads | The CEO takes direct charge of core capabilities |

Once data and capabilities are mapped clearly, a company’s AI agents and its own capabilities can be managed in one system, which makes the whole operation far more integrated.

![A three-layer model: business lines on top, a shared capability layer built centrally, a digital foundation underneath, starting from re-mapping core capabilities](/images/capability-platform-en.jpg)

## 4 What large non-tech companies can learn

Companies such as IKEA, LEGO, Tetra Pak or Volvo Cars do not need to train their own frontier models. What they can borrow is the layering, not “the CEO runs the model lab”. Four steps follow from the cases:

1. **Re-map core capabilities.** List what the company really does well, and where the same capability has been built several times over.
2. **Map the digital systems behind them.** For each capability, trace the data, systems and tools, and find the fragmentation.
3. **Decide what moves to the centre.** Shared, expensive, highly reusable capabilities (data, platforms, models and agents, engineering standards) go up; what must stay close to customers stays in the business.
4. **Reset governance.** Who sets priorities for shared capabilities, how costs are allocated, and how technical people are assessed. Unresolved, these three questions turn centralisation into infighting ([Huxiu](https://www.huxiu.com/article/4912019.html)).

## 5 My argument: what really decides success

From what I have seen inside large multinational companies, the core of reorganisation in a non-tech company is not technology but the business, and the direction of the business depends on leadership vision. The layers have an order:

**Vision → business direction and integration → how technology and business are joined → a culture that fits.**

### 5.1 It starts with vision

What decides success is whether leaders truly have strategic judgement: a precise reading of the times and of their own industry, turned into a strong vision that fits the company’s direction. Without it, even a well-designed reorganisation only redraws the org chart. When ByteDance’s and Alibaba’s CEOs took direct charge of their model units, they were putting vision and resource allocation in the same hands.

### 5.2 Under the vision: business direction and integration

- **Duplicated functions are everywhere.** The same kind of function appears again and again across departments and levels.
- **Data and platforms should be centralised.** Built once for the whole company, reused by every business.
- **Innovation should be empowered, but empowerment is not dispersion.** Innovation teams should stay close to the business and explore on their own, but belong to one unit and be connected horizontally. They do not need to work closely together, but they need enough integration to avoid duplicated exploration.
- **Strategic judgement comes first.** Which direction deserves more investment, what to scale back, what to emphasise: these choices matter more than any system integration.
- **The biggest pain point is a fragmented business.** In a matrix organisation with strong silos, the hard part is getting departments onto one strategic direction and making duplicated functions work together.

### 5.3 The wall between technology and business: a bridge or a handshake?

Between the teams that build AI, data and platforms and the teams that run the business, there is usually a wall. Companies have tried many ways to connect the two sides. How cleverly this wall is handled decides much of a company’s future efficiency and cost of survival.

| Model | Typical form | Strength | Risk |
|---|---|---|---|
| **Bridge** | A dedicated layer in between: an AI centre of excellence, business partners, product owners as “translators” | Clear roles, consistent technical standards | The bridge becomes a new wall; information passes through layers; speed drops |
| **Handshake** | Business and technology form joint teams with shared goals and metrics; technologists embedded in the business | Fast feedback, solutions close to the work | Depends on people and culture; hard to scale; standards fragment |

This comparison is my analytical framework, not a description of any one company. ByteDance’s setup is closer to a hybrid: capabilities centralised, businesses independent. Whether that hybrid suits non-tech companies is one of the questions a fuller study should examine.

### 5.4 Culture has to evolve too

In a turning point like this, culture itself has to keep pace: adapting, innovating and evolving quickly. An org chart can change overnight; culture takes longer. If culture does not follow, the new structure drifts back to the old ways of working.

## 6 What the research says

Each part of the argument finds support in published research from McKinsey, BCG, Gartner and MIT. Their shared conclusion: AI value is mainly an organisational problem, not a technical one.

| Argument | Evidence | Source |
|---|---|---|
| Vision and leadership come first | About 6% of respondents are AI high performers, who attribute at least 5% of EBIT to AI; they are twice as likely as others to say their senior leaders demonstrate commitment to AI initiatives | [McKinsey, 2026](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai) |
| Business direction first | AI leaders focus on a few big bets and on core business processes; transformation should be business-led | [BCG, 2024](https://web-assets.bcg.com/a5/37/be4ddf26420e95aa7107a35aae8d/bcg-wheres-the-value-in-ai.pdf); [BCG, 2025](https://www.bcg.com/publications/2025/agents-accelerate-next-wave-of-ai-value-creation) |
| Redesign the work, not just add tools | Nearly three-quarters of AI high performers have fundamentally redesigned workflows, compared with one-quarter of other respondents | [McKinsey, 2026](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai) |
| Central data and platforms; empowered but connected innovation | Large companies tend to centralise risk and data governance and use hybrid models for tech talent and adoption; Gartner names centres of excellence, communities of practice and platform teams as the three key structures | [McKinsey, 2025](https://www.mckinsey.com/~/media/mckinsey/business%20functions/quantumblack/our%20insights/the%20state%20of%20ai/2025/the-state-of-ai-how-organizations-are-rewiring-to-capture-value_final.pdf); [Gartner, 2026](https://www.gartner.com/en/documents/7352330) |
| The wall decides efficiency | “AI value is an operating model challenge, not a technology challenge”; MIT found about 95% of enterprise gen-AI pilots show no measurable P&L impact, partly due to misalignment with day-to-day operations | [Gartner](https://www.gartner.com/en/articles/operating-model-alignment-driving-ai-value); [MIT NANDA, 2025](https://campustechnology.com/articles/2025/08/26/mit-report-most-organizations-see-no-business-return-on-gen-ai-investments.aspx) |
| People and culture are the bulk | BCG’s 10-20-70 rule: 10% algorithms, 20% technology and data, 70% people, organisation and processes | [BCG, 2026](https://www.bcg.com/publications/2026/the-formula-for-agentic-ai-value) |

These are mostly self-reported surveys: they show correlation, not causation.

## 7 Risks and counter-arguments

- **Priorities, cost allocation and evaluation.** When several businesses need the same engineers, who goes first? How are shared costs split? How are technical staff assessed? Left unresolved, centralisation breeds friction ([Huxiu](https://www.huxiu.com/article/4912019.html)).
- **Too much power in one place.** A CEO who is both referee of company resources and captain of the model team carries a built-in conflict; some analysts think the real motive is control over compute ([Chip Dispatch](https://chipdispatch.com/articles/bytedance-dismantles-its-business-lines-citing-apple-and-tsmc)).
- **Reorganising too often.** Alibaba created a Tongyi large-model unit in April 2026 and merged it into Token Foundry two months later. Frequent change drains trust and energy.
- **Talent loss.** ByteDance’s commercial gen-AI unit lost all three core leaders within four months ([36Kr](https://eu.36kr.com/en/p/4046842478171782)).
- **Non-tech companies cannot copy it.** Pulling “the AI department” up to headquarters can cut it off from the business. Central platforms and data with distributed, connected innovation fits better.
- **The human cost.** Simplification often means redundancies. Protecting culture and trust through change matters even more in traditional companies than in tech.

## 8 FAQ

**What did ByteDance change in its December 2026 reorganisation?**
On 8 December 2026 ByteDance merged the product strategy, engineering and algorithm teams of Douyin, TikTok, Toutiao, Tomato Novel and Hongguo Short Drama across businesses, while keeping the business lines relatively independent. CEO Liang Rubo also took direct charge of the Seed large-model department.

**Why are large companies centralising AI, data and platforms?**
AI turns models, data and compute into shared infrastructure that every business line depends on. Building them separately in each unit duplicates investment and splits scarce talent, so companies are pulling these capabilities up to company level and letting business lines build on top of them.

**What should non-tech companies take from ByteDance’s reorganisation?**
Not the idea that the CEO should run a model lab, but the layering: re-map core capabilities, centralise data and platforms, keep innovation close to the business but connected across units, and start from a clear leadership vision of where the business is going.

---

## P.S. Limitations and next steps

This study is a foundation for a fuller paper, which I hope to write when there is an opportunity.

**Confirmed:** the content, leaders and reporting lines of ByteDance’s 8 December 2026 reorganisation, cross-checked across several outlets; the Alibaba, Tencent, Microsoft and Google changes, based on company announcements or mainstream reporting; the Siemens, Ingka, Inter IKEA, Volvo Cars, Tetra Pak and LEGO moves, based on company sites and press releases; the consulting evidence, from published reports or abstracts.

**Not yet confirmed:** ByteDance’s internal letter has not been published, so details come from media accounts; reports that Meta restructured its AI organisation four times in 2025 and that Amazon merged its AGI, chip and quantum teams come from a secondary [36Kr overview](https://www.36kr.com/p/3844363177544194) and are not yet verified; public detail on AI organisation at IKEA, LEGO, Tetra Pak and Volvo is limited; and the bridge-or-handshake framework has not been tested empirically.

**What a fuller study would add:**

1. A review of peer-reviewed literature: dynamic capabilities, centralisation and decentralisation in organisation design, platform organisations, and collaboration in matrix organisations.
2. Interviews with executives, AI and digital leaders and business heads in large companies, to test the arguments above.
3. Case assessments of a few companies before and after reorganisation: efficiency, duplicated functions and AI results.
4. Follow-up on ByteDance 12–24 months on: did it work, and did it swing back towards dispersion?

These directions could also form the basis of a doctoral research plan. Comments and conversations are very welcome.
