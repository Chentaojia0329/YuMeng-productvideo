// Inline this file before constructing a scene. Attach SVG paths before adding tracks.
(function attachSvgModuleTimeline(global) {
  'use strict';

  function createSvgModuleTimeline() {
    const tracks = [];
    const fraction = (time, start, end) => Math.min(1, Math.max(0, (time - start) / (end - start)));
    const ease = value => value * value * (3 - 2 * value);

    function animate(start, end, draw) {
      if (!(end > start)) throw new RangeError('A track must have a positive duration.');
      tracks.push(time => draw(fraction(time, start, end), time));
    }

    // Use an inner group when a separate parent track positions the module.
    function reveal(node, start, end, offset = 0) {
      animate(start, end, value => {
        const progress = ease(value);
        node.setAttribute('opacity', progress);
        if (offset) node.setAttribute('transform', `translate(0 ${offset * (1 - progress)})`);
      });
    }

    // Place the tip, path and optional pulse in the same SVG coordinate system.
    // Define the tip so its origin is at its point and its unrotated direction is right.
    function trace(path, {start, end, tip, pulse, pulseStart, pulseEnd}) {
      const length = path.getTotalLength();
      if (!(length > 0)) throw new RangeError('The path must have a positive length.');
      path.setAttribute('stroke-dasharray', `${length} ${length}`);
      animate(start, end, progress => {
        const distance = progress * length;
        path.setAttribute('opacity', Number(progress > 0));
        path.setAttribute('stroke-dashoffset', length - distance);
        if (!tip) return;
        const point = path.getPointAtLength(distance);
        const ahead = path.getPointAtLength(Math.min(length, distance + 0.5));
        const behind = path.getPointAtLength(Math.max(0, distance - 0.5));
        const angle = Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180 / Math.PI;
        tip.setAttribute('opacity', Number(progress > 0));
        tip.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${angle})`);
      });
      if (pulse) {
        animate(pulseStart, pulseEnd, progress => {
          const point = path.getPointAtLength(progress * length);
          pulse.setAttribute('opacity', Number(progress > 0 && progress < 1));
          pulse.setAttribute('cx', point.x);
          pulse.setAttribute('cy', point.y);
        });
      }
      return length;
    }

    function render(time) {
      for (const track of tracks) track(time);
    }

    return {animate, reveal, trace, render};
  }

  global.createSvgModuleTimeline = createSvgModuleTimeline;
})(globalThis);
