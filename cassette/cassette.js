// Only the active deck is in the document, keeping SVG references local.
const tapeTemplate = document.createElement('template');
tapeTemplate.innerHTML = cassetteMarkup;
function createCassette() {
  const tape = tapeTemplate.content.firstElementChild.cloneNode(true);
  tape.setAttribute('data-cassette', '');
  return tape;
}
// Compensate only for non-uniform scaling by a deck window. Neither
// spindle spacing nor the ratio between hub and film changes.
function fitReels(tape, windowAspect) {
  const view = tape.viewBox.baseVal;
  const scaleY = windowAspect * view.height / view.width;
  for (const film of tape.querySelectorAll('#supply, #takeup')) {
    const y = film.getAttribute('cy');
    film.setAttribute('transform', `translate(0 ${y}) scale(1 ${scaleY}) translate(0 -${y})`);
  }
  for (const wheel of tape.querySelectorAll('#wheelL, #wheelR')) {
    const spindle = wheel.parentElement;
    spindle.setAttribute('transform', spindle.getAttribute('transform') + ` scale(1 ${scaleY})`);
  }
}
function createExposedCassette() {
  const tape = createCassette();
  tape.querySelector('#port path').setAttribute('d','M240 180H1170V530H240Z');
  tape.setAttribute('preserveAspectRatio', 'xMidYMid slice');
  // Let the single navy cassette shell show through behind the moving insert.
  // Keep the inner window shadow and the textured A label.
  const port = tape.querySelector('g[clip-path="url(#port)"]');
  for (const layer of port.querySelectorAll(':scope > rect[x="240"]')) layer.remove();
  return tape;
}
// WM-D6C geometry, in cassette coordinates, for every deck.
const reelCore = 174, reelFull = 268;
const tapeSpeed = 560;
// Only the active deck is mounted, so each model can use the shared transport IDs.
function mountVerticalTape(art, selector) {
  const cassette = tapeTemplate.content;
  art.querySelector('defs').append(...Array.from(cassette.querySelector('defs').children)
    .filter(el => ['film','nylon','chrome','tdkWheel','bearing'].includes(el.id))
    .map(el => el.cloneNode(true)));
  const tape = art.querySelector(selector);
  for (const id of ['supply','takeup','wheelL','wheelR']) {
    const node = cassette.querySelector('#' + id);
    tape.append((id.startsWith('wheel') ? node.parentElement : node).cloneNode(true));
  }
  // Use the D6C index lines between the hubs, rotated with the cassette.
  for (const line of cassette.querySelectorAll('g[clip-path="url(#slot)"] > path[stroke-opacity]'))
    tape.append(line.cloneNode(true));
}

let reels, tapeFrame = 0, phaseL = 0, phaseR = 0;
function bindTape() {
  cancelHubMotion();
  reels = {
    layered: $('#wheelL').classList.contains('hub-layer'),
    rotorL: $('#wheelL'), rotorR: $('#wheelR'),
    supply: $('#supply'), takeup: $('#takeup')
  };
}
// The drive is shared. A deck can put a hub on its own composited layer.
function turnHub(hub, degrees) {
  const angle = degrees % 360;
  if (reels.layered) hub.style.transform = 'rotate(' + angle + 'deg)';
  else hub.setAttribute('transform', 'rotate(' + angle + ')');
}
function resetTapePhase() {
  cancelHubMotion();
  phaseL = phaseR = 0;
}
// Keep the extra rotation from each mechanical start without seeking the song.
function spinUp() {
  const now = performance.now();
  const elapsed = (now - starting.lastSpin) / 1000;
  starting.lastSpin = now;
  const p = audio.duration ? Math.min(1, tapeTime() / audio.duration) : 0;
  const { l, r } = reelRadii(p);
  const degrees = (tapeSpeed * elapsed * 180) / Math.PI;
  phaseL = (phaseL + degrees / l) % 360;
  phaseR = (phaseR + degrees / r) % 360;
}
function reelRadii(p) {
  const core = reelCore, full = reelFull;
  const area = full * full - core * core;
  return { core, full, l: Math.sqrt(full * full - area * p), r: Math.sqrt(core * core + area * p) };
}

// A single WM-DD angle curve for playback, winding, startup and still frames.
// Keep the angle unwrapped: a rotation through 360 must never run backwards.
function tapePose(t, duration, model) {
  const p = duration ? Math.min(1, Math.max(0, t / duration)) : 0;
  const { core, full, l, r } = reelRadii(p);
  const travel = (2 * tapeSpeed * duration * p * 180) / Math.PI;
  const direction = model.clockwise ? 1 : -1;
  return {l, r,
    a: 33 + direction * (phaseL + travel / (full + l)),
    b: -8 + direction * (phaseR + travel / (core + r))
  };
}

function cancelHubMotion() {
  if (!reels?.motion) return;
  for (const animation of reels.motion) animation.cancel();
  reels.motion = null;
}

// Sample the same curve once for the browser's animation timeline. Neither
// a delayed JS callback nor a quantized audio timestamp should step the hubs.
function runHubMotion(frame, t, duration, model, rate) {
  if (!reels.rotorL.animate || !duration || !rate) return false;
  // Seeking and switching direction only move the playhead. Reuse the
  // existing pair of effects until a different tape or starting phase.
  if (!reels.effects || reels.duration !== duration ||
      reels.phaseL !== phaseL || reels.phaseR !== phaseR) {
    cancelHubMotion();
    const count = Math.min(1200, Math.max(32, Math.ceil(14 * Math.sqrt(duration))));
    const left = [], right = [];
    for (let i = 0; i <= count; i++) {
      const {a,b} = tapePose(i * duration / count, duration, model);
      left.push('rotate(' + a + 'deg)');
      right.push('rotate(' + b + 'deg)');
    }
    const options = { duration: duration * 1000, fill: 'both', easing: 'linear' };
    reels.effects = [reels.rotorL.animate({transform:left},options),
                     reels.rotorR.animate({transform:right},options)];
    reels.duration = duration;
    reels.phaseL = phaseL;
    reels.phaseR = phaseR;
  }
  if (!reels.motion || reels.rate !== rate || reels.realign) {
    reels.motion = reels.effects;
    reels.realign = false;
    reels.rate = rate;
    for (const animation of reels.motion) {
      animation.playbackRate = rate;
      animation.startTime = frame - t * 1000 / rate;
    }
    reels.nextCheck = frame + 500;
  } else if (frame >= reels.nextCheck) {
    reels.nextCheck = frame + 500;
    const drift = t * 1000 - reels.motion[0].currentTime;
    if (Math.abs(drift) > 120 * Math.abs(rate)) {
      for (const animation of reels.motion) {
        animation.playbackRate = rate;
        animation.startTime = frame - t * 1000 / rate;
      }
    } else if (Math.abs(drift) > 20 || reels.motion[0].playbackRate !== rate) {
      const trim = Math.abs(drift) > 20 ? Math.max(-.02, Math.min(.02, drift / 2000)) : 0;
      for (const animation of reels.motion) animation.updatePlaybackRate?.(rate + trim);
    }
  }
  return true;
}

function showTape(frame) {
  tapeFrame = 0;
  const model = models[modelIndex];
  const visible = stage.classList.contains('rear') !== Boolean(model.frontTape);
  if (document.hidden || !visible) cancelHubMotion();
  if (document.hidden || (!visible && !recorder.active)) return;
  const running = !recorder.paused && (starting || wind || (!audio.paused && !audio.ended));
  if (running) tapeFrame = requestAnimationFrame(showTape);
  if (recorder.active) recorder.tick();
  if (!visible) return;
  // WAAPI rotates independently. Only the slow-changing tape radii and
  // sync check need polling. Transport events always invalidate this gate.
  const cruising = running && !starting && !wind && reels.motion && !reels.realign;
  if (cruising && frame < reels.nextRadius) return;
  const d = Number.isFinite(audio.duration) ? audio.duration : 0;
  // Use the paint timestamp for manual wind. Sampling performance.now()
  // after decoding audio would put the animation ahead of this frame.
  const manual = wind && !wind.native;
  const t = Math.max(0, Math.min(d, manual ? windPosition(wind, frame) : tapeTime()));
  if (starting) spinUp();
  const {l,r,a,b} = tapePose(t,d,model);
  // A quarter unit is below a display pixel. Only repaint visible changes.
  const left = Math.round(l * 4) / 4, right = Math.round(r * 4) / 4;
  if (left !== reels.left) reels.supply.setAttribute('r', reels.left = left);
  if (right !== reels.right) reels.takeup.setAttribute('r', reels.right = right);
  const rate = manual ? wind.direction * WIND_RATE : audio.playbackRate;
  const ready = manual || (!audio.seeking && audio.readyState >= 3);
  if (running && !starting && ready && runHubMotion(frame,t,d,model,rate)) {
    // For short tracks allow at most a quarter unit of radius change.
    const core = reelCore, full = reelFull;
    const interval = 500 * core * d / (full * full - core * core);
    reels.nextRadius = wind ? 0 : Math.min(frame + Math.min(125, interval), reels.nextCheck);
    return;
  }
  cancelHubMotion();
  turnHub(reels.rotorL,a);
  turnHub(reels.rotorR,b);
}
function refreshTape() {
  if (reels) reels.nextRadius = 0;
  if (!tapeFrame) tapeFrame = requestAnimationFrame(showTape);
}
function connectTape() {
  for (const event of ['seeking', 'waiting', 'pause', 'emptied'])
    audio.addEventListener(event, () => {
      // Re-anchor on the next paint, without exposing the old static angle.
      if (!wind || wind.native) reels.realign = true;
      refreshTape();
    });
  for (const evt of ['play', 'seeked', 'playing', 'loadedmetadata', 'ended', 'ratechange'])
    audio.addEventListener(evt, refreshTape);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelHubMotion();
    else refreshTape();
  });
}
