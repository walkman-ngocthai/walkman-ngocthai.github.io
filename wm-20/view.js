document.querySelector('#wm20Templates').outerHTML = `
<!-- Store the inactive model outside the document so SVG IDs stay unique. -->
    <template id="otherModel">
      <div class="original" role="img" aria-label="Sony Walkman WM-20">
        <div class="key playCap"></div>
        <div class="key stopCap"></div>
        <div class="key ffCap"></div>
        <div class="key rewCap"></div>
        <div class="photo">
          <img class="sonySticker" src="rendered/sticker.png" alt="" draggable="false" />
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
