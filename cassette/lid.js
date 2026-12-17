// A fixed hit area keeps capture stable as the visible lid folds away.
function bindLid(body, reducedMotion) {
  const door = body.querySelector('#wm3Door, #d6Door');
  if (!door) return;
  const front = door.parentElement;
  const sideways = door.id === 'wm3Door';
  const lid = front.querySelector(sideways ? '.wm3-lid' : '.d6Lid');
  const axis = sideways ? 'clientX' : 'clientY';
  const clamp = x => Math.max(0, Math.min(1, x));
  let perspectiveRatio = 0;
  let position = 0, destination = 0, frame = 0, drag;

  function paint(value) {
    position = clamp(value);
    if (!position) {
      lid.style.transform = '';
    } else if (!sideways) {
      lid.style.transform = 'scaleY(' + (1 - .945 * position) + ')';
    } else {
      // Linear projected width keeps the outside edge under the pointer.
      const width = 1 - .965 * position;
      const angle = Math.acos(width);
      const scale = 1 / (1 + perspectiveRatio * Math.sin(angle));
      lid.style.transform = `perspective(1800px) rotateY(${-angle}rad) scaleX(${scale})`;
    }
  }

  function settle(open, velocity = 0) {
    cancelAnimationFrame(frame);
    destination = Number(open);
    front.classList.toggle(sideways ? 'wm3-open' : 'd6open', open);
    door.setAttribute('aria-expanded', String(open));
    door.setAttribute('aria-label', open ? 'Close cassette lid' : 'Open cassette lid');
    const offset = position - destination;
    if (reducedMotion.matches || !offset) return paint(destination);
    // Critically damped spring with the measured release speed (travel/s).
    const start = performance.now();
    function step(now) {
      const t = Math.max(0, now - start) / 1000;
      const delta = (offset + (velocity + 20 * offset) * t) * Math.exp(-20 * t);
      if (Math.abs(delta) < .001 || offset * delta <= 0) return paint(destination);
      paint(destination + delta);
      frame = requestAnimationFrame(step);
    }
    frame = requestAnimationFrame(step);
  }

  door.onclick = () => {
    if (sideways && stage.classList.contains('rear')) {
      chooseView(false);
      syncViewLabels();
    }
    if (sideways) perspectiveRatio = door.offsetWidth / 1800;
    settle(!destination);
  };

  function down(e) {
    if (drag || !e.isPrimary || e.button !== 0) return;
    if (sideways) perspectiveRatio = door.offsetWidth / 1800;
    const box = door.getBoundingClientRect();
    const span = sideways ? box.width : box.height;
    const contact = e[axis] - (sideways ? box.left : box.top);
    const travel = (sideways ? .965 : .945) * Math.min(span, Math.max(.35 * span, contact / Math.max(.035, 1 - position)));
    drag = { id:e.pointerId, start:e[axis], travel, target:e.target, time:e.timeStamp, moved:false };
    e.target.setPointerCapture(e.pointerId);
  }
  function move(e) {
    const d = drag;
    if (!d || d.id !== e.pointerId) return;
    const distance = d.start - e[axis];
    if (!d.moved) {
      if (Math.abs(distance) < 5) return;
      cancelAnimationFrame(frame);
      d.moved = true;
      d.from = position;
      d.samples = [{ time:d.time, position }];
    }
    paint(d.from + distance / d.travel);
    d.samples.push({ time:e.timeStamp, position });
    while (d.samples.length > 1 && e.timeStamp - d.samples[0].time > 95) d.samples.shift();
  }
  function finish(e) {
    if (!drag || drag.id !== e.pointerId) return;
    if (e.type === 'pointerup') move(e);
    const d = drag;
    drag = null;
    if (!d.moved) return;
    if (e.type !== 'pointerup') return settle(Boolean(destination));
    const first = d.samples[0];
    const speed = (position - first.position) * 1000 / Math.max(16, e.timeStamp - first.time);
    const velocity = reducedMotion.matches ? 0 : Math.max(-6, Math.min(6, speed));
    settle(position + velocity * .14 >= .5, velocity);
    // A drag on the glass must never trigger the following Play/Stop click.
    suppressLidClick = d.target;
  }
  function cancel() {
    if (drag) finish({pointerId:drag.id, type:'pointercancel'});
  }
  return { down, move, finish, cancel };
}

let suppressLidClick;
function connectLidGestures(deck, currentLid) {
  window.addEventListener('blur', () => currentLid()?.cancel());
  deck.addEventListener('pointerdown', e => {
    if (e.isPrimary) suppressLidClick = null;
    if (e.target.matches('#wm3Door, #d6Door, #tapeKey')) currentLid()?.down(e);
  });
  deck.addEventListener('pointermove', e => currentLid()?.move(e));
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
    deck.addEventListener(type, e => currentLid()?.finish(e));
  deck.addEventListener('click', e => {
    if (e.detail && e.target === suppressLidClick) {
      suppressLidClick = null;
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  }, true);
}
