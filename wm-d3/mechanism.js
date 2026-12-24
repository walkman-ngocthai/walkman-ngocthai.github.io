// The transport owns playback. Each pause latch only interrupts it.
function makeRecorder(templateId) {
  const part = document.querySelector(templateId).content;
  const latch = part.querySelector('#d3Pause'), reset = part.querySelector('#d3Reset');
  const edgePause = part.querySelector('#d6Pause');
  const count = part.querySelector('#d3Count'), drums = [...count.querySelectorAll('b')];
  const lights = [...part.querySelectorAll('.d3Levels i')];
  const meter = part.querySelector('.meterSwitch');
  const selector = meter.querySelector('input');
  meter.onclick = event => event.stopPropagation();
  selector.oninput = () => {
    const mode = ['Peak','Off','Battery'][selector.valueAsNumber];
    meter.dataset.mode = mode.toLowerCase();
    selector.setAttribute('aria-valuetext', mode);
  };
  let held = false, armed = false, origin = 0, last = 0, resetTimer, pointer;
  // Only the physical switch writes held. PLAY and STOP own armed.
  function setPlay(next) {
    armed = next;
    machine.classList.toggle('d3Held',armed);
    if (latch.isConnected) $('#play').setAttribute('aria-pressed',String(armed));
  }
  function setPause(next) {
    if (next === held) return;
    held = next;
    latch.setAttribute('aria-pressed',String(held));
    edgePause?.setAttribute('aria-pressed',String(held));
    applyPause();
  }
  function applyPause() {
    if (held) {
      cancelStart();
      if (wind) suspendWind(wind);
      // WebKit can report an older decoder position just after pause().
      // Commit the current playhead without interrupting a pending seek or wind.
      const pin = navigator.vendor === 'Apple Computer, Inc.' && !wind && !queuedSeek &&
        !audio.paused && !audio.ended && !audio.seeking && Number.isFinite(audio.duration);
      const position = audio.currentTime;
      audio.pause();
      if (pin) audio.currentTime = position;
      label('Paused');
    } else if (wind) runWind(wind);
    else if (armed && index >= 0 && !audio.error) play();
    else label('Stopped');
    syncMechanism();
    update();
  }
  function select(active) {
    setPlay(active && Boolean(autoStop?.playing || starting || (wind ? wind.playing : !audio.paused)));
    if (!active) {
      $('#play').removeAttribute('aria-pressed');
      if (wind?.suspended) releaseWind(false);
    } else if (held) applyPause();
  }
  // Let the knob follow the pointer before snapping to the nearest detent.
  function finishDrag(commit) {
    if (!pointer) return;
    const drag = pointer;
    pointer = undefined;
    latch.classList.remove('dragging');
    latch.style.removeProperty('--travel');
    if (commit) setPause(drag.moved ? drag.position >= .5 : !held);
  }
  latch.onpointerdown = e => {
    if (e.button !== 0 || !e.isPrimary) return;
    const travel = latch.getBoundingClientRect().width * .28;
    pointer = {x:e.clientX, travel, position:Number(held), moved:false};
    latch.setPointerCapture(e.pointerId);
  };
  latch.onpointermove = e => {
    if (!pointer || !latch.hasPointerCapture(e.pointerId)) return;
    const dx = pointer.x - e.clientX;
    if (!pointer.moved && Math.abs(dx)<3) return;
    pointer.moved = true;
    pointer.position = Math.min(1,Math.max(0, Number(held)+dx/pointer.travel));
    latch.classList.add('dragging');
    latch.style.setProperty('--travel', -56*pointer.position+'%');
  };
  latch.onpointerup = e => {if (e.isPrimary) finishDrag(true)};
  latch.onpointercancel = latch.onlostpointercapture = () => finishDrag(false);
  latch.onclick = e => {if (!e.detail && !e.pointerType) setPause(!held)};
  latch.onkeydown = e => {
    if (['ArrowLeft','ArrowRight'].includes(e.key)) {
      e.preventDefault();
      setPause(e.key === 'ArrowLeft');
    }
  };
  if (edgePause) {
    edgePause.onclick = () => setPause(!held);
    edgePause.onkeydown = latch.onkeydown;
  }
  function turns() {
    const d = audio.duration;
    if (!Number.isFinite(d) || !d) return 0;
    const t = Math.min(d, Math.max(0, wind && !wind.native ? windPosition(wind) : tapeTime()));
    const {core,r} = reelRadii(t/d);
    return tapeSpeed*t/(Math.PI*(core+r));
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const position = n => 'translateY(' + (-100*n) + '%)';
  const angles = [0,0,0];
  function paint(raw, resetting=false) {
    const value = (raw%1000+1000)%1000;
    const whole = Math.floor(value);
    if (last !== whole) {
      last = whole;
      count.setAttribute('aria-label','Tape counter '+String(whole).padStart(3,'0'));
    }
    // The units drum is driven continuously. A cam carries the next drum
    // across its boundary during the last part of each 9-to-0 rotation.
    const fraction = reduced.matches ? 0 : value-whole;
    const u = Math.max(0, (fraction-.42)/.58);
    const carry = u*u*(3-2*u);
    drums.forEach((drum,i)=>{
      const divisor = 10**(2-i);
      const n = Math.floor(whole/divisor)%10 +
        (i===2 ? fraction : whole%divisor===divisor-1 ? carry : 0);
      const prev = angles[i];
      if (!resetting && prev===n) return;
      angles[i]=n;
      drum.style.transform=position(n);
      if (!resetting || reduced.matches) return;
      drum.getAnimations().forEach(anim=>anim.cancel());
      const end = prev>5 ? 10 : 0;
      drum.animate([{transform:position(prev || .15)},{transform:position(end),offset:.8},
        {transform:position(end===10?9.94:.06),offset:.92},{transform:position(end)}],
        {duration:225+i*46,easing:'cubic-bezier(.26,.1,.28,1)'});
    });
  }
  function tick() {
    if (count.isConnected && !resetTimer) paint(turns()-origin);
  }
  reset.onclick = () => {
    origin = turns();
    reset.classList.add('resetting');
    clearTimeout(resetTimer);
    paint(0,true);
    resetTimer = setTimeout(()=>{resetTimer=null;reset.classList.remove('resetting');tick()},340);
  };
  const thresholds = [-10,-5,0,3,6];
  let lit = 0;
  function level(amplitude) {
    if (!count.isConnected) return;
    const db = 20*Math.log10(amplitude) - 5; // Recorder peak lamps only
    let n = 0;
    while (n < thresholds.length && db >= thresholds[n]) n++;
    if (lit === n) return;
    lit = n;
    lights.forEach((light,i)=>light.classList.toggle('lit',i<n));
  }
  function trackChanged() {
    clearTimeout(resetTimer);
    resetTimer=null;
    reset.classList.remove('resetting');
    drums.forEach(drum=>drum.getAnimations().forEach(anim=>anim.cancel()));
    origin=0;
    setPlay(false);
    paint(0);
  }
  return {setPlay,select,trackChanged,tick,level,
    get active(){return latch.isConnected},
    get paused(){return latch.isConnected && held},
    get playing(){return armed}
  };
}
const d3 = makeRecorder('#d3Model'), d6c = makeRecorder('#d6cModel');
let recorder = d3;
