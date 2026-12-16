(() => {
  // Match the D3's DD finish. The artwork above it retains the original controls.
  const finish = '<span class="d3-paint" aria-hidden="true">' + '<span class="paper"></span>'.repeat(4) + '</span>';
  document.querySelector('#d6cTemplates').outerHTML = `
    <template id="d6cModel">
      <div class="original" aria-label="Sony Walkman Professional WM-D6C" role="group">
        <span class="d6Front">${finish}</span>
        <span class="d6Lid">${finish}</span>
        <button id="d6Door" aria-label="Open cassette lid" aria-expanded="false"></button>
        <span class="meterSwitch" data-mode="peak">
          <i aria-hidden="true"></i>
          <input type="range" min="0" max="2" step="1" value="0" aria-label="Meter mode" aria-valuetext="Peak">
        </span>
        <button type="button" class="side-toggle" aria-label="Side controls" aria-expanded="false" aria-controls="d6Side"></button>
        <span id="d6Side" class="d6Side" role="group" aria-label="Side controls">${finish}
        </span>
        <span class="stopCap"></span><span class="playCap"></span>
        <span class="rewCap"></span><span class="ffCap"></span>
      </div>
      <div class="backcase" aria-hidden="true" role="group" aria-label="Sony WM-D6C back"><span class="d6Back">${finish}</span><span class="playCap"></span><span class="rewCap"></span><span class="ffCap"></span></div>
    </template>
    <template id="d6cIcons">
      <svg viewBox="0 0 32 28" aria-hidden="true"><rect x="1" y="5" width="30" height="17" rx="2"/><rect x="9" y="9" width="14" height="6" rx="1"/><path d="M4 8h3m-3 11h7m16-10v8m-10 2h7"/></svg>
      <svg viewBox="0 0 32 28" aria-hidden="true"><rect x="1" y="5" width="30" height="17" rx="2"/><path d="M5 9h.4M5 18h.4M27 9h.4M27 18h.4M10 17h6"/></svg>
    </template>`;
  const front = document.querySelector('#d6cModel').content.querySelector('.original');
  const tape = createExposedCassette();
  front.querySelector('.d6Front').after(tape);
  const parts = document.querySelector('#d3Model').content;
  for (const selector of ['.d3Levels','#d3Count','#d3Reset','#d3Pause'])
    front.append(parts.querySelector(selector).cloneNode(true));
  const meter = front.querySelector('.meterSwitch');
  const selector = meter.querySelector('input');
  meter.onclick = event => event.stopPropagation();
  selector.oninput = () => {
    const mode = ['Peak','Off','Battery'][selector.valueAsNumber];
    meter.dataset.mode = mode.toLowerCase();
    selector.setAttribute('aria-valuetext', mode);
  };
  const side = front.querySelector('.d6Side');
  side.append(front.querySelector('#d3Pause'));
  side.onclick = event => event.stopPropagation();
  const door = front.querySelector('#d6Door');
  door.onclick = () => {
    const open = front.classList.toggle('d6open');
    door.setAttribute('aria-expanded', String(open));
    door.setAttribute('aria-label', open ? 'Close cassette lid' : 'Open cassette lid');
  };
})();
