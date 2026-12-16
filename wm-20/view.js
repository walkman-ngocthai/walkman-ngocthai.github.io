document.querySelector('#wm20Templates').outerHTML = `
<!-- Store the inactive model outside the document so SVG IDs stay unique. -->
    <template id="otherModel">
      <div class="original" role="img" aria-label="Sony Walkman WM-20">
        <div class="key playCap"></div>
        <div class="key stopCap"></div>
        <div class="key ffCap"></div>
        <div class="key rewCap"></div>
        <div class="photo">
          <svg class="sonySticker" aria-hidden="true" viewBox="35 894 372 409">
            <defs>
              <linearGradient id="labelInk" x2=".25" y2="1">
                <stop stop-color="#fa854d" />
                <stop offset="1" stop-color="#f27640" />
              </linearGradient>
            </defs>
            <g aria-label="It's a Sony">
              <rect
                x="35"
                y="894"
                width="372"
                height="409"
                rx="0"
                stroke-linejoin="miter"
                fill="#010206"
                fill-opacity=".04"
                stroke="#09090a"
                stroke-opacity=".58"
                stroke-width="2"
              />
              <rect
                x="36.5"
                y="895.5"
                width="369"
                height="406"
                rx="0"
                stroke-linejoin="miter"
                fill="none"
                stroke="#fff"
                stroke-opacity=".18"
                stroke-width="2.2"
              />
              <g transform="translate(5 1) scale(.97 1)" fill="url(#labelInk)">
                <circle cx="80" cy="933" r="9" />
                <circle cx="126" cy="933" r="12.5" />
                <circle cx="172" cy="933" r="14.5" />
                <circle cx="217" cy="933" r="16.5" />
                <circle cx="263" cy="933" r="18" />
                <circle cx="309" cy="933" r="18.5" />
                <circle cx="80" cy="977" r="9" />
                <circle cx="126" cy="977" r="12.5" />
                <circle cx="172" cy="977" r="14.5" />
                <circle cx="217" cy="977" r="16.5" />
                <circle cx="263" cy="977" r="18" />
                <circle cx="80" cy="1021" r="9" />
                <circle cx="126" cy="1021" r="12.5" />
                <circle cx="172" cy="1021" r="14.5" />
                <circle cx="217" cy="1021" r="16.5" />
                <circle cx="263" cy="1021" r="18" />
                <circle cx="80" cy="1065" r="9" />
                <circle cx="126" cy="1065" r="12.5" />
                <circle cx="172" cy="1065" r="14.5" />
                <circle cx="217" cy="1065" r="16.5" />
                <circle cx="263" cy="1065" r="18" />
                <circle cx="309" cy="1065" r="18.5" />
                <circle cx="80" cy="1109" r="9" />
                <circle cx="126" cy="1109" r="12.5" />
                <circle cx="172" cy="1109" r="14.5" />
                <circle cx="217" cy="1109" r="16.5" />
                <circle cx="263" cy="1109" r="18" />
                <circle cx="309" cy="1109" r="18.5" />
                <circle cx="354" cy="1109" r="19" />
                <circle cx="80" cy="1153" r="9" />
                <circle cx="126" cy="1153" r="12.5" />
                <circle cx="172" cy="1153" r="14.5" />
                <circle cx="217" cy="1153" r="16.5" />
                <circle cx="263" cy="1153" r="18" />
                <circle cx="309" cy="1153" r="18.5" />
                <circle cx="354" cy="1153" r="19" />
                <circle cx="80" cy="1197" r="9" />
                <circle cx="126" cy="1197" r="12.5" />
                <circle cx="172" cy="1197" r="14.5" />
                <circle cx="217" cy="1197" r="16.5" />
                <circle cx="263" cy="1197" r="18" />
                <circle cx="309" cy="1197" r="18.5" />
              </g>
              <g
                transform="translate(6 -94) scale(.98 1.075)"
                fill="none"
                stroke="#ad6357"
                stroke-width="3.5"
                stroke-linejoin="round"
                stroke-linecap="round"
              >
                <path
                  d="M79 1227v45 M94 1229v36q0 9 8 6 M86 1238h16 M106 1227v5l-2 5
M130 1246c-1-12-24-11-24 0 0 12 25 5 25 17 0 12-26 13-27-1
M151 1247c0-13 25-13 25-1v22q0 4 4 3 M176 1248c0 8-26 1-26 15 0 13 26 11 26-3
M230 1238c-2-17-31-15-31-1 0 17 32 7 32 23 0 17-33 17-34 0
M266 1255a15 17 0 1 1-30 0 15 17 0 1 1 30 0
M272 1238v34 M272 1251c0-16 24-19 24-2v23
M300 1238l14 34 M328 1238l-16 39q-3 8-11 6"
                />
              </g>
            </g>
          </svg>
        </div>
      </div>
      <div
        class="backcase"
        role="img"
        aria-label="Sony Walkman WM-20 rear illustration"
        aria-hidden="true"
      >
        <div class="key playCap"></div>
        <div class="key stopCap"></div>
        <div class="key ffCap"></div>
        <div class="key rewCap"></div>
      </div>
    </template>
    <template id="otherIcons"
      ><svg aria-hidden="true" viewBox="0 0 26 22">
        <rect x="1.5" y="3.5" width="23" height="17" rx="2" />
        <path d="M5 2V1m3 1V1m3 1V1m3 1V1M2 8h22" />
        <rect x="5" y="11.2" width="16" height="6.2" rx="3.1" />
        <path d="M9 14.3h.5m7 0h.5" /></svg
      ><svg aria-hidden="true" viewBox="0 0 26 22">
        <rect x="1.5" y="3.5" width="23" height="17" rx="2" />
        <path d="M12 2V1m3 1V1m3 1V1m3 1V1M2 15.8h22M5 12h6M5 9.4h4" />
        <circle cx="19" cy="8.5" r="2.6" /></svg
    ></template>
`;

// The WM-20 bezel has a rounded slot and a softer reflection.
(() => {
  const tape = createCassette();

  tape.querySelector('#port').outerHTML = `
    <clipPath id="port"><rect x="245" y="181" width="918" height="340" rx="56" /></clipPath>
    <path
      id="tapeOpening"
      d="M245 304 Q245 239 310 239 H1098 Q1163 239 1163 304 V398 Q1163 463 1098 463 H310 Q245 463 245 398Z"
    />
    <filter
      id="rimShadow"
      x="-10%"
      y="-25%"
      width="120%"
      height="150%"
      color-interpolation-filters="sRGB"
    >
      <feGaussianBlur stdDeviation="7" />
    </filter>
`;
  tape.querySelector('#slot').innerHTML = '<use href="#tapeOpening"/>';
  tape.querySelector('#shell').setAttribute('x2','0');
  tape.querySelector('#glass').outerHTML = `
    <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#fff" stop-opacity=".025" />
      <stop offset=".5" stop-color="#fff" stop-opacity=".045" />
      <stop offset="1" stop-color="#fff" stop-opacity=".025" />
    </linearGradient>
`;
  const port = tape.querySelector('g[clip-path="url(#port)"]');
  port.querySelector('rect[y="181"]').remove();
  for (const label of port.querySelectorAll('rect[x="1051"]')) {
    label.setAttribute('x','1041');
    label.setAttribute('y','187');
  }
  const side = port.querySelector('text');
  side.setAttribute('x','1079');
  side.setAttribute('y','227');
  const slot = port.querySelector('g[clip-path="url(#slot)"]');
  slot.querySelector('rect[y="238"]').remove();
  slot.lastElementChild.remove();
  slot.insertAdjacentHTML('beforeend','<use href="#tapeOpening" fill="none" stroke="#030713" stroke-width="25" opacity=".85" filter="url(#rimShadow)"/>');
  slot.insertAdjacentHTML('afterend','<use href="#tapeOpening" fill="none" stroke="#070f1c" stroke-width="4"/>');
  // The rim blur and glass are fixed. Composite the hubs below them.
  const shell = document.createElement('span');
  shell.className = 'cassette';
  shell.setAttribute('aria-hidden','true');
  const windowLayer = document.createElement('span');
  windowLayer.className = 'reel-slot';
  const glass = tape.cloneNode(false);
  const pane = port.cloneNode(false);
  const bearings = slot.cloneNode(false);
  glass.append(pane);
  pane.append(bearings);
  while (slot.nextElementSibling) pane.append(slot.nextElementSibling);
  const lastSpindle = slot.querySelector('#wheelR').parentElement;
  while (lastSpindle.nextElementSibling) bearings.append(lastSpindle.nextElementSibling);
  for (const wheel of slot.querySelectorAll('#wheelL, #wheelR')) {
    const spindle = wheel.parentElement;
    const center = spindle.transform.baseVal.consolidate().matrix.e;
    const hub = tape.cloneNode(false);
    hub.setAttribute('viewBox','-174 -174 348 348');
    hub.append(wheel.firstElementChild);
    const layer = document.createElement('span');
    layer.className = 'hub-layer';
    layer.id = wheel.id;
    layer.style.left = (center - 245 - 174) * 100 / 918 + '%';
    layer.append(hub);
    windowLayer.append(layer);
    wheel.remove();
    bearings.prepend(spindle);
  }
  shell.append(tape,windowLayer,glass);
  document.querySelector('#otherModel').content.querySelector('.photo').prepend(shell);
})();
