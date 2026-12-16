const lightMode = $('#lightMode'), darkMode = $('#darkMode');
function paintTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  lightMode.setAttribute('aria-pressed', String(!dark));
  darkMode.setAttribute('aria-pressed', String(dark));
  draw();
}
const browserTheme = window.matchMedia('(prefers-color-scheme: dark)');
paintTheme(browserTheme.matches);
browserTheme.addEventListener('change', (event) => paintTheme(event.matches));
lightMode.onclick = () => paintTheme(false);
darkMode.onclick = () => paintTheme(true);

const showImport = LiquidGlass.panel(addButton, importMenu, $('#pickFiles'), true);
LiquidGlass.panel($('#queue'), $('#playlist'), $('#playlist'), false, updatePlaylistPanel);
LiquidGlass.panel($('#vuSwitch'), $('#vuPanel'), vuTrim);

function chooseView(back) {
  refreshTape();
  stage.classList.toggle('rear', back);
  $('#portrait').setAttribute('aria-pressed', String(!back));
  $('#landscape').setAttribute('aria-pressed', String(back));
  $('.original').setAttribute('aria-hidden', String(back));
  $('.backcase').setAttribute('aria-hidden', String(!back));
}
deck.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.target.closest('button')) return;
  const back = stage.classList.contains('rear');
  const surface = back ? $('.backcase') : $('.original');
  const rect = surface.getBoundingClientRect();
  if (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  )
    return;
  chooseView(!back);
});
$('#portrait').onclick = () => chooseView(false);
$('#landscape').onclick = () => chooseView(true);

const syncViewLabels = LiquidGlass.picker($('.views'), chooseView);
LiquidGlass.picker($('#theme'), paintTheme);
LiquidGlass.picker($('.mode-picker'), digital => chooseMeter(digital ? 'vfd' : 'analog'));

LiquidGlass.slider(vuTrim);
document.querySelectorAll('.views, .glass-action, .tools > button, #theme').forEach(LiquidGlass.highlight);

// The transport and audio stay mounted when only the artwork changes.
const modelSwitch = $('#modelSwitch');
document.querySelectorAll('.glass-action').forEach(LiquidGlass.button);
const modelMotion = matchMedia('(prefers-reduced-motion: reduce)');
const models = [
  { name: 'WM-DD', body: new DocumentFragment(), icons: new DocumentFragment(), sounds: ddSounds },
  { name: 'WM-20', body: $('#otherModel').content, icons: $('#otherIcons').content, sounds: wm20Sounds, frontTape: true },
  { name: 'WM-F5', body: $('#f5Model').content, icons: $('#f5Icons').content, sounds: ddSounds },
  { name: 'WM-100', independentReels: true, smoothReels: true, body: $('#wm100Model').content, icons: $('#wm100Icons').content, sounds: wm20Sounds, frontTape: true, clockwise: true },
  // Enlarged 1.25× hubs. Keep two half-full rolls inside the 542-unit spindle spacing.
  { name: 'WM-50', independentReels: true, roll: { core: 174 * 1.25, full: 308 }, smoothReels: true, body: $('#wm50Model').content, icons: $('#wm50Icons').content, sounds: wm20Sounds, frontTape: true },
  { name: 'WM-D3', smoothReels: true, body: $('#d3Model').content, icons: $('#d3Icons').content, sounds: ddSounds },
  { name: 'WM-D6C', independentReels: true, smoothReels: true, body: $('#d6cModel').content, icons: $('#d6cIcons').content, sounds: ddSounds, frontTape: true },
];
let modelIndex = 0;
function tapeParts() {
  const rotorL = $('#wheelL'), rotorR = $('#wheelR');
  const motion = models[modelIndex].independentReels ? createReelMotion(rotorL,rotorR) : null;
  return { rotorL, rotorR, motion, supply: $('#supply'), takeup: $('#takeup') };
}
let reels = tapeParts();
function swapModel(index) {
  if (index === modelIndex) return;
  const old = models[modelIndex];
  resetReelClock();
  modelIndex = index;
  const current = models[modelIndex];
  const model = current.name;
  keySounds = current.sounds;
  if (wind?.suspended) releaseWind(false);
  reels.motion?.stop();
  old.body.append($('.original'), $('.backcase'));
  deck.prepend(current.body);
  if (current.frontTape) deck.insertBefore(tapeKey, $('.transport'));
  else $('.backcase').append(tapeKey);
  reels = tapeParts();
  document.body.classList.toggle('wm20', model === 'WM-20');
  document.body.classList.toggle('wm100', model === 'WM-100');
  document.body.classList.toggle('wm50', model === 'WM-50');
  document.body.classList.toggle('d3', model === 'WM-D3');
  document.body.classList.toggle('d6c', model === 'WM-D6C');
  recorder = model === 'WM-D6C' ? d6c : d3;
  recorder.select(recorder.active);
  recorder.level(0);
  document.body.classList.toggle('f5', model === 'WM-F5');
  modelSwitch.querySelector('span').textContent = model;
  modelSwitch.setAttribute('aria-label', 'Choose model, ' + model);
  modelOptions.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  for (const button of [$('#portrait'), $('#landscape')]) {
    const icon = button.querySelector('svg');
    icon.replaceWith(current.icons.firstElementChild);
    old.icons.append(icon);
  }
  chooseView(false);
  syncViewLabels();
  syncMechanism();
  draw();
}

// Warm the inactive artwork. The standalone HTML already embeds these images.
if (document.currentScript?.src) {
  for (const file of ['wm-20/front.png?v=render1', 'wm-20/back.png?v=rear1', 'wm-20/keys.png?v=render1', 'wm-20/back-keys.png?v=rear1', 'wm-f5/front.png', 'wm-f5/back.png']) {
    const image = new Image();
    image.decoding = 'async';
    image.src = file;
    image.decode?.().catch(() => {});
  }
}

let modelTransition;
let modelAnimations = [];
function revealModel(index) {
  const moving = [$('main > section'), $('footer')];
  const before = moving.map(element => element.getBoundingClientRect());
  for (const animation of modelAnimations) animation.cancel();
  modelAnimations = [];
  // Only snapshot the outgoing machine. Keep meters and tape live during the fade.
  deck.style.viewTransitionName = '';
  stage.classList.add('changing-model');
  swapModel(index);
  const ease = getComputedStyle(stage).getPropertyValue('--ease').trim();
  const motion = { duration: 340, easing: ease };
  moving.forEach((element, i) => {
    const after = element.getBoundingClientRect();
    const x = before[i].left - after.left;
    const y = before[i].top - after.top;
    if (x || y) {
      modelAnimations.push(element.animate(
        [{ transform: 'translate(' + x + 'px,' + y + 'px)' }, { transform: 'translate(0,0)' }],
        { ...motion, composite: 'add' }
      ));
    }
  });
  stage.classList.remove('changing-model');
  modelAnimations.push(
    deck.animate({ opacity: [0, 1] }, { duration: 190 }),
    deck.animate({ scale: [0.94, 1] }, motion)
  );
}
const modelOptions = models.map(({name}, index) => {
  const option = document.createElement('button');
  option.type = 'button';
  option.textContent = name;
  option.setAttribute('aria-pressed', String(index === modelIndex));
  option.onclick = () => {
    showModels(false);
    modelSwitch.focus({preventScroll: true});
    if (index !== modelIndex) selectModel(index);
  };
  $('.model-options').append(option);
  return option;
});
const showModels = LiquidGlass.panel(modelSwitch, $('#modelPanel'), modelOptions[0]);
function selectModel(index) {
  modelTransition?.skipTransition();
  if (modelMotion.matches || !deck.animate) return swapModel(index);
  if (!document.startViewTransition) return revealModel(index);
  deck.style.viewTransitionName = 'previous-machine';
  const transition = document.startViewTransition(() => revealModel(index));
  modelTransition = transition;
  transition.ready.catch(() => {}); // A second click can skip the snapshot.
  transition.finished.finally(() => {
    if (modelTransition === transition) modelTransition = null;
  });
};
// Media time can advance in audio-buffer steps. Use the display clock for
// motion, correcting the position gently against the transport while playing.
let tapeFrame = 0;
let clockFrame, clockPosition, clockRate;
function resetReelClock() {
  clockFrame = undefined;
}
for (const event of ['seeking','waiting','emptied','pause','ratechange'])
  audio.addEventListener(event, resetReelClock);

function reelPosition(frame, measured) {
  if (!models[modelIndex].smoothReels) return measured;
  if (wind && !wind.native) {
    resetReelClock();
    return wind.suspended ? wind.from :
      wind.from + wind.direction * WIND_RATE * Math.max(0, frame - wind.start) / 1000;
  }
  if (starting || audio.paused || audio.seeking || audio.readyState < 3) {
    resetReelClock();
    return measured;
  }
  const rate = audio.playbackRate;
  const dt = (frame - clockFrame) / 1000;
  const predicted = clockPosition + dt * rate;
  const error = measured - predicted;
  if (dt > 0 && dt < .2 && rate === clockRate && Math.abs(error) < .125 * rate) {
    clockPosition = predicted + error * (1 - Math.exp(-dt / .35));
  } else {
    clockPosition = measured;
  }
  clockFrame = frame;
  clockRate = rate;
  return clockPosition;
}
function showTape(frame) {
  tapeFrame = 0;
  if (document.hidden) { reels.motion?.stop(); return; }
  const visibleTape = stage.classList.contains('rear') !== Boolean(models[modelIndex].frontTape);
  if (!visibleTape) reels.motion?.stop();
  if (!visibleTape && !recorder.active) return;
  if (!recorder.paused && (starting || wind || (!audio.paused && !audio.ended))) tapeFrame = requestAnimationFrame(showTape);
  recorder.tick();
  if (!visibleTape) return;
  const { rotorL, rotorR, supply, takeup } = reels;
  const d = Number.isFinite(audio.duration) ? audio.duration : 0;
  const t = reelPosition(frame, wind && !wind.native ? windPosition(wind) : audio.currentTime);
  const p = d ? Math.min(1, Math.max(0, t / d)) : 0;
  // Wound tape area is proportional to elapsed time. Integrate angular speed v/r.
  const roll = models[modelIndex].roll;
  const { core, full, l, r } = reelRadii(p, roll);
  if (starting) spinUp();
  const travel = (2 * 560 * d * p * 180) / Math.PI;
  const direction = models[modelIndex].clockwise ? 1 : -1;
  if (reels.motion) {
    // A quarter SVG unit is under a tenth of a CSS pixel on this deck.
    // Keep the film still between visible changes, rotating only the hubs.
    const left = Math.round(l * 4) / 4, right = Math.round(r * 4) / 4;
    if (reels.left !== left) supply.setAttribute('r', reels.left = left);
    if (reels.right !== right) takeup.setAttribute('r', reels.right = right);
    const rate = recorder.paused || wind?.suspended ? 0 :
      starting ? 1 : wind ? wind.direction * WIND_RATE :
      audio.paused || audio.ended || audio.seeking || audio.readyState < 3 ? 0 : audio.playbackRate;
    const speed = direction * rate * 560 * 180 / Math.PI;
    reels.motion.update(frame, rate,
      33 + direction * (phaseL + travel / (full + l)),
      -8 + direction * (phaseR + travel / (core + r)),
      speed / l, speed / r);
    return;
  }
  supply.setAttribute('r', l);
  takeup.setAttribute('r', r);

  rotorL.setAttribute('transform', 'rotate(' + ((33 + direction * (phaseL + travel / (full + l))) % 360) + ')');
  rotorR.setAttribute('transform', 'rotate(' + ((-8 + direction * (phaseR + travel / (core + r))) % 360) + ')');
}
function refreshTape() {
  if (!tapeFrame) tapeFrame = requestAnimationFrame(showTape);
}
audio.addEventListener('seeking', () => {
  if (!wind || wind.native) reels.motion?.stop();
});
for (const evt of ['play', 'pause', 'seeking', 'seeked', 'playing', 'loadedmetadata', 'emptied', 'ended'])
  audio.addEventListener(evt, refreshTape);
document.addEventListener('visibilitychange', refreshTape);
const tapeKey = $('#tapeKey');
tapeKey.onclick = () => {
  if (recorder.playing || starting || wind || !audio.paused) stopMusic();
  else toggle();
};
function tapeAction() {
  const action = recorder.playing || starting || wind || !audio.paused ? 'Stop' : 'Play';
  tapeKey.setAttribute('aria-label', action + ' via cassette window');
}
for (const evt of ['play', 'pause', 'ended', 'emptied']) audio.addEventListener(evt, tapeAction);
tapeAction();
