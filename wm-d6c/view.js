(() => {
  const caps = '<span class="d6Keys" aria-hidden="true">' +
    ['stop','pause','play','rew','ff'].map(key => '<span class="'+key+'Cap"></span>').join('') + '</span>';
  document.querySelector('#d6cTemplates').outerHTML = `
    <template id="d6cModel">
      <div class="original" aria-label="Sony Walkman Professional WM-D6C" role="group">
        <span class="d6Front"></span>
        <span class="d6Lid"></span>
        <button id="d6Door" aria-label="Open cassette lid" aria-expanded="false"></button>
        <button type="button" class="side-toggle" aria-label="Side controls" aria-expanded="false" aria-controls="d6Side"></button>
        <span id="d6Side" class="d6Side" role="group" aria-label="Side controls">${caps}
          <span class="d6Volume">
            <svg viewBox="0 0 327 46" aria-hidden="true">
              <defs>
                <linearGradient id="sliderFace" x2="0" y2="1">
                  <stop stop-color="#454548"/><stop offset=".08" stop-color="#303033"/>
                  <stop offset=".8" stop-color="#242427"/><stop offset="1" stop-color="#18181a"/>
                </linearGradient>
                <pattern id="ribs" patternUnits="userSpaceOnUse" width="8.4" height="44">
                  <path d="M1 1V43" stroke="#111113" stroke-width="2.6"/>
                  <path d="M3 1V43" stroke="#535355" stroke-width="1.5"/>
                </pattern>
              </defs>
              <rect width="327" height="46" rx="1.5" fill="#0b0b0c"/>
              <rect x="1" y="1" width="325" height="43" rx="1" fill="url(#sliderFace)"/>
              <rect x="5" y="1" width="224" height="43" fill="url(#ribs)"/>
              <rect x="297.6" y="2" width="5.2" height="40" rx="1" fill="#fffbed"/>
            </svg>
            <input type="range" min="0" max="10" step="0.1" value="10" aria-label="Headphone volume">
          </span>
        </span>
        ${caps}
        <button type="button" class="d6Edge" id="d6Stop" aria-label="Stop / Eject (front)"></button>
        <button type="button" class="d6Edge" id="d6Pause" aria-label="Pause tape (front)" aria-pressed="false"></button>
      </div>
      <div class="backcase" aria-hidden="true" role="group" aria-label="Sony WM-D6C back">
        <span class="d6Back"></span>
        <span class="d6Keys" aria-hidden="true">
          <span class="playCap"></span><span class="rewCap"></span><span class="ffCap"></span>
        </span>
      </div>
    </template>
    <template id="d6cIcons">
      <svg viewBox="0 0 32 28" aria-hidden="true"><rect x="1" y="5" width="30" height="17" rx="2"/><rect x="9" y="9" width="14" height="6" rx="1"/><path d="M4 8h3m-3 11h7m16-10v8m-10 2h7"/></svg>
      <svg viewBox="0 0 32 28" aria-hidden="true"><rect x="1" y="5" width="30" height="17" rx="2"/><path d="M5 9h.4M5 18h.4M27 9h.4M27 18h.4M10 17h6"/></svg>
    </template>`;
  const front = document.querySelector('#d6cModel').content.querySelector('.original');
  // Use the same stop/eject action even when the lower panel is folded away.
  front.querySelector('#d6Stop').onclick = () => stopKey.click();
  const tape = createExposedCassette();
  front.querySelector('.d6Front').after(tape);
  const parts = document.querySelector('#d3Model').content;
  for (const selector of ['.meterSwitch','.d3Levels','#d3Count','#d3Reset','#d3Pause'])
    front.append(parts.querySelector(selector).cloneNode(true));
  const side = front.querySelector('.d6Side');
  const volume = side.querySelector('.d6Volume input');
  volume.oninput = () => {
    volume.parentElement.style.setProperty('--volume', volume.value);
    syncStereoVolume();
  };
  // Keep the grabbed point under the pointer across the full length of the bar.
  const rail = volume.parentElement;
  const grip = rail.querySelector('svg');
  let drag;
  rail.onpointerdown = event => {
    if (event.button !== 0 || !event.isPrimary) return;
    event.preventDefault();
    volume.focus({preventScroll:true});
    rail.setPointerCapture(event.pointerId);
    const bar = grip.getBoundingClientRect();
    const travel = rail.getBoundingClientRect().width - bar.width;
    if (event.clientX < bar.left || event.clientX > bar.right) {
      volume.value = event.clientX < bar.left ? 0 : 10;
      volume.oninput();
    }
    drag = {id:event.pointerId, x:event.clientX, value:volume.valueAsNumber, travel};
  };
  rail.onpointermove = event => {
    if (drag?.id !== event.pointerId || !drag.travel) return;
    volume.value = drag.value + (event.clientX - drag.x) * 10 / drag.travel;
    volume.oninput();
  };
  rail.onlostpointercapture = () => { drag = null; };
  side.append(front.querySelector('#d3Pause'));
  side.onclick = event => event.stopPropagation();
})();
