# Remotion 渲染 / Rendering

可编辑母版位于 [example-composition.tsx](../assets/example-composition.tsx)。注册的 `CampusMaaSSample` 为 1080 × 1920、30 fps、1050 帧（35 秒）。图形为内联 SVG，字幕为内联时间码。示例 composition 未内嵌音轨。

The [editable composition](../assets/example-composition.tsx) registers `CampusMaaSSample` at 1080 × 1920, 30 fps and 1,050 frames (35 seconds). It contains inline SVG and timed caption data. Supply an audio track when the brief requires one.

1. 在已有 Remotion 工程中复制 TSX。检查 React、Remotion、浏览器和 FFmpeg 可用性。更新 composition ID、总帧数、章节切点与音轨。  
   Copy the TSX into an existing Remotion project. Check React, Remotion, browser, and FFmpeg availability. Set a new composition ID, frame count, chapter timings, and audio if required.
2. 用标准 Remotion 导出。遇到编码器兼容问题时，由 `@remotion/bundler` 打包，`@remotion/renderer` 逐帧输出 PNG，再用 FFmpeg 编码 H.264、yuv420p、CRF 18，按需混入 AAC 48 kHz 音轨并启用 faststart。  
   Use standard Remotion export. For encoder compatibility issues, bundle with `@remotion/bundler`, render a PNG sequence with `@remotion/renderer`, then encode H.264 with yuv420p, CRF 18, optionally an AAC 48 kHz track, and faststart.
3. 抽取各镜头与转场样帧，核对中文与英文断行、字幕安全区、实际帧率和时长。复核音轨与字幕对齐、削波和配乐相对音量。  
   Inspect frames across scenes and transitions for line breaks, safe areas, frame rate, and duration. Check caption sync, clipping, and narration-to-music balance when audio is present.
