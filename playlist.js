// Keep the loaded media element and each row intact while the order changes.
const trackList = document.querySelector('#list');
const rowIndex = (row) => Array.prototype.indexOf.call(trackList.children, row);
let drag = null;

function moveTrack(row, to) {
  const from = rowIndex(row);
  if (from < 0 || from === to || to < 0 || to >= songs.length) return;
  const current = songs[index];
  const [track] = songs.splice(from, 1);
  songs.splice(to, 0, track);
  index = songs.indexOf(current);
  trackList.insertBefore(row, trackList.children[to + (to > from ? 1 : 0)] || null);
  Array.from(trackList.children).forEach((item, i) => {
    item.firstElementChild.dataset.no = pad(i + 1);
  });
  document.querySelector('#orderStatus').textContent =
    track.name + ' moved to position ' + (to + 1) + ' of ' + songs.length;
}

function reorderHandle(row, file) {
  const grip = document.createElement('button');
  grip.type = 'button';
  grip.className = 'grip';
  grip.setAttribute('aria-label', 'Reorder ' + file.name);
  grip.setAttribute('aria-describedby', 'orderHint');
  grip.innerHTML =
    '<svg aria-hidden="true" viewBox="0 0 16 20"><path d="M5 4h.01M11 4h.01M5 10h.01M11 10h.01M5 16h.01M11 16h.01"/></svg>';
  grip.onkeydown = (e) => {
    const i = rowIndex(row);
    const target = { ArrowUp: i - 1, ArrowDown: i + 1, Home: 0, End: songs.length - 1 }[e.key];
    if (typeof target !== 'number' || drag) return;
    e.preventDefault();
    moveTrack(row, target);
    grip.focus({ preventScroll: true });
    row.scrollIntoView({ block: 'nearest' });
  };
  grip.onpointerdown = (e) => {
    if (drag || !e.isPrimary || e.button !== 0) return;
    const rows = Array.from(trackList.children);
    const from = rows.indexOf(row);
    const step = rows[1].getBoundingClientRect().top - rows[0].getBoundingClientRect().top;
    drag = {
      id: e.pointerId,
      grip,
      row,
      rows,
      from,
      to: from,
      step,
      start: e.clientY,
      y: e.clientY,
      scroll: trackList.scrollTop,
    };
    grip.setPointerCapture(e.pointerId);
  };
  grip.onpointermove = (e) => {
    if (drag?.id !== e.pointerId) return;
    drag.y = e.clientY;
    if (!drag.active && Math.abs(drag.y - drag.start) >= 3) {
      drag.active = true;
      trackList.classList.add('sorting');
      row.classList.add('lifted');
      positionTrack();
    }
  };
  grip.onpointerup = (e) => {
    if (drag?.id !== e.pointerId) return;
    drag.y = e.clientY;
    finishReorder(true);
  };
  grip.onpointercancel = grip.onlostpointercapture = (e) => {
    if (drag?.id === e.pointerId) finishReorder(false);
  };
  grip.oncontextmenu = (e) => e.preventDefault();
  return grip;
}

// Scroll near the edges, including while a finger stays still.
function positionTrack(final = false) {
  const d = drag;
  const bounds = trackList.getBoundingClientRect();
  const edge = Math.min(40, bounds.height / 4);
  const speed = Math.max(0, d.y - bounds.bottom + edge) - Math.max(0, bounds.top + edge - d.y);
  if (!final && speed) trackList.scrollTop += Math.max(-10, Math.min(10, speed * 0.24));
  const offset = d.y - d.start + trackList.scrollTop - d.scroll;
  const dy = Math.max(-d.from * d.step, Math.min((d.rows.length - 1 - d.from) * d.step, offset));
  d.row.style.transform = 'translateY(' + dy + 'px)';
  const target = d.from + Math.round(dy / d.step);
  if (target !== d.to) {
    d.to = target;
    for (let i = 0; i < d.rows.length; i++) {
      if (i === d.from) continue;
      const shift = i >= target && i < d.from ? d.step : i <= target && i > d.from ? -d.step : 0;
      d.rows[i].style.transform = shift ? 'translateY(' + shift + 'px)' : '';
    }
  }
  if (!final) d.frame = requestAnimationFrame(() => positionTrack());
}

function finishReorder(commit) {
  const d = drag;
  if (!d) return;
  cancelAnimationFrame(d.frame);
  if (commit && d.active) positionTrack(true);
  drag = null;
  if (d.grip.hasPointerCapture(d.id)) d.grip.releasePointerCapture(d.id);
  if (!d.active) return;
  trackList.classList.remove('sorting');
  d.row.classList.remove('lifted');
  for (const item of d.rows) item.style.transform = '';
  if (commit) moveTrack(d.row, d.to);
}
window.addEventListener('blur', () => finishReorder(false));
window.addEventListener('resize', () => finishReorder(false));
