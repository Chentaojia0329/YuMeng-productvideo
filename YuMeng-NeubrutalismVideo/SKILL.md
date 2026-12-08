---
name: yumeng-neubrutalism-video
description: Create or revise 2D product explainers, B2B case-study videos, animated UI, and architecture walkthroughs in the YuMeng Neubrutalism style. Use for requests naming YuMeng-NeubrutalismVideo, 新野兽派视频, or the HarmonyCloud campus MaaS look, with bilingual visual examples and an editable Remotion reference.
---

# YuMeng-NeubrutalismVideo

## 中文

1. 读取本次产品材料，明确观众、真实使用流程、产品能力与可证实结果。沿用已确定的画幅、语言和时长。无其他要求时，以竖屏 1080 × 1920、30 fps 和当前对话语言制作。
2. 用[视觉系统](references/visual-system.md)和[样式参数](assets/style-tokens.json)锁定米白点阵、粗黑框、方角和实色硬阴影。用电光蓝串起流程，亮黄、粉色和荧光绿区分角色或强调动作。先以[中英文图片案例](references/examples.md)核对标题、主图和字幕位置。
3. 按「使用场景 → 产品机制 → 真实案例 → 可证实结果」选镜头。依据新产品重新设计节点和箭头，保留输入、动作和输出的因果。匿名案例保持匿名，示意人数和资源数保持示意口径。
4. 将[可编辑 Remotion 母版](assets/example-composition.tsx)复制到新项目，替换旧案例、旁白、字幕时间、章节及 composition ID。用逐帧弹簧、连线绘制和荧光绿斜切转场组织节奏。母版使用内联样式，调整色值时保持与参数表一致，或在新项目导入参数表。
5. 根据[渲染说明](references/rendering.md)导出。旁白与音轨遵循当前任务授权，字幕按实际音频同步。核对首帧、转场、信息最密一帧和落版，检查字体、裁切、音视频流和时长。按任务交付 MP4、SRT、封面或可编辑源码。

## English

1. Read the product material. Identify the audience, actual workflow, documented capabilities, and supported outcomes. Use the requested language, aspect ratio, and duration. Where unspecified, use 1080 × 1920 at 30 fps and the language of the conversation.
2. Apply the [visual system](references/visual-system.md) and [tokens](assets/style-tokens.json). Use a warm dotted canvas, heavy black outlines, square corners, and hard shadows. Use electric blue for the workflow and yellow, pink, or lime for role and action cues. Match text and diagram placement against the [Chinese and English image examples](references/examples.md).
3. Sequence scenes around the use case, product mechanism, deployment example, and evidenced outcome. Rebuild nodes and connectors for the new workflow. Keep example quantities illustrative and respect source anonymity.
4. Copy the [editable Remotion reference](assets/example-composition.tsx) into the new project. Replace the original copy, narration, captions, chapter timing, and composition ID. Use deterministic springs, progressive connector draws, and a lime diagonal wipe. Keep inline styles and the token file aligned, or import the tokens in the new project.
5. Follow the [rendering reference](references/rendering.md). Use authorized audio and align captions to the actual voice track. Inspect representative frames, type, clipping, duration, and audio/video streams. Deliver MP4, SRT, a cover, or editable source as requested.
