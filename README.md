# YuMeng-productvideo

**design for design**

> 语言是世界对我们的开场白，视觉是我们回馈的第一眼
>
> Language is the world’s opening line to us. Visuals are our first glance in return.

[中文](#中文) · [English](#english) · [YuMeng-NeubrutalismVideo](#yumeng-neubrutalismvideo)

## 运行示例 / Runnable demo

用同一份配置生成 14 秒中英文图解短片，展示专家分支和信号汇聚。Dagre 负责排版，HyperFrames 导出 MP4。示例也生成可断网打开的 HTML 和可编辑 SVG。

Build a 14-second technical explainer in Chinese or English from one scene file. Dagre lays out the diagram, and HyperFrames renders MP4. The demo also builds an offline HTML preview and an editable SVG.

[运行与改稿 / Run and customize](examples/technical-explainer/README.md)

## YuMeng-NeubrutalismVideo

新野兽派产品短片与行业案例。附可编辑 Remotion 母版、配色与动效规范。  
Neubrutalist product and case-study videos, with an editable Remotion composition, palette, and motion rules.

[技能说明 / Skill](<YuMeng-NeubrutalismVideo/SKILL.md>) · [图片案例 / Image examples](<YuMeng-NeubrutalismVideo/references/examples.md>)

| 高校 MaaS · 中文 | Campus MaaS · English |
| --- | --- |
| <img src="YuMeng-NeubrutalismVideo/assets/campus-maas-zh.jpg" width="240" alt="高校 MaaS 中文三层架构案例"> | <img src="YuMeng-NeubrutalismVideo/assets/campus-maas-en.jpg" width="240" alt="Campus MaaS three-layer architecture in English"> |

## 中文

**论文讲解短片动效**是一个 Agent Skill，用于把论文插图、技术架构图和流程图重绘成可编辑的 SVG 模块，并按图中的逻辑关系生成讲解动画。从一张图、一篇文章或一份产品材料出发，可以让观众看到每一步如何发生，以及它和下一步有什么关系。

### 适用场景

| 场景 | 可以怎么用 |
|---|---|
| **文章插图动效** | 将静态流程图、架构图或实验图拆成独立模块。在讲到每一步时，再画出对应箭头、揭示对比结果或让整组元素重新排布。 |
| **文章解读** | 从论文或技术文章中选出关键图，按「问题、方法、结果」安排镜头。用局部聚焦、短字幕和停留时间帮助读者看懂机制，再回到全图。 |
| **产品介绍** | 把产品架构、功能关系或用户流程变成演示。先呈现用户输入，再沿路径展示各模块如何协作，最后展示实际输出。 |

### 这个 Skill 能做什么

- 将卡片、标题、箭头、坐标轴和数据系列拆成可独立控制的图层。
- 让分支沿线展开，让信号点沿路径汇聚，并用整组位移给后续模块让位。
- 逐点绘制观测曲线，再揭示预测区间，保留原图的数据口径和图例。
- 用同一条时间轴支持离线 HTML 预览、章节跳转以及按需导出 MP4。

### 默认制作方式

先查原论文、架构图及一手工程资料，核对模块与箭头，再定脚本和分镜。成片统一使用苹方，右上角和底部保留留白。嵌套模块按语义在虚线分组或加粗外框之间选择。[查看视频设计范式](references/video-design-pattern.md) · [五套配色提示词与固定色标](references/video-color-palettes.md)

### 制作示例 · MiniMax-M4 技术报告图 2

在这条早期 34 秒演示中，底座先组装并归位，领域专家随分支逐个出现，信号点沿路径汇入多教师蒸馏模块。主流程随后向左让位，右侧逐点绘出已经观测到的结果，再揭示预测虚线和阴影。

![MiniMax-M4 动效：专家分支展开并汇入 MOPD](assets/showcase-module-animation.gif)

| 00:12 · 分支展开 | 00:17 · 专家汇聚 | 00:32 · 结果曲线 |
| --- | --- | --- |
| ![分支展开](assets/showcase-01-branch-expansion.png) | ![专家汇聚](assets/showcase-02-expert-convergence.png) | ![结果曲线](assets/showcase-03-scaling-results.png) |

### 使用方式

将整个仓库目录作为一个 Skill 导入支持 `SKILL.md` 的客户端，保留子目录结构。使用时，附上论文原图、截图、文章 PDF 或产品材料。

> 用 `$animate-academic-explainers` 把这张图按模块拆开重绘。沿箭头逐步展开分支与汇聚，最后停在完整结构上。请用中文讲解，并输出可离线播放的 HTML。

### 目录

| 文件 | 内容 |
|---|---|
| [SKILL.md](SKILL.md) | 核心流程、动效选择与验收 |
| [视频设计范式](references/video-design-pattern.md) | 苹方、留白、嵌套线框与镜头顺序 |
| [模块动画参考](references/modular-figure-animation.md) | 重绘方法、时间轴与分镜示例 |
| [短片动效参考](references/motion-reference.md) | 图形重排、矩阵揭示与转场节奏 |
| [SVG 时间轴](assets/svg-module-timeline.js) | 路径描边、箭头、信号点与入场辅助代码 |

## English

**YuMeng-productvideo** is an Agent Skill for turning figures from papers and articles, technical architecture diagrams, and product workflows into editable SVG animations. Each visual change follows the logic of the source, so viewers can see how one step leads to the next.

### Use cases

| Use case | What you can make |
|---|---|
| **Animated article figures** | Break a static workflow, architecture diagram, or experiment figure into modules. Draw arrows, reveal comparisons, and rearrange groups as the explanation progresses. |
| **Article and paper explainers** | Select the figures that tell the story from question to method to result. Use close-ups, short captions, and pauses to explain the mechanism before returning to the full figure. |
| **Product introductions** | Animate a product architecture, feature flow, or user journey. Show the user's input, how the modules work together, and what the product delivers. |

### What the Skill supports

- Build independently animated layers for cards, labels, arrows, axes, and data series.
- Draw branches in sequence, animate signals as they converge, and move whole groups to make room for the next part.
- Draw observed data point by point, then reveal projected ranges while preserving the source legend and data definitions.
- Use one timeline for offline HTML playback, chapter navigation, and optional MP4 export.

### Default production approach

Start with primary papers, architecture figures, and first-party technical sources. Verify modules and connections before storyboarding. Use PingFang throughout the video and keep the bottom edge and upper-right corner clear. Use a dashed grouping boundary or a heavier outer outline for nested modules, depending on the relationship. [See the video design pattern](references/video-design-pattern.md) · [Five color presets and fixed swatches](references/video-color-palettes.md).

### Example · MiniMax-M4 technical report, Figure 2

In this early 34-second demo, the foundation assembles and moves into place. Domain experts appear along their branches, and signals converge on the multi-teacher distillation module. The workflow shifts left to make room for the observed results, followed by a dashed projection and shaded range.

![MiniMax-M4 animation: expert branches expand and converge on MOPD](assets/showcase-module-animation.gif)

| 00:12 · Branch expansion | 00:17 · Expert convergence | 00:32 · Scaling results |
| --- | --- | --- |
| ![Branch expansion](assets/showcase-01-branch-expansion.png) | ![Expert convergence](assets/showcase-02-expert-convergence.png) | ![Scaling results](assets/showcase-03-scaling-results.png) |

### How to use it

Import the entire repository as a Skill in a client that supports `SKILL.md`, keeping the directory structure intact. Attach an original figure, screenshot, article PDF, or product material.

> Use `$animate-academic-explainers` to redraw this figure as separate SVG modules. Reveal the branches and convergence along the arrows, then pause on the complete diagram. Explain it in English and deliver an offline HTML animation.

### Repository contents

| File | Purpose |
|---|---|
| [SKILL.md](SKILL.md) | Core workflow, motion choices, and quality checks |
| [Video design pattern](references/video-design-pattern.md) | PingFang, whitespace, nested outlines, and scene sequence |
| [Modular figure animation](references/modular-figure-animation.md) | Redrawing workflow, timeline, and storyboard example |
| [Motion reference](references/motion-reference.md) | Layout changes, matrix reveals, and transition timing |
| [SVG timeline](assets/svg-module-timeline.js) | Helpers for strokes, arrowheads, moving signals, and reveals |
