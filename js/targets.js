// targets.js: the list of tracked badge designs (one MindAR anchor each).
//   index.html has one <a-entity mindar-image-target="targetIndex: N" data-aspect="H/W">
//   per design in assets/targets.mind (0 = SĀCHU, 1 = Satsang). Every design plays
//   the same media, so the rest of the code asks this list "is any badge in view?"
//   and "which one?" instead of naming one anchor.
// Keep every target image the same width in pixels (750): MindAR's anchor units
// are pixels of the target image, and the overlay's size is worked out from them.

const arTargets = (function () {
  const els = Array.from(document.querySelectorAll('[mindar-image-target]'));
  let current = els[0];   // the anchor we last followed; kept while it stays visible

  return {
    els,
    // The anchor to follow now (null if none is in view). Sticks with the current
    // one while it is still visible, so two views at once can't make it flip-flop.
    active() {
      if (current && current.object3D.visible) return current;
      const seen = els.find((el) => el.object3D.visible);
      if (seen) current = seen;
      return seen || null;
    },
    // The anchor to measure when none is in view (the last one seen).
    last() { return current; },
    visible() { return els.some((el) => el.object3D.visible); },
    // Is another anchor (not `except`) in view? targetLost fires just before MindAR
    // hides the anchor, so a lost handler passes event.target here.
    visibleExcept(except) { return els.some((el) => el !== except && el.object3D.visible); },
    // The card's height / width (data-aspect in index.html).
    aspect(el) { return parseFloat(el && el.dataset.aspect) || 4 / 3; },
    on(type, fn) { els.forEach((el) => el.addEventListener(type, fn)); },
  };
})();
