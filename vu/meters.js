// The two analysers share the audible stereo bus, including reverse playback.
let vuBus, vuSplitter, vuSource, vuFrame, vuTime;
const channels = [...document.querySelectorAll('.dial')].map((dial) => ({
  needle: dial.querySelector('.needle'),
  level: 0,
  speed: 0,
}));
// An opaque file: URL cannot be routed through the Web Audio splitter. Its
// media element has one volume control. Some mobile browsers only allow mute.
let fileVolumeMuted = false;
function setFileVolume(value) {
  audio.volume = value;
  const mute = value === 0 && audio.volume !== 0;
  if (mute === fileVolumeMuted) return;
  fileVolumeMuted = mute;
  if (!queuedSeek?.restore) audio.muted = mute;
}
// WM-D6C uses one stereo fader, WM-3 has independent channels.
function syncStereoVolume() {
  const faders = document.querySelectorAll('.wm3-side input');
  const stereo = document.querySelector('.d6Volume input');
  const direct = location.protocol === 'file:' && audio.src.startsWith('file:');
  channels.forEach((channel,i) => {
    const gain = ((stereo ?? faders[i])?.valueAsNumber ?? 10) / 10;
    if (direct) {
      channel.fileGain = gain;
      channel.fileTap ??= { envelope: 0 };
      return;
    }
    if (!channel.levelGain) return;
    // Only the D6C lamps need an independent signal before headphone gain.
    if (stereo && !channel.peakTap) {
      const analyser = context.createAnalyser();
      analyser.fftSize = channel.analyser.fftSize;
      vuSplitter.connect(analyser, i);
      channel.peakTap = { analyser, samples:new Float32Array(analyser.fftSize), envelope:0 };
    } else if (!stereo && channel.peakTap) {
      vuSplitter.disconnect(channel.peakTap.analyser);
      channel.peakTap = null;
    }
    channel.levelGain.gain.setTargetAtTime(gain, context.currentTime, .008);
  });
  if (direct) setFileVolume((channels[0].fileGain + channels[1].fileGain) / 2);
}
function requestVU() {
  if (vuFrame || document.hidden) return;
  vuTime = document.timeline.currentTime ?? performance.now();
  vuFrame = requestAnimationFrame(renderVU);
}
function startVU() {
  // Keep direct file playback audible. Imported blob: tracks still use Web Audio.
  if (location.protocol === 'file:' && audio.src.startsWith('file:')) {
    syncStereoVolume();
    if (songs[index]?.meter) requestVU();
    return;
  }
  try {
    context ||= new AudioContext();
    if (context.state !== 'running') context.resume().catch(() => {});
    if (!vuBus) {
      const bus = context.createGain();
      bus.channelCount = 2;
      bus.channelCountMode = 'explicit';
      const output = context.createChannelMerger(2);
      output.connect(context.destination);
      vuSplitter = context.createChannelSplitter(2);
      bus.connect(vuSplitter);
      channels.forEach((m, i) => {
        m.analyser = context.createAnalyser();
        m.analyser.fftSize = 4096;
        m.samples = new Float32Array(m.analyser.fftSize);
        m.levelGain = context.createGain();
        vuSplitter.connect(m.levelGain, i);
        m.levelGain.connect(m.analyser);
        m.levelGain.connect(output, 0, i);
      });
      syncStereoVolume();
      vuSource = context.createMediaElementSource(audio);
      vuSource.connect(bus);
      vuBus = bus;
    }
    requestVU();
  } catch (err) {
    console.warn('VU unavailable', err);
  }
}
// Suspend visuals only. Keep the audio graph and stereo gains connected.
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    cancelAnimationFrame(vuFrame);
    vuFrame = 0;
  } else if (vuBus || songs[index]?.meter) requestVU();
});
// Rectified sine reference at -16 dBFS. Values are matched to the photographed ticks.
const reference = (2 / Math.PI) * 10 ** (-16 / 20);
// Preserve the original recorder calibration independently of the external VU trim.
const recorderFactor = 10 ** (-7 / 20);
// User trim applies only to the external Analog and VFD displays.
const vuTrim = $('#vuTrim'),
  vuValue = $('#vuValue');
vuTrim.value = vuTrim.defaultValue;
let vuFactor = 1;

function setTrim() {
  const db = vuTrim.valueAsNumber;
  vuFactor = 10 ** (db / 20);
  vuValue.textContent =
    (db > 0 ? '+' : db < 0 ? '−' : '') + Math.abs(db).toLocaleString('vi-VN') + ' dB';
  vuTrim.setAttribute('aria-valuetext', vuValue.textContent);
  vuTrim.style.setProperty(
    '--trim',
    (100 * (db - Number(vuTrim.min))) / (vuTrim.max - vuTrim.min) + '%',
  );
}
const resetTrim = $('#resetTrim');
vuTrim.parentElement.style.setProperty('--default-position', (vuTrim.defaultValue - vuTrim.min) / (vuTrim.max - vuTrim.min));
resetTrim.setAttribute('aria-label', 'Reset VU sensitivity to ' + vuTrim.defaultValue + ' dB');
resetTrim.onclick = () => {
  vuTrim.value = vuTrim.defaultValue;
  setTrim();
};
// A tap on the mark resets the trim. A drag keeps the native range behavior.
let trimTap = null;
vuTrim.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return;
  const mark = resetTrim.getBoundingClientRect();
  const radius = event.pointerType === 'touch' ? 10 : 5;
  trimTap = Math.abs(event.clientX - mark.left - mark.width / 2) <= radius ? event : null;
});
vuTrim.addEventListener('pointermove', event => {
  if (trimTap?.pointerId === event.pointerId && Math.abs(event.clientX - trimTap.clientX) > 3)
    trimTap = null;
});
vuTrim.addEventListener('pointercancel', () => { trimTap = null; });
vuTrim.addEventListener('pointerup', event => {
  if (trimTap?.pointerId === event.pointerId && Math.abs(event.clientX - trimTap.clientX) <= 3)
    resetTrim.click();
  trimTap = null;
});
vuTrim.addEventListener('input', setTrim);
setTrim();
const graduations = [
  [0, -38],
  [0.1, -33.7],
  [0.31623, -23],
  [0.44668, -13.6],
  [0.56234, -4.85],
  [0.70795, 4.8],
  [0.79433, 9.45],
  [0.89125, 14.1],
  [1, 18.55],
  [1.122, 23.2],
  [1.259, 27.35],
  [1.41254, 31.6],
  [1.58, 37.5],
];
function deflection(value) {
  for (let i = 1; i < graduations.length; i++) {
    const [hi, b] = graduations[i],
      [lo, a] = graduations[i - 1];
    if (value <= hi) return a + ((b - a) * (value - lo)) / (hi - lo);
  }
  return 37.5;
}
// Exact damped second-order step, including angular velocity between samples.
function coilStep(seconds) {
  const z = 0.812,
    w = 13.5,
    k = z * w,
    d = w * Math.sqrt(1 - z * z);
  const decay = Math.exp(-k * seconds),
    c = Math.cos(d * seconds),
    s = Math.sin(d * seconds) / d;
  return {decay, c, s, k, w};
}
let blockStep;
function moveCoil(m, input, seconds) {
  // Full 128-sample blocks share the same response on both channels.
  const {decay, c, s, k, w} = context && seconds === 128 / context.sampleRate
    ? (blockStep ??= coilStep(seconds)) : coilStep(seconds);
  const offset = m.level - input;
  m.level = input + decay * (offset * c + (m.speed + k * offset) * s);
  m.speed = decay * (m.speed * c - (k * m.speed + w * w * offset) * s);
  if (m.level <= 0 || m.level >= 1.58) {
    m.level = Math.max(0, Math.min(1.58, m.level));
    m.speed = 0;
  }
}
// Integrate the measured 10 ms blocks crossed by this display frame. Anchor each
// interval to the media clock so seeking, fast forward and tab switches stay in sync.
function driveFileMeters(meter, dt) {
  const rate = 100 * audio.playbackRate;
  const end = Math.min(meter.levels.length / 4, audio.currentTime * 100);
  for (let pos = Math.max(0, end - Math.min(dt, .1) * rate); pos < end;) {
    const block = Math.floor(pos);
    const next = Math.min(block + 1, end);
    const seconds = (next - pos) / rate;
    for (let i = 0; i < channels.length; i++) {
      const m = channels[i], offset = block * 4 + i * 2;
      const mean = meter.levels[offset], peak = meter.levels[offset + 1];
      updateEnvelope(m.fileTap, peak, seconds, true);
      driveBars(m, peak * m.fileGain, seconds, true);
      moveCoil(m, vuFactor * mean * m.fileGain / reference, seconds);
    }
    pos = next;
  }
}
// The audio device advances in blocks. Integrate the needle over actual
// display intervals so it moves on every frame, even between audio blocks.
function renderVU(time) {
  const dt = Math.max(0, (time - vuTime) / 1000);
  vuTime = time;
  const meter = songs[index]?.meter;
  const playing = !audio.paused || Boolean(wind?.source);
  const live = playing && (meter
    ? (!audio.muted || fileVolumeMuted) && !audio.seeking && audio.readyState >= 3 && Math.abs(audio.duration - meter.duration) < .1
    : Boolean(vuBus));
  if (meter && live && dt > 0) driveFileMeters(meter, dt);
  let moving = false, lampPeak = 0;
  for (const m of channels) {
    const tap = meter ? m.fileTap : m.peakTap;
    if (!meter && live && dt > 0) {
      const data = m.samples,
        rate = context.sampleRate;
      m.analyser.getFloatTimeDomainData(data);
      if (tap) tap.analyser.getFloatTimeDomainData(tap.samples);
      const size = Math.min(data.length, Math.max(1, Math.round(dt * rate)));
      for (let i = data.length - size; i < data.length; i += 128) {
        const end = Math.min(i + 128, data.length);
        let total = 0,
          peak = 0;
        for (let j = i; j < end; j++) {
          const amplitude = Math.abs(data[j]);
          total += amplitude;
          peak = Math.max(peak, amplitude);
        }
        if (tap) {
          let rawPeak = 0;
          for (let j = i; j < end; j++) rawPeak = Math.max(rawPeak, Math.abs(tap.samples[j]));
          updateEnvelope(tap, rawPeak, (end - i) / rate, true);
        }
        driveBars(m, peak, (end - i) / rate, true);
        moveCoil(m, (vuFactor * total) / (end - i) / reference, (end - i) / rate);
      }
    } else if (!live) {
      if (tap) tap.envelope = 0;
      driveBars(m, 0, Math.max(dt, 0.001), false);
      moveCoil(m, 0, Math.max(dt, 0.001));
      if (m.level < 0.0001 && Math.abs(m.speed) < 0.01) m.level = m.speed = 0;
    }
    lampPeak = Math.max(lampPeak, (tap ?? m).envelope);
    if (!analog.hidden) paintNeedle(m);
    if (!display.hidden) paintBars(m);
    if (m.level || m.speed || m.held || m.envelope) moving = true;
  }
  recorder.level(live ? lampPeak * recorderFactor : 0);
  vuFrame = playing || moving ? requestAnimationFrame(renderVU) : 0;
}

// Printed labels align with alternating segments, including the final +15 dB cell.
const marks = [-40, -30, -20, -10, -5, -3, -1, 0, 1, 3, 5, 10, 15];
const thresholds = marks.flatMap((v, i) => (i === marks.length - 1 ? [v] : [v, (v + marks[i + 1]) / 2]));
const display = $('#vfd'),
  analog = $('.meters');
// The two rows and dB scale are prebuilt in index.html.
function bindDisplay() {
  display.querySelectorAll('.rack').forEach((row, i) => {
    Object.assign(channels[i], {
      cells: Array.from(row.querySelectorAll('.segment')),
      envelope: 0,
      hold: 0,
      held: 0,
      lit: -1,
      marker: -1,
    });
  });
}
function paintNeedle(m) {
  const angle = deflection(m.level).toFixed(3);
  if (angle === m.angle) return;
  m.angle = angle;
  m.needle.style.transform = 'rotate(' + angle + 'deg)';
}
function paintBars(m) {
  const db = 20 * Math.log10(Math.max(1e-6, m.envelope * vuFactor));
  const heldDb = 20 * Math.log10(Math.max(1e-6, m.held * vuFactor));
  let count = 0,
    marker = -1;
  for (let i = 0; i < thresholds.length; i++) {
    if (db >= thresholds[i]) count++;
    if (heldDb >= thresholds[i]) marker = i;
  }
  if (count === m.lit && marker === m.marker) return;
  const old = Math.max(0, m.lit);
  for (let i = Math.min(old, count); i < Math.max(old, count); i++)
    m.cells[i].classList.toggle('lit', i < count);
  if (m.marker >= old) m.cells[m.marker].classList.remove('ember');
  if (marker >= count) m.cells[marker].classList.add('ember');
  m.lit = count;
  m.marker = marker;
}
function updateEnvelope(m, peak, dt, live) {
  // Fast rise, logarithmic release and a brief, fading peak memory per channel.
  const input = peak / 10 ** (-16 / 20);
  const rise = 1 - Math.exp(-dt / 0.007);
  if (input > m.envelope) m.envelope += (input - m.envelope) * rise;
  else m.envelope = Math.max(input, m.envelope * Math.exp(-dt * (live ? 3.9 : 10)));
}
function driveBars(m, peak, dt, live) {
  updateEnvelope(m, peak, dt, live);
  if (m.envelope >= m.held) {
    m.held = m.envelope;
    m.hold = 0.32;
  } else if (live && m.hold > 0) m.hold -= dt;
  else m.held = Math.max(m.envelope, m.held * Math.exp(-dt * (live ? 2.8 : 10)));
  if (m.envelope < 0.0001) m.envelope = 0;
  if (m.held < 0.0001) m.held = 0;

}
function chooseMeter(mode) {
  const digital = mode === 'vfd';
  display.hidden = !digital;
  analog.hidden = digital;
  $('#digitalMode').setAttribute('aria-pressed', String(digital));
  $('#analogMode').setAttribute('aria-pressed', String(!digital));
  if (digital) channels.forEach(paintBars);
  else channels.forEach(paintNeedle);
}
bindDisplay();
chooseMeter('analog');
for (const [id, value] of [
  ['digitalMode', 'vfd'],
  ['analogMode', 'analog'],
]) {
  $('#' + id).onclick = () => {
    chooseMeter(value);
  };
}
