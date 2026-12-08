# Animate Academic Explainers

**论文讲解短片动效**是一个 Agent Skill，用于把论文插图、技术架构图和流程图重绘成可编辑的 SVG 模块，并按图中的逻辑关系生成讲解动画。

## 这个 Skill 能做什么

- 将卡片、标题、箭头、坐标轴和数据系列拆成可独立控制的图层。
- 让分支沿线展开，让信号点沿路径汇聚，并用整组位移给后续模块让位。
- 逐点绘制观测曲线，再揭示预测区间，保留原图的数据口径和图例。
- 用同一条时间轴支持离线 HTML 预览、章节跳转以及按需导出 MP4。

## 使用方式

将整个仓库目录作为一个 Skill 导入支持 `SKILL.md` 的客户端，保留子目录结构。使用时，附上论文原图、截图或 PDF。

> 用 `$animate-academic-explainers` 把这张图按模块拆开重绘。沿箭头逐步展开分支与汇聚，最后停在完整结构上。请输出可离线播放的 HTML。

## 目录

| 文件 | 内容 |
|---|---|
| [SKILL.md](SKILL.md) | 核心流程、动效选择与验收 |
| [模块动画参考](references/modular-figure-animation.md) | 重绘方法、时间轴与分镜示例 |
| [短片动效参考](references/motion-reference.md) | 图形重排、矩阵揭示与转场节奏 |
| [SVG 时间轴](assets/svg-module-timeline.js) | 路径描边、箭头、信号点与入场辅助代码 |
