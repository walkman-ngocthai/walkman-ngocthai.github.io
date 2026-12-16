// The printed WM-50 face sits over the moving cassette.
(() => {
  const keys = ['play','stop','ff','rew'].map(key =>
    `<i class="edgeKey ${key}Cap"></i>`).join('');
  document.querySelector('#wm50Templates').outerHTML = `
    <template id="wm50Model">
      <div class="original" role="img" aria-label="Sony Walkman WM-50 with TDK MA-X46">
        <svg viewBox="0 0 760 980" aria-hidden="true">
          <defs>
            <linearGradient id="wm50Pane" x1=".1" y1="0" x2=".9" y2=".32">
              <stop stop-color="#13131e" stop-opacity=".54"/>
              <stop offset=".16" stop-color="#bfcfe2" stop-opacity=".22"/>
              <stop offset=".27" stop-color="#38374a" stop-opacity=".33"/>
              <stop offset=".68" stop-color="#25212a" stop-opacity=".28"/>
              <stop offset="1" stop-color="#090619" stop-opacity=".58"/>
            </linearGradient>
          </defs>
          <rect x="36" y="76" width="435" height="836" rx="152" fill="#151721"/>
          <rect x="116" y="45" width="327" height="890" rx="24" fill="#36353c"/>
          <g id="wm50Tape" transform="translate(281 491) rotate(-90) scale(.642) translate(-699 -351)"></g>
          <path d="M130 461h296m-296 15h296m-296 15h296m-296 15h296m-296 15h296" stroke="#ccc" opacity=".17" stroke-width="2.5"/>
          <rect x="36" y="76" width="435" height="836" rx="152" fill="url(#wm50Pane)"/>
        </svg>
        ${keys}
      </div>
      <div class="backcase" role="img" aria-hidden="true" aria-label="Sony Walkman WM-50 rear view">${keys}</div>
    </template>
    <template id="wm50Icons">
      <svg viewBox="0 0 32 28" aria-hidden="true">
        <rect x="6" y="2" width="20" height="24" rx="2"/>
        <path d="M22 2v24M16 5h3m8 2v1m0 2v1m0 2v1m0 2v1" stroke-width="1.3"/>
        <rect x="8.7" y="6" width="10" height="17" rx="5" stroke-width="1.3"/>
        <g fill="currentColor" stroke="none"><circle cx="14" cy="11" r="2"/><circle cx="14" cy="18" r="2"/></g>
      </svg>
      <svg viewBox="0 0 32 28" aria-hidden="true">
        <rect x="6" y="2" width="20" height="24" rx="2"/>
        <circle cx="10" cy="6" r="2" stroke-width="1.3"/>
        <path d="M15 5l6 6m-6 -2l6 6m-6 -2l6 6m-6 -2l6 6m2 -20v22" stroke-width="1.3"/>
      </svg>
    </template>`;
  const art = document.querySelector('#wm50Model').content;
  mountVerticalTape(art, '#wm50Tape');

  // Preserve the fixed bearings and glass above the two rotating layers.
  const tape = art.querySelector('#wm50Tape');
  const base = tape.ownerSVGElement;
  const glass = base.cloneNode(false);
  const bearings = tape.cloneNode(false);
  bearings.removeAttribute('id');
  glass.append(bearings);
  while (tape.nextElementSibling) glass.append(tape.nextElementSibling);
  const box = base.viewBox.baseVal;
  const pose = tape.transform.baseVal.consolidate().matrix;
  for (const wheel of tape.querySelectorAll('#wheelL, #wheelR')) {
    const spindle = wheel.parentElement;
    const m = pose.multiply(spindle.transform.baseVal.consolidate().matrix);
    const side = 348 * Math.hypot(m.a, m.b);
    const layer = document.createElement('span');
    layer.id = wheel.id;
    layer.className = 'hub-layer';
    layer.setAttribute('aria-hidden', 'true');
    Object.assign(layer.style, {
      left: (m.e-side/2)*100/box.width+'%', top: (m.f-side/2)*100/box.height+'%',
      width: side*100/box.width+'%', height: side*100/box.height+'%'
    });
    const hub = base.cloneNode(false);
    hub.setAttribute('viewBox', '-174 -174 348 348');
    hub.append(wheel.firstElementChild);
    layer.append(hub);
    base.after(layer);
    wheel.remove();
    bearings.append(spindle);
  }
  base.parentElement.append(glass);
})();
