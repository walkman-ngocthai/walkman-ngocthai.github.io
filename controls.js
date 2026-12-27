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
  if (back) models[modelIndex].lid?.cancel();
  hideNearbyArrow();
  refreshTape();
  stage.classList.toggle('rear', back);
  $('#portrait').setAttribute('aria-pressed', String(!back));
  $('#landscape').setAttribute('aria-pressed', String(back));
  $('.original').setAttribute('aria-hidden', String(back));
  $('.backcase').setAttribute('aria-hidden', String(!back));
}
deck.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.target.closest('button, .transport')) return;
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
const wm3Sounds = makeKeySounds({play:'wm-3/play.wav', stop:'wm-3/stop.wav', wind:'wm-3/wind.wav'});
const models = [
  { name: 'WM-DD', year: 1982, body: new DocumentFragment(), icons: new DocumentFragment(), sounds: ddSounds },
  { name: 'WM-2', year: 1981, body: $('#wm2Model').content, icons: $('#wm2Icons').content, sounds: ddSounds },
  { name: 'WM-F5', year: 1983, body: $('#f5Model').content, icons: $('#f5Icons').content, sounds: ddSounds },
  { name: 'WM-20', year: 1983, body: $('#otherModel').content, icons: $('#otherIcons').content, sounds: wm20Sounds, frontTape: true },
  { name: 'TPS-L2', year: 1979, body: $('#tpsL2Model').content, icons: $('#tpsL2Icons').content,
    sounds: wm3Sounds, frontTape:true },
  { name: 'WM-3', year: 1981, body: $('#wm3Model').content, icons: $('#wm3Icons').content,
    sounds: wm3Sounds, frontTape:true },
  { name: 'WM-50', year: 1985, body: $('#wm50Model').content, icons: $('#wm50Icons').content, sounds: wm20Sounds, frontTape: true },
  { name: 'WM-100', year: 1986, body: $('#wm100Model').content, icons: $('#wm100Icons').content, sounds: wm20Sounds, frontTape: true, clockwise: true },
  { name: 'WM-D3', year: 1985, body: $('#d3Model').content, icons: $('#d3Icons').content, sounds: ddSounds },
  { name: 'WM-D6C', year: 1984, body: $('#d6cModel').content, icons: $('#d6cIcons').content, sounds: { ...ddSounds, play: wm3Sounds.play }, frontTape: true },
].sort((a, b) => a.year - b.year);
// Detect proximity without expanding the hit area over the transport controls.
const mouseHover = matchMedia('(hover: hover) and (pointer: fine)');
let arrowFrame = 0;
function hideNearbyArrow() {
  cancelAnimationFrame(arrowFrame);
  arrowFrame = 0;
  deck.querySelector('.side-toggle.nearby')?.classList.remove('nearby');
}
window.addEventListener('pointermove', ({ clientX, clientY, pointerType }) => {
  const toggle = models[modelIndex].sideToggle;
  if (!toggle || pointerType !== 'mouse' || !mouseHover.matches || stage.classList.contains('rear')) return;
  cancelAnimationFrame(arrowFrame);
  arrowFrame = requestAnimationFrame(() => {
    const box = toggle.getBoundingClientRect();
    const dx = Math.max(box.left - clientX, clientX - box.right, 0);
    const dy = Math.max(box.top - clientY, clientY - box.bottom, 0);
    toggle.classList.toggle('nearby', dx * dx + dy * dy <= 48 * 48);
  });
}, { passive: true });
document.documentElement.addEventListener('pointerleave', hideNearbyArrow);
window.addEventListener('blur', hideNearbyArrow);
for (const model of models) {
  const { body } = model;
  const toggle = body.querySelector('.side-toggle');
  model.lid = bindLid(body, modelMotion);
  model.sideToggle = toggle;
  if (toggle) toggle.onclick = () => {
    hideNearbyArrow();
    toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
  };
}
// WM-DD is already mounted in index.html, regardless of menu order.
let modelIndex = models.findIndex(model => model.name === 'WM-DD');
connectLidGestures(deck, () => models[modelIndex].lid);
bindTape();
connectTape();
function swapModel(index) {
  if (index === modelIndex) return;
  hideNearbyArrow();
  const old = models[modelIndex];
  old.lid?.cancel();
  modelIndex = index;
  const current = models[modelIndex];
  const model = current.name;
  keySounds = current.sounds;
  if (transportActive()) prepareStopSound();
  if (wind?.suspended) releaseWind(false);
  $('.side-toggle')?.setAttribute('aria-expanded', 'false');
  old.body.append($('.original'), $('.backcase'));
  deck.prepend(current.body);
  syncStereoVolume();
  if (current.frontTape) deck.insertBefore(tapeKey, $('.transport'));
  else $('.backcase').append(tapeKey);
  bindTape();
  document.body.classList.toggle('wm2', model === 'WM-2');
  document.body.classList.toggle('wm20', model === 'WM-20');
  document.body.classList.toggle('wm100', model === 'WM-100');
  document.body.classList.toggle('wm3', model === 'WM-3' || model === 'TPS-L2');
  document.body.classList.toggle('tps-l2', model === 'TPS-L2');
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

// Inactive shells load on demand through the active model’s CSS.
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
  const icon = document.createElement('span');
  icon.className = 'model-icon';
  icon.dataset.model = name.toLowerCase();
  icon.setAttribute('aria-hidden', 'true');
  option.append(icon, name);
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
const tapeKey = $('#tapeKey');
tapeKey.onclick = () => {
  if (transportActive()) stopMusic();
  else pressPlay();
};
function tapeAction() {
  const action = transportActive() ? 'Stop' : 'Play';
  tapeKey.setAttribute('aria-label', action + ' via cassette window');
}
for (const evt of ['play', 'pause', 'ended', 'emptied']) audio.addEventListener(evt, tapeAction);
tapeAction();
