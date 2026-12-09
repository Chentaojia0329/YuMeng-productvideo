const stage = document.querySelector('[data-composition-id]');
const scene = JSON.parse(document.getElementById('scene-data').textContent);
const select = id => document.getElementById(id);
const moduleTimeline = createSvgModuleTimeline();

for (const node of scene.nodes) {
  moduleTimeline.reveal(select(node.id), ...node.reveal);
}

for (const [index, edge] of scene.edges.entries()) {
  const path = select('edge-' + index);
  path.removeAttribute('marker-end');
  moduleTimeline.trace(path, {
    start: edge.draw[0],
    end: edge.draw[1],
    tip: select('tip-' + index),
    ...(edge.pulse && {
      pulse: select('pulse-' + index),
      pulseStart: edge.pulse[0],
      pulseEnd: edge.pulse[1],
    }),
  });
}

const caption = select('caption');
let currentTime = 0;
const clock = {
  get time() {
    return currentTime;
  },
  set time(time) {
    currentTime = time;
    moduleTimeline.render(time);
    const chapter = scene.chapters.findLast(chapter => chapter.at <= time);
    caption.textContent = chapter.caption;
  },
};

const timeline = gsap.timeline({ paused: true });
timeline.to(clock, { time: scene.duration, duration: scene.duration, ease: 'none' });
window.__timelines ??= {};
window.__timelines[stage.dataset.compositionId] = timeline;
clock.time = 0;

const controls = document.querySelector('.controls');
if (controls) {
  const play = select('play');
  const seek = select('seek');
  const time = select('time');
  const update = () => {
    seek.value = timeline.time();
    time.textContent = timeline.time().toFixed(1) + ' / ' + scene.duration + ' s';
  };
  const updateButton = () => {
    const playing = !timeline.paused() && timeline.progress() < 1;
    play.textContent = playing ? play.dataset.pause : play.dataset.play;
  };
  play.addEventListener('click', () => {
    if (timeline.progress() === 1) timeline.pause(0);
    timeline.paused(!timeline.paused());
    updateButton();
  });
  seek.addEventListener('input', () => {
    timeline.pause(Number(seek.value));
    update();
    updateButton();
  });
  controls.querySelectorAll('[data-at]').forEach(button => {
    button.addEventListener('click', () => {
      timeline.pause(Number(button.dataset.at));
      update();
      updateButton();
    });
  });
  timeline.eventCallback('onUpdate', update);
  timeline.eventCallback('onComplete', updateButton);
  update();
}
