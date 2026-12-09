import dagre from '@dagrejs/dagre';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const read = path => readFile(new URL(path, import.meta.url), 'utf8');
const fontPackage = './node_modules/@fontsource-variable/noto-sans-sc/';
const [sceneSource, paletteCss, sceneCss, timelineSource, gsapSource, playbackSource, fontIndex, fontLicense] =
  await Promise.all([
    read('./scene.json'),
    read('../../assets/video-palettes.css'),
    read('./scene.css'),
    read('../../assets/svg-module-timeline.js'),
    read('./node_modules/gsap/dist/gsap.min.js'),
    read('./playback.js'),
    read(fontPackage + 'index.css'),
    read(fontPackage + 'LICENSE'),
  ]);

const scene = JSON.parse(sceneSource);
const width = 1280;
const height = 720;
const nodeWidth = 206;
const nodeHeight = 72;
const graph = new dagre.graphlib.Graph()
  .setGraph({ rankdir: 'LR', ranksep: 64, nodesep: 21, marginx: 0, marginy: 0 })
  .setDefaultEdgeLabel(() => ({}));

for (const node of scene.nodes) {
  graph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
}
for (const { from, to } of scene.edges) graph.setEdge(from, to);
dagre.layout(graph);

const graphWidth = graph.graph().width;
const graphHeight = graph.graph().height;
if (graphWidth > width - 128 || graphHeight > 355) {
  throw new Error('The diagram exceeds the available frame. Adjust layout before building.');
}

const escape = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const script = value => value.replace(/<\/script/gi, '<\\/script');
const selectedPalette = '[data-video-palette="' + scene.palette + '"]';
if (!paletteCss.includes(selectedPalette)) throw new Error('Unknown palette: ' + scene.palette);

async function embedFont(copy) {
  const codepoints = [...new Set(copy)].map(character => character.codePointAt(0));
  const faces = fontIndex.match(/@font-face\s*\{[^}]+\}/g);
  const usedFaces = faces.filter(face => {
    const ranges = face.match(/unicode-range:\s*([^;]+)/)[1].split(',');
    return ranges.some(range => {
      const [start, end = start] = range.trim().slice(2).split('-').map(hex => Number.parseInt(hex, 16));
      return codepoints.some(point => point >= start && point <= end);
    });
  });
  const embedded = await Promise.all(usedFaces.map(async face => {
    const path = face.match(/url\(([^)]+)\)/)[1];
    const binary = await readFile(new URL(fontPackage + path, import.meta.url));
    return face.replace(path, 'data:font/woff2;base64,' + binary.toString('base64')).replace(/\n\s*/g, ' ');
  }));
  return embedded.join('\n');
}

for (const lang of ['zh', 'en']) {
  const local = text => escape(text[lang]);
  const copy = [scene.title, scene.kicker, scene.note,
    ...scene.nodes.flatMap(node => [node.label, node.detail]),
    ...scene.chapters.map(chapter => chapter.caption)];
  const fontCss = await embedFont(copy.map(text => text[lang]).join(''));
  const chapters = scene.chapters.map(({ at, caption }) => ({ at, caption: caption[lang] }));
  const paths = scene.edges.map(({ from, to, pulse }, i) => {
    const points = graph.edge(from, to).points
      .map(({ x, y }) => x.toFixed(2) + ' ' + y.toFixed(2));
    return '<path class="edge" id="edge-' + i + '" d="M' + points.join(' L') +
      '" marker-end="url(#arrow)"/>' +
      '<path class="edge-tip" id="tip-' + i + '" d="M0 0 L-9 -4 L-9 4 Z" opacity="0"/>' +
      (pulse ? '<circle class="pulse" id="pulse-' + i + '" r="6" opacity="0"/>' : '');
  }).join('\n');

  const cards = scene.nodes.map(node => {
    const { x, y } = graph.node(node.id);
    return `
      <g transform="translate(${x} ${y})">
        <g id="${escape(node.id)}" class="node node-${escape(node.kind)}">
          <rect x="-${nodeWidth / 2}" y="-${nodeHeight / 2}" width="${nodeWidth}" height="${nodeHeight}" rx="9"/>
          <text class="node-name" text-anchor="middle" y="-3">${local(node.label)}</text>
          <text class="node-detail" text-anchor="middle" y="20">${local(node.detail)}</text>
        </g>
      </g>`;
  }).join('\n');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"
  viewBox="0 0 ${width} ${height}" data-video-palette="${escape(scene.palette)}"
  role="img" aria-labelledby="figure-title" xml:lang="${lang}">
  <title id="figure-title">${local(scene.title)}</title>
  <metadata>${escape(fontLicense).replace(/\n/g, '&#10;')}</metadata>
  <style><![CDATA[${fontCss}\n${paletteCss}\n${sceneCss}]]></style>
  <defs>
    <marker id="arrow" viewBox="0 0 9 8" refX="9" refY="4" markerWidth="9" markerHeight="8" orient="auto" markerUnits="userSpaceOnUse">
      <path class="edge-tip" d="M9 4 L0 0 L0 8 Z"/>
    </marker>
  </defs>
  <rect width="${width}" height="${height}" fill="var(--video-bg)"/>
  <text class="kicker" x="72" y="87">${local(scene.kicker)}</text>
  <text class="heading" x="72" y="155">${local(scene.title)}</text>
  <text class="note" x="74" y="202">${local(scene.note)}</text>
  <g transform="translate(${(width - graphWidth) / 2} ${365 - graphHeight / 2})">
    ${paths}
    ${cards}
  </g>
  <line class="caption-rule" x1="72" x2="1208" y1="543" y2="543"/>
  <text id="caption" class="caption" x="72" y="592">${escape(chapters.at(-1).caption)}</text>
</svg>`;

  const json = JSON.stringify({ duration: scene.duration, nodes: scene.nodes, edges: scene.edges, chapters })
    .replace(/</g, '\\u003c');
  const composition = `<main data-composition-id="${escape(scene.id)}" data-start="0" data-width="${width}" data-height="${height}">${svg.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')}</main>`;
  const runner = `<script id="scene-data" type="application/json">${json}</script>
<script>${script(gsapSource)}</script>
<script>${script(timelineSource)}</script>
<script>${script(playbackSource)}</script>`;

  const text = lang === 'zh'
    ? { play: '播放', pause: '暂停', seek: '播放进度' }
    : { play: 'Play', pause: 'Pause', seek: 'Playback position' };
  const controls = `<section class="controls" aria-label="${text.seek}">
  <button id="play" data-play="${text.play}" data-pause="${text.pause}">${text.play}</button>
  <input id="seek" type="range" min="0" max="${scene.duration}" step="0.01" value="0" aria-label="${text.seek}">
  <output id="time" for="seek"></output>
  <nav aria-label="${text.seek}">${scene.chapters.map(chapter =>
    '<button data-at="' + chapter.at + '">' + local(chapter.label) + '</button>').join('')}</nav>
</section>`;

  const page = withControls => `<!doctype html>
<html lang="${lang === 'zh' ? 'zh-CN' : 'en'}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${local(scene.title)}</title>
<style>
  * { box-sizing: border-box; }
  ${withControls ? `body { margin: 0 auto; width: min(100%, ${width}px); background: #fff; color: #202428; font: 15px system-ui, sans-serif; }
  main { aspect-ratio: 16 / 9; }
  .controls { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; padding: 16px; border-top: 1px solid #ddd; }
  .controls input { flex: 1 1 200px; }
  .controls nav { display: flex; flex-wrap: wrap; gap: 8px; width: 100%; }
  .controls button { font: inherit; background: #fff; border: 1px solid #858b93; border-radius: 5px; padding: 5px 10px; cursor: pointer; }`
    : `body { margin: 0; } main { width: ${width}px; height: ${height}px; overflow: hidden; }`}
</style></head><body>
${composition}
${withControls ? controls : ''}
${runner}
</body></html>\n`;

  const directory = new URL('./dist/' + lang + '/', import.meta.url);
  await mkdir(directory, { recursive: true });
  await Promise.all([
    writeFile(new URL('index.html', directory), page(false)),
    writeFile(new URL('../yumeng-' + lang + '.html', directory), page(true)),
    writeFile(new URL('../yumeng-' + lang + '.svg', directory), svg + '\n'),
  ]);
}
