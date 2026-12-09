# 可运行示例 / Runnable technical explainer

用同一份场景配置生成中英文版本，演示共享底座、专家分支、教学信号汇聚和学生模型落点。Dagre 计算图的布局，仓库自带的 SVG 时间轴和 GSAP 控制动效，HyperFrames 逐帧输出 MP4。

One scene file produces Chinese and English versions of an explainer showing the shared base, expert branches, signal convergence, and student model. Dagre computes the layout. The repository's SVG timeline and GSAP animate it, and HyperFrames renders the frames to MP4.

## 运行 / Run

需要 Node.js 22.19+。MP4 渲染另需 Chrome 或 Chromium、FFmpeg 和 FFprobe。依赖安装完成后，生成的预览可断网直接打开。

Requires Node.js 22.19+. MP4 rendering also needs Chrome or Chromium, FFmpeg, and FFprobe. Once built, the preview opens directly in a browser while offline.

```sh
cd examples/technical-explainer
npm ci
npm run build
npm run check
npm run render
npm run render:en
```

| 产物 / Output | 中文 / Chinese | English |
| --- | --- | --- |
| 离线互动预览 / Offline preview | `dist/yumeng-zh.html` | `dist/yumeng-en.html` |
| 可编辑终帧 / Editable final SVG | `dist/yumeng-zh.svg` | `dist/yumeng-en.svg` |
| MP4 · 1280 × 720 · 30 fps | `dist/yumeng-zh.mp4` | `dist/yumeng-en.mp4` |

`npm run preview` 会在 HyperFrames Studio 打开中文构图。若系统浏览器未被发现，可运行 `npx hyperframes browser ensure`，或将 `HYPERFRAMES_BROWSER_PATH` 指向已安装的 Chrome 或 Chromium。

`npm run preview` opens the Chinese composition in HyperFrames Studio. If the browser cannot be found, run `npx hyperframes browser ensure` or set `HYPERFRAMES_BROWSER_PATH` to an installed Chrome or Chromium executable.

## 换内容 / Customize

1. 在 [scene.json](scene.json) 中编辑中英文标题、节点、连线和分段字幕。节点的 `reveal`、连线的 `draw` 和可选的 `pulse` 使用秒。
2. 用 `palette` 选择仓库现有配色，或编辑 [scene.css](scene.css) 调整字体层级、卡片和连线。
3. 重建并检查两种语言的断行，然后重新导出。预览里的播放和章节按钮位于视频画布之外。

1. Edit bilingual titles, nodes, edges, and chapter captions in [scene.json](scene.json). Node `reveal`, edge `draw`, and optional `pulse` timings use seconds.
2. Pick a repository palette using `palette`, or edit [scene.css](scene.css) to adjust type, cards, and connectors.
3. Rebuild and review both languages before rendering again. Playback and chapter controls sit outside the video frame.

内容为机制示意，专家 A、B、C 是示意标签。参考 [MiniMax-M4 技术报告图 2](https://github.com/MiniMax-AI/MiniMax-M4/blob/main/docs/MiniMax_M4_Technical_Report.pdf)。示例使用嵌入式 Noto Sans SC，字体许可随生成的 SVG 和 HTML 保留。时间轴提供画面和字幕，成片为静音。

Expert A, B, and C are illustrative labels. The diagram is based on [Figure 2 of the MiniMax-M4 technical report](https://github.com/MiniMax-AI/MiniMax-M4/blob/main/docs/MiniMax_M4_Technical_Report.pdf). The generated SVG and HTML embed Noto Sans SC and carry its font license. The video contains visuals and captions and is silent.
