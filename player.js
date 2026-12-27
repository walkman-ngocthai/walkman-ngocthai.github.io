const $ = (s) => document.querySelector(s),
  audio = new Audio(),
  files = $('#files'),
  seek = $('#seek'),
  canvas = $('canvas'),
  ctx = canvas.getContext('2d');
let songs = [],
  index = -1,
  url = '',
  pending = false;
// WebKit can show the requested time while decoding from zero if we seek
// before the first play. Preview the selection without touching the decoder.
let queuedSeek = null, playbackStarted = false;
function tapeTime() {
  return queuedSeek?.time ?? audio.currentTime;
}
function clearQueuedSeek() {
  if (!queuedSeek) return;
  clearTimeout(queuedSeek.timer);
  queuedSeek.restore?.();
  queuedSeek = null;
}
function prepareFirstSeek() {
  const request = queuedSeek;
  if (!request || request.restore) return;
  // Silence music only. The mechanical PLAY sound has its own audio element.
  if (vuBus) {
    const gain = vuBus.gain;
    const previous = gain.value;
    gain.value = 0;
    request.restore = () => { gain.value = previous; };
  } else {
    const previous = audio.muted && !fileVolumeMuted;
    audio.muted = true;
    request.restore = () => { audio.muted = previous || fileVolumeMuted; };
  }
  request.timer = setTimeout(() => {
    if (request !== queuedSeek) return;
    audio.pause();
    clearQueuedSeek();
    if (recorder.active) recorder.setPlay(false);
    label('Unable to seek. Try again.');
    syncMechanism();
    update();
  }, 8000);
}
function applyFirstSeek() {
  const request = queuedSeek;
  if (!request?.restore || audio.paused || audio.seeking || audio.readyState < 2) return;
  const delta = audio.currentTime - request.time;
  if (request.sent && delta >= -0.05 && delta < 1) {
    clearQueuedSeek();
    playbackStarted = true;
    if (!wind) label('Playing');
    update();
    refreshTape();
    return;
  }
  if (request.attempts >= 3) return;
  request.attempts++;
  request.sent = true;
  try { audio.currentTime = request.time; } catch { /* Retry on the next media event. */ }
}
audio.addEventListener('seeked', applyFirstSeek);
audio.addEventListener('timeupdate', applyFirstSeek);
audio.addEventListener('pause', () => {
  if (!audio.paused || !queuedSeek?.restore) return;
  const time = queuedSeek.time;
  clearQueuedSeek();
  queuedSeek = {time, attempts: 0};
});
const pad = (n) => String(n).padStart(2, '0'),
  clock = (t) => pad(Math.floor(t / 60)) + ':' + pad(Math.floor(t % 60));
function draw() {
  const w = canvas.clientWidth,
    h = canvas.clientHeight,
    d = devicePixelRatio;
  // Do not reallocate the backing bitmap for every playback update.
  const width = Math.floor(w * d), height = Math.floor(h * d);
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;
  ctx.setTransform(d, 0, 0, d, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const pos = (w * tapeTime()) / (audio.duration || 1);
  for (let i = 0; i < w / 5; i++) {
    const height =
      h *
      (0.13 +
        0.87 *
          Math.abs(
            Math.sin(i * 12.31 + 0.8) * Math.cos(i * 0.36) * 0.55 +
              0.36 * Math.sin(i * 0.17) +
              0.13 * Math.cos(i * 2),
          ));
    ctx.fillStyle =
      document.documentElement.dataset.theme === 'dark'
        ? i * 5 < pos
          ? '#6ad4ac'
          : '#898b8a'
        : i * 5 < pos
          ? '#287859'
          : '#bcbeb9';
    ctx.fillRect(i * 5, (h - height) / 2, 2.7, height);
  }
  ctx.fillStyle = document.documentElement.dataset.theme === 'dark' ? '#6ad4ac' : '#13835b';
  ctx.fillRect(Math.min(w - 3, pos), 0, 3, h);
}
new ResizeObserver(draw).observe(canvas);
function update() {
  recorder.tick();
  let t = tapeTime() || 0,
    d = Number.isFinite(audio.duration) ? audio.duration : 0;
  if (seek.disabled !== !d) seek.disabled = !d;
  if (seek.max !== String(d)) seek.max = d;
  seek.value = t;
  const now = $('#now'), end = $('#end');
  if (now.textContent !== clock(t)) now.textContent = clock(t);
  if (end.textContent !== clock(d)) end.textContent = clock(d);
  draw();
}
function label(t) {
  $('#status').textContent = t;
  display.dataset.state = wind
    ? wind.direction > 0
      ? 'ff'
      : 'rew'
    : t === 'Paused'
      ? 'pause'
      : !audio.paused
        ? 'play'
        : 'stop';
}

// Playlist and track selection
function render() {
  finishReorder(false);
  showInfo(songs[index]);
  $('#trackCount').textContent = songs.length;
  const count = $('#queueCount');
  count.textContent = songs.length;
  count.classList.toggle('wide', songs.length >= 10);
  count.classList.toggle('triple', songs.length >= 100);
  $('#queue').setAttribute('aria-label', `Playlist, ${songs.length} ${songs.length === 1 ? 'track' : 'tracks'}`);

  const list = $('#list');
  list.replaceChildren();

  songs.forEach((file, i) => {
    let row = document.createElement('div'),
      b = document.createElement('button'),
      x = document.createElement('button');
    row.className = 'row';
    b.dataset.no = pad(i + 1);
    const name = document.createElement('span');
    name.textContent = file.name.replace(/\.[^.]+$/, '');
    b.append(name);
    b.ariaCurrent = String(i === index);
    b.onclick = () => {
      load(rowIndex(row), true);
    };
    x.textContent = '×';
    x.ariaLabel = 'Remove ' + file.name;
    x.onclick = () => {
      const i = rowIndex(row);
      if (songs[i] === demoTrack) {
        demoDownload.abort();
        demoTrack = null;
      }
      songs.splice(i, 1);
      if (i === index) load(Math.min(i, songs.length - 1), !audio.paused);
      else {
        if (i < index) index--;
        render();
      }
    };
    row.append(b);
    if (songs.length > 1) row.append(reorderHandle(row, file));
    row.append(x);
    list.append(row);
  });
}
// WebKit can feed silence to a MediaElementSource for 8 kHz WAV files.
// Only prepare the selected file. Keep the original File for tags and the list.
let preparingTrack = null;
async function playableWave(file, request) {
  const header = new DataView(await file.slice(0, 65536).arrayBuffer());
  if (header.byteLength < 28 || header.getUint32(0) !== 0x52494646 ||
      header.getUint32(8) !== 0x57415645) return file; // RIFF, WAVE
  let pos = 12;
  while (pos + 16 <= header.byteLength && header.getUint32(pos) !== 0x666d7420) {
    const size = header.getUint32(pos + 4, true);
    pos += 8 + size + (size & 1);
  }
  if (pos + 16 > header.byteLength || header.getUint32(pos + 12, true) !== 8000 ||
      preparingTrack !== request) return file;
  const bytes = await file.arrayBuffer();
  if (preparingTrack !== request) return file;
  const decoder = new OfflineAudioContext(2, 1, 32000);
  const decoded = await decoder.decodeAudioData(bytes);
  if (preparingTrack !== request || decoded.numberOfChannels > 2) return file;
  // Pack the browser's resampled frames into a temporary PCM WAV for the
  // existing transport, so seeking, the two volume controls and PEAK stay in sync.
  const count = decoded.numberOfChannels, stride = count * 2;
  const size = decoded.length * stride, rate = decoded.sampleRate;
  const data = new DataView(new ArrayBuffer(44 + size));
  data.setUint32(0, 0x52494646); // RIFF
  data.setUint32(4, 36 + size, true);
  data.setUint32(8, 0x57415645); // WAVE
  data.setUint32(12, 0x666d7420); // fmt
  data.setUint32(16, 16, true);
  data.setUint16(20, 1, true);
  data.setUint16(22, count, true);
  data.setUint32(24, rate, true);
  data.setUint32(28, rate * stride, true);
  data.setUint16(32, stride, true);
  data.setUint16(34, 16, true);
  data.setUint32(36, 0x64617461); // data
  data.setUint32(40, size, true);
  for (let c = 0; c < count; c++) {
    const samples = decoded.getChannelData(c);
    for (let i = 0, p = 44 + c * 2; i < samples.length; i++, p += stride) {
      const value = Math.max(-32768, Math.min(32767, Math.round(samples[i] * 32768)));
      data.setInt16(p, value, true);
    }
  }
  return new Blob([data], {type: 'audio/wav'});
}
async function load(i, start) {
  preparingTrack = null;
  clearQueuedSeek();
  playbackStarted = false;
  clearAutoStop();
  d3.trackChanged();
  d6c.trackChanged();
  cancelStart();
  releaseWind(false);
  reverseBuffer = null;
  resetTapePhase();
  audio.pause();
  // Imported tracks use channel gains. Never apply the demo volume twice.
  if (audio.src.startsWith('file:')) setFileVolume(1);
  if (url.startsWith('blob:')) URL.revokeObjectURL(url);
  url = '';
  index = i;
  render();
  if (i < 0) {
    audio.removeAttribute('src');
    audio.load();
    label('Add music from your device');
    update();
    return;
  }
  let file = songs[i];
  const checkWave = !file.src && navigator.vendor === 'Apple Computer, Inc.' &&
    (/\.wave?$/i.test(file.name) || /wav/i.test(file.type));
  if (file.localFile || checkWave) {
    const request = preparingTrack = {start};
    audio.removeAttribute('src');
    audio.load();
    label('Loading…');
    syncMechanism();
    try {
      file = file.localFile ? (await file.localFile ?? file) : await playableWave(file, request);
    } catch {
      // Keep the native source if preparation fails.
    }
    if (preparingTrack !== request) return;
    preparingTrack = null;
    start = request.start;
  }
  url = file.src || URL.createObjectURL(file);
  audio.src = url;
  label('Ready · Press PLAY to start');
  update();
  if (start) play();
}
function play() {
  if (autoStop) return;
  if (recorder.active && !wind) recorder.setPlay(true);
  if (recorder.paused) { label('Paused'); return; }
  if (preparingTrack) { preparingTrack.start = true; label('Starting'); return; }
  startVU();
  prepareStopSound();
  let current = url;
  prepareFirstSeek();
  audio.play().catch((e) => {
    if (url !== current || e.name === 'AbortError') return;
    clearQueuedSeek();
    label('Unable to play this file. Try another track.');
  });
}
audio.onplaying = () => {
  if (audio.paused) return;
  if (queuedSeek) return applyFirstSeek();
  playbackStarted = true;
  if (!wind) label('Playing');
};
audio.onerror = () => {
  clearQueuedSeek();
  clearAutoStop();
  if (recorder.active) recorder.setPlay(false);
  cancelStart();
  releaseWind(false);
  if (index >= 0) label('Unable to read this file. Try another track.');
};
// Keep the transport latched while the tape is stationary at its limit.
// Leave wind null so pointer release and delayed reverse decoding cannot restart it.
let autoStop = null;
function clearAutoStop() {
  if (!autoStop) return;
  clearTimeout(autoStop.timer);
  if (autoStop.button) autoStop.button.ariaPressed = 'false';
  machine.classList.remove('winding');
  autoStop = null;
}
function reachTapeEnd() {
  clearQueuedSeek();
  if (autoStop) return;
  // Give a failed preload another chance during the latch delay.
  prepareStopSound();
  const button = wind?.button;
  const playing = wind ? wind.playing : true;
  releaseWind(false);
  audio.pause();
  if (button) {
    button.ariaPressed = 'true';
    machine.classList.add('winding');
  }
  autoStop = { button, playing, timer: setTimeout(() => stopMusic(true), 2000) };
  label(audio.currentTime === 0 ? 'Start of tape' : 'End of tape');
  syncMechanism();
  update();
}
audio.onended = () => {
  if (autoStop || !audio.ended || index < 0) return;
  // A normal playlist transition is continuous. Winding always stops at the edge.
  if (!wind && index < songs.length - 1) load(index + 1, true);
  else reachTapeEnd();
};
audio.ontimeupdate = audio.onloadedmetadata = audio.onemptied = update;

// Import local files
const addButton = $('#add'),
  importBar = $('#importBar'),
  importText = $('#importText');
let importing = false,
  hideImport;
const folder = $('#folder'), importMenu = $('#importMenu'), importNotice = $('#importNotice');
$('#pickFolder').disabled = !('webkitdirectory' in folder);
function choose(start = false, keyboard = false) {
  if (importing) return;
  pending = start;
  importNotice.textContent = $('#pickFolder').disabled ? 'Folder selection is unavailable in this browser.' : '';
  showImport(true);
  if (keyboard) $('#pickFiles').focus({ preventScroll: true });
}
function openPicker(input) {
  showImport(false);
  addButton.focus({ preventScroll: true });
  input.click();
}
const importOpen = () => addButton.getAttribute('aria-expanded') === 'true';
addButton.onclick = event => importOpen() ? showImport(false) : choose(false, event.detail === 0);
$('#pickFiles').onclick = () => openPicker(files);
$('#pickFolder').onclick = () => openPicker(folder);
function trackInfo(file) {
  if (!tagCache.has(file))
    tagCache.set(
      file,
      readInfo(file).catch(() => ({})),
    );
  return tagCache.get(file);
}
const pathOrder = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });
function isMusicFile(file) {
  if (file.name.startsWith('._') || !file.size || /\.(m3u8?|pls|cue)$/i.test(file.name)) return false;
  return file.type.startsWith('audio/') || /\.(mp3|m4a|aac|wav|wave|flac|ogg|oga|opus|aiff?|alac|weba|wma)$/i.test(file.name);
}
files.onchange = folder.onchange = async ({target}) => {
  const selected = Array.from(target.files);
  target.value = '';
  if (!selected.length || importing) return;
  if (target === folder) selected.sort((a, b) => pathOrder.compare(a.webkitRelativePath, b.webkitRelativePath));
  await importMusic(target === folder ? selected.filter(isMusicFile) : selected);
};

// Read all batches: some browsers return at most 100 entries per call.
async function readMusicEntry(entry, batch) {
  if (entry.isFile || entry.kind === 'file') {
    const file = entry.getFile ? await entry.getFile() :
      await new Promise((resolve, reject) => entry.file(resolve, reject));
    if (isMusicFile(file)) batch.push(file);
  } else if (entry.isDirectory || entry.kind === 'directory') {
    const children = [];
    if (entry.values) {
      for await (const child of entry.values()) children.push(child);
    } else {
      const reader = entry.createReader();
      while (true) {
        const page = await new Promise((resolve, reject) => reader.readEntries(resolve, reject));
        if (!page.length) break;
        children.push(...page);
      }
    }
    children.sort((a, b) => pathOrder.compare(a.name, b.name));
    for (const child of children) await readMusicEntry(child, batch);
  }
}
// Ignore text and internal playlist gestures. Count nested targets so
// moving across controls does not flicker the drop indicator.
let dropDepth = 0, dropCancelled = false;
const isFileDrag = event => Array.from(event.dataTransfer.types).includes('Files');
function setDropReady(ready) {
  if (ready === addButton.classList.contains('drop-ready')) return;
  if (ready) {
    clearTimeout(hideImport);
    addButton.classList.remove('importing');
    showImport(false);
  }
  addButton.classList.toggle('drop-ready', ready);
  $('#addCaption').textContent = ready ? 'Drop to upload' : 'Add music';
}
function resetDrop() {
  dropDepth = 0;
  dropCancelled = false;
  setDropReady(false);
}
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (dropDepth || addButton.classList.contains('drop-ready')) {
    dropCancelled = true;
    setDropReady(false);
  } else if (drag) finishReorder(false);
  else return;
  event.stopImmediatePropagation();
}, true);
document.addEventListener('dragenter', event => {
  if (!isFileDrag(event)) return;
  event.preventDefault();
  dropDepth++;
  if (!importing && !dropCancelled) setDropReady(true);
});
document.addEventListener('dragover', event => {
  if (!isFileDrag(event)) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = importing || dropCancelled ? 'none' : 'copy';
  if (!importing && !dropCancelled) setDropReady(true);
});
document.addEventListener('dragleave', event => {
  if (isFileDrag(event) && --dropDepth <= 0) resetDrop();
});
window.addEventListener('dragend', resetDrop);
window.addEventListener('blur', resetDrop);
document.addEventListener('drop', async event => {
  const cancelled = dropCancelled;
  resetDrop();
  if (!isFileDrag(event)) return;
  event.preventDefault();
  if (cancelled || importing) return;
  showImport(false);
  const transfer = event.dataTransfer;
  const items = Array.from(transfer.items).filter(item => item.kind === 'file');
  if (!items.length && !transfer.files.length) return;
  const batch = [];
  pending = false;
  importing = addButton.disabled = true;
  clearTimeout(hideImport);
  addButton.classList.add('importing');
  importText.textContent = 'Reading…';
  importBar.removeAttribute('value');
  try {
    // Capture the drop data before the first await ends browser access.
    const roots = await Promise.all(items.map(async item => {
      const entry = item.webkitGetAsEntry?.();
      const file = item.getAsFile();
      if (entry?.isFile && file) return file;
      if (item.getAsFileSystemHandle) {
        try {
          const handle = await item.getAsFileSystemHandle();
          if (handle) return handle;
        } catch { /* Fall back to the legacy entry API. */ }
      }
      return entry || file;
    }));
    if (!roots.length) batch.push(...Array.from(transfer.files).filter(isMusicFile));
    for (const root of roots) {
      if (root instanceof File) {
        if (isMusicFile(root)) batch.push(root);
      } else if (root) await readMusicEntry(root, batch);
    }
  } catch {
    importNotice.textContent = 'Could not read the selection. Try Add files or Add folder.';
    showImport(true);
    return;
  } finally {
    importing = addButton.disabled = false;
    addButton.classList.remove('importing');
  }
  await importMusic(batch);
});
async function importMusic(batch) {
  if (!batch.length) {
    importNotice.textContent = 'No audio files found. Choose another folder or add files.';
    showImport(true);
    return;
  }
  demoDownload.abort();
  const total = batch.length;
  let next = 0,
    done = 0;
  clearTimeout(hideImport);
  importing = true;
  addButton.disabled = true;
  addButton.classList.add('importing');
  function progress() {
    const percent = Math.floor((done * 100) / total);
    importBar.value = percent;
    importText.textContent =
      done === total
        ? 'Added · 100%'
        : 'Adding ' + (total > 1 ? done + '/' + total + ' · ' : '') + percent + '%';
    importBar.setAttribute('aria-valuetext', done + ' of ' + total + ' tracks · ' + percent + '%');
  }
  progress();
  try {
    if (songs.length === 1 && songs[0] === demoTrack) songs.length = 0;
    demoTrack = null;
    const first = songs.length;
    for (const file of batch) songs.push(file);
    if (!first || audio.error) {
      load(first, false);
      if (pending) startWithClick();
    } else render();
    async function scan() {
      while (next < total) {
        const file = batch[next++];
        await trackInfo(file);
        done++;
        progress();
      }
    }
    await Promise.all(Array.from({ length: Math.min(3, total) }, scan));
  } finally {
    importing = false;
    addButton.disabled = false;
    hideImport = setTimeout(() => addButton.classList.remove('importing'), 1300);
  }
}

// Mechanical button sounds
// WAVs are pre-rendered at the former FX slider maximum (100%).
function makeKeySounds(data) {
  const sounds = {};
  for (const [name, src] of Object.entries(data)) {
    const clip = new Audio(src);
    clip.preload = 'auto';
    clip.volume = 1;
    sounds[name] = clip;
  }
  sounds.wind ??= sounds.play;
  return sounds;
}
const ddSounds = makeKeySounds({
  play: 'wm-dd/play.wav',
  stop: 'wm-dd/stop.wav',
  wind: 'wm-dd/wind.wav',
});
const wm20Sounds = makeKeySounds({
  play: 'wm-20/play.wav',
  stop: 'wm-20/stop.wav',
});
let keySounds = ddSounds;

// A timer cannot reliably start a separate media element on mobile.
// Decode the active key once and reuse the audio context unlocked by playback.
const stopBuffers = new WeakMap();
let localStopFiles;
async function prepareStopSound() {
  const clip = keySounds.stop;
  const src = location.protocol === 'file:' ? localStopFiles?.[clip.getAttribute('src')] : clip.src;
  if (!src) return;
  try {
    context ||= new AudioContext();
    if (context.state !== 'running') context.resume().catch(() => {});
    if (stopBuffers.has(clip)) return;
    stopBuffers.set(clip, null);
    const response = await fetch(src, { cache: 'force-cache' });
    if (!response.ok) throw new Error('STOP sound unavailable');
    stopBuffers.set(clip, await context.decodeAudioData(await response.arrayBuffer()));
  } catch {
    // Keep the normal button sound available and retry on the next transport action.
    stopBuffers.delete(clip);
  }
}

function playAutoStopSound() {
  const buffer = stopBuffers.get(keySounds.stop);
  if (buffer && context.state === 'running') {
    try {
      const source = context.createBufferSource();
      source.buffer = buffer;
      // Mechanical sounds bypass headphone gain, VU and PEAK.
      source.connect(context.destination);
      source.start();
      return;
    } catch { /* Fall back to the ordinary button sound. */ }
  }
  clickSound('stop');
}

function clickSound(action) {
  const clip = keySounds[action];
  clip.currentTime = 0;
  clip.play().catch(() => {});
}

// Play and stop
let starting = null;
function cancelStart() {
  if (!starting) return;
  starting.clear();
  starting.clip.pause();
  starting = null;
  syncMechanism();
}
function startWithClick() {
  prepareStopSound();
  if (recorder.active) recorder.setPlay(true);
  if (recorder.paused) {
    clickSound('play');
    label('Paused');
    tapeAction();
    return;
  }
  if (!preparingTrack) startVU();
  const clip = keySounds.play;
  const request = (starting = {
    clip,
    lastSpin: performance.now(),
    clear() {
      spinUp();
      clip.removeEventListener('ended', finish);
      clip.removeEventListener('error', finish);
      clearTimeout(request.timer);
    },
  });
  function finish() {
    if (starting !== request) return;
    request.clear();
    starting = null;
    play();
    syncMechanism();
  }
  clip.addEventListener('ended', finish);
  clip.addEventListener('error', finish);
  request.timer = setTimeout(() => {
    if (starting === request) {
      clip.pause();
      finish();
    }
  }, 2500);
  clip.currentTime = 0;
  clip.play().catch(finish);
  label('Starting');
  syncMechanism();
}
function transportActive() {
  return Boolean(autoStop || starting || preparingTrack?.start || wind || !audio.paused || (recorder.active && recorder.playing));
}
function pressPlay() {
  if (!wind && transportActive()) return;
  if (index < 0) return choose(true);
  if (wind) {
    releaseWind(false);
    audio.pause();
  }
  startWithClick();
}
function stopMusic(automatic = false) {
  if (!transportActive()) return;
  if (preparingTrack) preparingTrack.start = false;
  clearAutoStop();
  if (recorder.active) recorder.setPlay(false);
  cancelStart();
  if (automatic) playAutoStopSound();
  else clickSound('stop');
  if (index < 0 || audio.error) return;
  releaseWind(false);
  audio.pause();
  label('Stopped');
  syncMechanism();
  update();
}
$('#play').onclick = pressPlay;
const stopKey = $('#stop');
const stopTimers = new WeakMap();
function showStopPress() {
  const stopFace = $('.stopCap');
  clearTimeout(stopTimers.get(stopFace));
  stopFace.classList.add('pressed');
  stopTimers.set(
    stopFace,
    setTimeout(() => stopFace.classList.remove('pressed'), 180),
  );
}
stopKey.addEventListener('pointerdown', (e) => {
  if (e.isPrimary && e.button === 0) showStopPress();
});
stopKey.onclick = () => {
  if (!$('.stopCap').classList.contains('pressed') && !stopKey.matches(':active')) showStopPress();
  // Only the mounted model contributes a lid. Eject is silent.
  const door = $('#d6Door, #wm3Door');
  if (door && !transportActive()) {
    if (door.getAttribute('aria-expanded') === 'false') door.click();
    return;
  }
  stopMusic();
};

// Fast-forward and rewind
const WIND_RATE = 10;
function windPosition(w, now = performance.now()) {
  if (w.suspended) return w.from;
  return w.from + (w.direction * (now - w.start) * WIND_RATE) / 1000;
}
let wind = null,
  context,
  reverseBuffer;
async function reverseSound(w) {
  const generation = w.start;
  try {
    if (audio.duration > 1200) return;
    context ||= new AudioContext();
    await context.resume();
    if (wind !== w || w.suspended || w.start !== generation) return;
    if (!reverseBuffer) {
      const data = await songs[index].arrayBuffer();
      if (wind !== w || w.suspended || w.start !== generation) return;
      const buffer = await context.decodeAudioData(data);
      if (wind !== w || w.suspended || w.start !== generation) return;
      for (let c = 0; c < buffer.numberOfChannels; c++) buffer.getChannelData(c).reverse();
      reverseBuffer = buffer;
    }
    w.source = context.createBufferSource();
    w.source.buffer = reverseBuffer;
    w.source.playbackRate.value = WIND_RATE;
    w.gain = context.createGain();
    w.gain.gain.value = audio.muted ? 0 : audio.volume;
    startVU();
    w.source.connect(w.gain).connect(vuBus || context.destination);
    w.source.start(0, Math.max(0, reverseBuffer.duration - audio.currentTime));
  } catch {} // Position still moves if the browser cannot decode reverse audio.
}
function moveTape(w) {
  if (w.native) return;
  const target = windPosition(w);
  audio.currentTime = Math.max(0, Math.min(audio.duration, target));
  update();
  return target <= 0 || target >= audio.duration;
}
function releaseWind(resume = true) {
  const w = wind;
  if (!w) return;
  if (resume && !w.suspended && !audio.error && Number.isFinite(audio.duration)) {
    const t = w.native ? audio.currentTime : windPosition(w);
    if (w.direction > 0 ? t >= audio.duration : t <= 0) return reachTapeEnd();
  }
  wind = null;
  machine.classList.remove('winding');
  clearInterval(w.timer);
  if (!audio.error && Number.isFinite(audio.duration)) moveTape(w);
  w.source?.stop();
  w.button.ariaPressed = 'false';
  audio.playbackRate = 1;
  if (w.pitch !== undefined) audio.preservesPitch = w.pitch;
  if (!resume) return;
  if (recorder.paused) { label('Paused'); syncMechanism(); return; }
  if (w.playing && audio.currentTime < audio.duration) {
    play();
    label('Playing');
  } else {
    audio.pause();
    label('Stopped');
  }
  syncMechanism();
}
function beginWind(button, direction) {
  if (autoStop) {
    if (direction > 0 ? audio.currentTime >= audio.duration : audio.currentTime <= 0) return;
    clearAutoStop();
    if (recorder.active) recorder.setPlay(false);
  }
  clickSound('wind');
  if (starting) {
    cancelStart();
    label('Stopped');
  }
  if (index < 0 || !Number.isFinite(audio.duration) || audio.error) return;
  prepareStopSound();
  const playing = wind ? wind.playing : recorder.active ? recorder.playing : !audio.paused;
  if (wind?.button === button) {
    releaseWind();
    return;
  }
  releaseWind(false);
  const w = (wind = {
    button,
    direction,
    playing,
    native: playing && direction > 0,
    from: tapeTime(),
    start: performance.now(),
  });
  clearQueuedSeek();
  button.ariaPressed = 'true';
  machine.classList.add('winding');
  if (recorder.paused) {
    w.suspended = true;
    label('Paused');
  } else runWind(w);
  syncMechanism();
  return w;
}
function suspendWind(w) {
  clearInterval(w.timer);
  if (!w.native) moveTape(w);
  w.source?.stop();
  w.source = null;
  w.from = audio.currentTime;
  w.suspended = true;
}
function runWind(w) {
  w.suspended = false;
  w.start = performance.now();
  label(w.direction > 0 ? 'Fast-forward 10×' : 'Rewind 10×');
  if (w.native) {
    // WebKit's pitch correction can stall a 10× media source feeding Web Audio.
    w.pitch ??= audio.preservesPitch;
    audio.preservesPitch = false;
    audio.playbackRate = WIND_RATE;
    play();
    w.timer = setInterval(() => {
      // Keep winding on the tape clock if the decoder still falls behind.
      if (wind !== w || windPosition(w) - audio.currentTime < WIND_RATE * .5) return;
      clearInterval(w.timer);
      w.native = false;
      audio.playbackRate = 1;
      audio.preservesPitch = w.pitch;
      manualWind(w);
    }, 200);
  } else manualWind(w);
}
function manualWind(w) {
  audio.pause();
  if (w.playing && w.direction < 0) reverseSound(w);
  w.timer = setInterval(() => {
    if (wind === w && moveTape(w)) reachTapeEnd();
  }, 35);
}
for (const [id, dir] of [
  ['ff', 1],
  ['rew', -1],
]) {
  const button = $('#' + id);
  let held;
  button.onpointerdown = (e) => {
    if (e.button !== 0 || !e.isPrimary) return;
    button.setPointerCapture(e.pointerId);
    held = beginWind(button, dir);
  };
  button.onpointerup = () => {
    // Touch input can unlock Web Audio on release instead of pointerdown.
    if (held && context && context.state !== 'running') prepareStopSound();
    if (held && wind === held && performance.now() - held.start >= 260) releaseWind();
    held = null;
  };
  button.onpointercancel = button.onlostpointercapture = () => {
    if (held && wind === held) releaseWind();
    held = null;
  };
  button.oncontextmenu = (e) => e.preventDefault();
  button.onclick = (e) => {
    if (index < 0) return choose();
    if (!e.detail && !e.pointerType) beginWind(button, dir);
  };
}
window.addEventListener('blur', () => releaseWind());
document.addEventListener('visibilitychange', () => {
  if (document.hidden) releaseWind();
});
audio.addEventListener('volumechange', () => {
  if (wind?.gain) wind.gain.gain.value = audio.muted ? 0 : audio.volume;
});
seek.oninput = () => {
  const target = +seek.value;
  if (autoStop) {
    clearAutoStop();
    if (recorder.active) recorder.setPlay(false);
    label('Stopped');
    syncMechanism();
  }
  releaseWind();
  clearQueuedSeek();
  if (!playbackStarted && audio.paused && target < audio.duration) {
    if (target !== audio.currentTime) queuedSeek = { time: target, attempts: 0 };
  } else audio.currentTime = target;
  refreshTape();
  update();
};

audio.volume = 1;

const stage = $('main'), deck = $('.machine');
function updatePlaylistPanel(open) {
  if (!open) return finishReorder(false);
  const current = trackList.querySelector('[aria-current=true]')?.parentElement;
  if (!current) return;
  const y = current.offsetTop - trackList.offsetTop;
  if (y < trackList.scrollTop || y + current.offsetHeight > trackList.scrollTop + trackList.clientHeight)
    trackList.scrollTop = y - (trackList.clientHeight - current.offsetHeight) / 2;
}

document.onkeydown = (e) => {
  if (!importOpen() && e.code === 'Space' && e.target.tagName !== 'BUTTON') {
    e.preventDefault();
    if (!e.repeat) pressPlay();
  }
};
const machine = $('.machine');
function syncMechanism() {
  refreshTape();
  tapeAction();
  if (autoStop?.playing || starting || ((wind ? wind.playing : !audio.paused) && !audio.ended && !audio.error)) {
    machine.classList.add('running');
  } else if (machine.classList.contains('running')) {
    machine.classList.remove('running');
  }
}
for (const event of ['play', 'playing', 'pause', 'ended', 'error', 'emptied'])
  audio.addEventListener(event, () => {
    // Browsers emit pause just before ended. Avoid releasing PLAY for one frame.
    if (event !== 'pause' || !audio.ended) syncMechanism();
  });
