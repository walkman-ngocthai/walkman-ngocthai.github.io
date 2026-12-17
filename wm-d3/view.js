(() => {
  const casing = '<span class="d3-shell" aria-hidden="true"><span class="d3-paint">' +
    '<span class="paper"></span>'.repeat(4) + '</span></span>';
  const digits = '<span><b>0<br>1<br>2<br>3<br>4<br>5<br>6<br>7<br>8<br>9<br>0</b></span>';
  document.querySelector('#d3Templates').outerHTML = `
    <template id="d3Model">
      <div class="original" aria-label="Sony Walkman Professional WM-D3" role="group">
        ${casing}
        <svg class="d3Keys" viewBox="0 0 1080 710" aria-hidden="true">
          <defs>
            <linearGradient id="cap3" x2=".1" y2="1">
              <stop stop-color="#57595c"/><stop offset=".14" stop-color="#35383b"/>
              <stop offset=".8" stop-color="#242628"/><stop offset="1" stop-color="#454749"/>
            </linearGradient>
          </defs>
          <g transform="translate(643 390) rotate(47)">
            <g class="playCap"><path d="M48 -24H-45a24 24 0 0 0 0 48H48Z" fill="url(#cap3)"/>
            <path d="M-15 0L7 -10V10Z" fill="#e6e7e4"/></g>
          </g>
          <g transform="translate(664 540) rotate(47)">
            <g class="stopCap"><rect x="-74" y="-22" width="148" height="44" rx="22" fill="url(#cap3)"/>
            <rect x="-9" y="-9" width="18" height="18" fill="#dedfda"/></g>
          </g>
          <g transform="translate(786 423) rotate(47)">
            <g class="ffCap"><path d="M-5 -21H-75a21 21 0 0 0 0 42H-5Z" fill="url(#cap3)"/>
            <path d="M-70 0l20 -9V9ZM-50 0l20 -9V9Z" fill="#dedfda"/></g>
            <g class="rewCap"><path d="M5 -21H75a21 21 0 0 1 0 42H5Z" fill="url(#cap3)"/>
            <path d="M70 0l-20 -9V9ZM50 0l-20 -9V9Z" fill="#dedfda"/></g>
          </g>
        </svg>
        <span class="meterSwitch" data-mode="peak">
          <i aria-hidden="true"></i>
          <input type="range" min="0" max="2" step="1" value="0" aria-label="Meter mode" aria-valuetext="Peak">
        </span>
        <div class="d3Levels" aria-hidden="true">${'<i></i>'.repeat(5)}</div>
        <div id="d3Count" role="img" aria-label="Tape counter 000">${digits.repeat(3)}</div>
        <button id="d3Reset" aria-label="Reset tape counter"><i></i></button>
        <button id="d3Pause" aria-label="Pause tape" aria-pressed="false"><i></i></button>
      </div>
      <div class="backcase" aria-hidden="true" role="group" aria-label="Sony WM-D3 cassette window">${casing}</div>
    </template>
    <template id="d3Icons">
      <svg viewBox="0 0 32 28" aria-hidden="true"><rect x="2" y="5" width="28" height="18" rx="2"/><path d="M5 8h5m-5 12h6m3-12h13m-12 3h11m-10 3 6 6m0-6 4 4m-11 0 2 2"/></svg>
      <svg viewBox="0 0 32 28" aria-hidden="true"><rect x="2" y="5" width="28" height="18" rx="2"/><rect x="8" y="8" width="18" height="8" rx="1"/><circle cx="12" cy="12" r="1"/><circle cx="22" cy="12" r="1"/><path d="M14 19h6"/></svg>
    </template>`;
  const tape = createCassette();
  tape.querySelector('#port path').setAttribute('d','M240 180H1170V530H240Z');
  // Match the rectangular D3 opening without squashing the spindles.
  for (const id of ['supply','takeup','wheelL','wheelR']) {
    const node = tape.querySelector('#'+id);
    const stretch = 'scale(1 1.2)';
    if (id.startsWith('wheel')) {
      const spindle = node.parentElement;
      spindle.setAttribute('transform', spindle.getAttribute('transform')+' '+stretch);
    } else node.setAttribute('transform','translate(0 351) '+stretch+' translate(0 -351)');
  }
  document.querySelector('#d3Model').content.querySelector('.backcase').append(tape);
})();
