// WM-3 shows the two drive spindles behind the glass.
(() => {
  // Mirror a clean section of the DD finish at its native display scale.
  const finish = '<span class="wm3-paint">' + '<span class="paper"></span>'.repeat(4) + '</span>';
  const keys = ['rew','ff','play','stop'].map(key =>
    `<i class="edgeKey ${key}Cap"></i>`).join('');
  document.querySelector('#wm3Templates').outerHTML = `
    <template id="wm3Model">
      <div class="original" role="group" aria-label="Sony Walkman WM-3 with TDK MA-X46">

        <span class="wm3-shell">${finish}</span>
        <span class="wm3-bay"></span>
        <span class="wm3-window"></span>
        <span class="wm3-lid">
          <span class="wm3-cover">
            <span class="wm3-shell">${finish}</span>
            <span class="wm3-bezel"></span>
          </span>
          <span class="wm3-glass"></span>
        </span>
        <button type="button" id="wm3Door" aria-label="Open cassette lid" aria-expanded="false"></button>
        <button type="button" class="wm3-edge" aria-label="Stop / Eject">
          <span class="stopCap"></span>
        </button>
        <button type="button" class="wm3-toggle side-toggle" aria-label="Side controls" aria-expanded="false" aria-controls="wm3Side"></button>
        <span id="wm3Side" class="wm3-side" role="group" aria-label="Side controls">
          <label class="wm3-volume"><input type="range" min="0" max="10" value="10" step="0.1" aria-label="Left volume"><i></i></label>
          <label class="wm3-volume"><input type="range" min="0" max="10" value="10" step="0.1" aria-label="Right volume"><i></i></label>
        </span>
      </div>
      <div class="backcase" role="img" aria-hidden="true" aria-label="Sony Walkman WM-3 rear view">${finish}${keys}</div>
    </template>
    <template id="wm3Icons">
      <svg viewBox="0 0 32 28" aria-hidden="true">
        <rect x="7" y="2" width="17" height="24" rx="1.4"/>
        <path d="M20.5 2v24M7 6h13M10 8h5m-5 15h7m8-17v4" stroke-width="1.3"/>
        <rect x="10" y="10" width="6" height="11" rx=".5" stroke-width="1.25"/>
        <path d="M13 13h.1M13 18h.1" stroke-linecap="round"/>
      </svg>
      <svg viewBox="0 0 32 28" aria-hidden="true">
        <rect x="8" y="2" width="17" height="24" rx="1.4"/>
        <path d="M11 2v24m0-22h14M14 26v-5h11m-7-1h2M23 6v13M7 6v4" stroke-width="1.3"/>
      </svg>
    </template>`;
  const body = document.querySelector('#wm3Model').content;
  const front = body.querySelector('.original');
  const tape = createExposedCassette();
  // Scale both axes equally inside the rotated cassette opening.
  tape.setAttribute('preserveAspectRatio', 'xMidYMid slice');
  front.querySelector('.wm3-window').append(tape);
  const door = front.querySelector('#wm3Door');
  door.onclick = () => {
    if (stage.classList.contains('rear')) {
      chooseView(false);
      syncViewLabels();
    }
    const open = front.classList.toggle('wm3-open');
    door.setAttribute('aria-expanded', String(open));
    door.setAttribute('aria-label', open ? 'Close cassette lid' : 'Open cassette lid');
  };
  const edge = front.querySelector('.wm3-edge');
  edge.onpointerdown = event => {
    if (event.isPrimary && event.button === 0) showStopPress();
  };
  edge.onclick = () => stopKey.click();
  const side = body.querySelector('.wm3-side');
  side.onclick = e => e.stopPropagation();
  for (const knob of side.querySelectorAll('input')) {
    knob.oninput = () => {
      knob.parentElement.style.setProperty('--travel', (10-knob.valueAsNumber)*5.1+'%');
      syncStereoVolume();
    };
  }
})();
