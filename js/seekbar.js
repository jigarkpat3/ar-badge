// seekbar.js: the time bar at the bottom of the screen during the video
// experience (like the FIFA card app): 0:12 ───●──── 1:23. Drag to seek.
// It only moves video.currentTime; playing/pausing stays with video.js
// (badge lost = paused), so seeking while paused just moves the position.
function createSeekBar(video) {
  const bar = document.querySelector('#seekbar'), track = document.querySelector('#seek-track');
  const fill = document.querySelector('#seek-fill'), handle = document.querySelector('#seek-handle');
  const elapsed = document.querySelector('#seek-elapsed'), total = document.querySelector('#seek-total');
  const clock = (s) => { s = Math.max(0, Math.floor(s || 0)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  let dragging = false, shown = '';

  function draw(t) {   // only touches the page when something changed
    const d = video.duration || 0, f = d ? Math.min(1, t / d) : 0;
    const key = `${clock(t)}|${clock(d)}|${f.toFixed(4)}`;
    if (key === shown) return;
    shown = key;
    elapsed.textContent = clock(t); total.textContent = clock(d);
    fill.style.transform = `scaleX(${f})`; handle.style.left = `${100 * f}%`;
    track.setAttribute('aria-valuenow', Math.floor(t));
  }
  (function loop() { if (!dragging) draw(video.currentTime); requestAnimationFrame(loop); })();

  function seekTo(event) {
    const r = track.getBoundingClientRect(), d = video.duration;
    if (!d || !r.width) return;
    const t = Math.min(1, Math.max(0, (event.clientX - r.left) / r.width)) * d;
    video.currentTime = t;
    draw(t);   // show where the finger is, even before the video catches up
  }
  track.addEventListener('pointerdown', (e) => {
    e.preventDefault(); e.stopPropagation();   // no scrolling, zooming or other taps from this drag
    dragging = true; track.setPointerCapture(e.pointerId); seekTo(e);
  });
  track.addEventListener('pointermove', (e) => { if (dragging) { e.preventDefault(); seekTo(e); } });
  const end = () => { dragging = false; };
  track.addEventListener('pointerup', end); track.addEventListener('pointercancel', end);

  return { show() { bar.classList.remove('hidden'); document.body.classList.add('has-seekbar'); } };
}
