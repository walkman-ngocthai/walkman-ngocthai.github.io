// The molded shell is pre-rendered. Keep the keys and cassette hubs live.
(() => {
  document.querySelector('#f5Templates').outerHTML = `
  <template id="f5Model">
    <div class="original" role="img" aria-label="Sony Sports Walkman WM-F5">
      <svg class="f5-art" viewBox="0 0 562 710" aria-hidden="true">
        <defs>
          <linearGradient id="f5Silver" x1=".2" x2=".7" y2="1">
            <stop stop-color="#fff"/><stop offset=".22" stop-color="#e3e2e6"/><stop offset=".65" stop-color="#c7c6cf"/><stop offset="1" stop-color="#9998a5"/>
          </linearGradient>
          <linearGradient id="f5Teal" x2="0" y2="1">
            <stop stop-color="#45d6c3"/><stop offset=".32" stop-color="#12a89e"/><stop offset=".85" stop-color="#04776e"/><stop offset="1" stop-color="#085c53"/>
          </linearGradient>
        </defs>
        <g class="ffCap"><circle cx="302" cy="186" r="15" fill="url(#f5Silver)"/></g>
        <g class="rewCap"><circle cx="353" cy="140" r="15" fill="url(#f5Silver)"/></g>
        <g transform="translate(290 276) rotate(-41) scale(.93)">
          <g class="playCap"><path d="M-39 -7L19 -31Q29 -34 29 -22V22Q29 34 19 31L-39 7Q-48 0 -39 -7" fill="url(#f5Teal)"/></g>
        </g>
        <g transform="translate(415 257) rotate(-41)">
          <g class="stopCap"><rect x="-50" y="-15" width="100" height="30" rx="15" fill="url(#f5Silver)"/>
            <rect x="-34" y="-7" width="14" height="14" fill="#24212b"/>
            <text x="-10" y="6.5" fill="#211e2a" font-family="Arial" font-size="18" letter-spacing="1">OFF</text>
          </g>
        </g>
      </svg>
    </div>
    <div class="backcase" aria-hidden="true" role="img" aria-label="WM-F5 cassette window">
      <svg class="f5-art" viewBox="0 0 720 610" aria-hidden="true">
        <g id="f5Cassette"></g>
        <defs><linearGradient id="f5Glass" x2=".2" y2="1"><stop stop-color="#fff" stop-opacity=".15"/><stop offset=".55" stop-color="#aaa" stop-opacity=".08"/><stop offset="1" stop-color="#14131c" stop-opacity=".24"/></linearGradient></defs>
        <rect x="143" y="213" width="417" height="92" rx="14" fill="url(#f5Glass)"/>
        <g id="f5Decal" transform="translate(226 288) rotate(-90) scale(.215) translate(-80 -933)" opacity=".94"></g>
      </svg>
    </div>
  </template>
  <template id="f5Icons">
    <svg viewBox="0 0 32 28" aria-hidden="true" stroke-width="1.6">
      <rect x="6" y="3" width="20" height="23" rx="2"/><path d="M4 8v13M17 1h3m2 0h2M9 6h5M9 22h14"/>
      <rect x="12" y="9" width="13" height="7" rx="3.5" transform="rotate(-41 18 12)"/>
    </svg>
    <svg viewBox="0 0 32 28" aria-hidden="true" stroke-width="1.6">
      <rect x="2" y="3" width="28" height="22" rx="2"/><rect x="7" y="10" width="18" height="5" rx="1.5"/>
      <path d="M7 2h18M11 12.5h.1M21 12.5h.1M13 19h6l-2-1.6m2 1.6-2 1.6"/>
    </svg>
  </template>`;
  // Use the same live MA-X46 as the DD. Only one model is mounted at a time.
  const tape = document.querySelector('.backcase > svg').cloneNode(true);
  tape.removeAttribute('style');
  tape.setAttribute('stroke', 'none');
  tape.setAttribute('fill', 'none');
  tape.setAttribute('viewBox', '245 181 918 340');
  for (const [key, value] of Object.entries({x:143, y:213, width:417, height:92}))
    tape.setAttribute(key, value);
  // The F5 window is wider. Keep the hubs round and follow the F5 bezel.
  tape.querySelector('#port path').setAttribute('d',
    'M276 181H1132Q1163 181 1163 233V469Q1163 521 1132 521H276Q245 521 245 469V233Q245 181 276 181Z');
  const ratio = (92 / 340) / (417 / 918);
  // Match the DD reel diameter relative to window width. Let the shallower
  // F5 slot crop the top and bottom of each reel, including the wound tape.
  const correctWidth = x => `translate(${x} 0) scale(${ratio} 1) translate(${-x} 0)`;
  const reelScale = `scale(1 ${1 / ratio})`;
  for (const [filmId, wheelId] of [['supply','wheelL'], ['takeup','wheelR']]) {
    const film = tape.querySelector('#' + filmId);
    const y = film.getAttribute('cy');
    film.setAttribute('transform', `translate(0 ${y}) ${reelScale} translate(0 ${-y})`);
    const hub = tape.querySelector('#' + wheelId).parentElement;
    hub.setAttribute('transform', hub.getAttribute('transform') + ' ' + reelScale);
  }
  tape.querySelector('g[font-weight="bold"]').setAttribute('transform', correctWidth(704));
  tape.querySelector('text[x="1089"]').setAttribute('transform', correctWidth(1089));

  const f5 = document.querySelector('#f5Model').content;
  f5.querySelector('#f5Cassette').append(tape);
  // Use the DD vector dots and hand-drawn lettering, printed vertically in red.
  const decal = document.querySelector(`.original g[aria-label="It's a Sony"]`).cloneNode(true);
  const [dots, lettering] = decal.querySelectorAll(':scope > g');
  dots.setAttribute('fill', '#ff4535');
  lettering.setAttribute('stroke', '#fd4336');
  lettering.setAttribute('stroke-width', '5');
  f5.querySelector('#f5Decal').append(dots, lettering);
})();
