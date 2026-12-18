// WM-2 face and transport controls.
(() => {
  const slot = document.querySelector('#wm2Templates');
  slot.outerHTML = `
    <template id="wm2Model">
      <div class="original" role="img" aria-label="Sony Walkman WM-2"></div>
      <div class="backcase" role="group" aria-label="Sony Walkman WM-2 rear view" aria-hidden="true">
        <div class="wm2-window"></div>
      </div>
    </template>
    <template id="wm2Icons">
      <svg viewBox="0 0 32 28" aria-hidden="true">
        <rect x="7" y="2" width="18" height="24" rx="1.5"/>
        <path d="M9 5h4m-4 18h12M18 2l7 8M15 10l3-2.5m-4 7 4-3.5m2 3 2-1.8" stroke-width="1.5"/>
        <circle cx="22" cy="5" r="1.7"/>
      </svg>
      <svg viewBox="0 0 32 28" aria-hidden="true">
        <rect x="1.5" y="3.4" width="29" height="21.2" rx="1.5"/>
        <path d="M7.6 7h17v4.3a2.8 2.8 0 0 1-2.8 2.8H10.4a2.8 2.8 0 0 1-2.8-2.8Z" stroke-width="1.5"/>
        <g fill="currentColor" stroke="none">
          <circle cx="10.6" cy="11" r="1.4"/>
          <circle cx="21.5" cy="11" r="1.4"/>
        </g>
        <path d="M13 17.7h6.2m-2.2-1.6 2.2 1.6-2.2 1.6M2 21.3h28" stroke-width="1.5"/>
      </svg>
    </template>`;
  const body = document.querySelector('#wm2Model').content;
  // Reuse the complete DD controls, including the seated and pressed states.
  const keys = document.querySelector('.original svg.face').cloneNode(true);
  keys.setAttribute('viewBox','0 0 536 735');
  // The cap catches light on the opposite edge to the recessed metal.
  function tint(id, colors, attributes = {}) {
    const gradient = keys.querySelector('#' + id);
    for (const [name,value] of Object.entries(attributes)) gradient.setAttribute(name,value);
    gradient.querySelectorAll('stop').forEach((stop,i) => stop.setAttribute('stop-color',colors[i]));
  }
  const across = {x1:0,y1:0,x2:0,y2:1};
  tint('metal', ['#b5b4c1','#ebeaf1','#d5d4de','#b2b1bc','#9695a0'], across);
  tint('edge', ['#fcfbff','#c4c3cd','#888794','#ceccd1'], across);
  tint('floor', ['#222127','#0b0b11','#0c0c11','#1b1920'], across);
  tint('pin', ['#fff','#b2b1bc','#95949e','#66656a'], {cx:'.45',cy:'.2',r:'.87'});
  keys.querySelector('#pin stop:nth-child(2)').setAttribute('offset','.65');
  tint('flatMetal', ['#8c8b95','#c3c3cc','#aaa9b5','#898894'], across);
  keys.querySelectorAll('.ffCap circle[r="25"], .rewCap circle[r="25"]').forEach(ring => ring.remove());
  tint('green', ['#00a447','#00883a','#005627']);
  keys.querySelectorAll('.playCap path, .stopCap path').forEach(path => path.setAttribute('stroke','#191823'));
  // Centres in the unrotated panel, shared with wm2Caps in tools/render.html.
  const positions = {ff:[-35,212], rew:[43,212], play:[-101,286], stop:[8,357]};
  for (const [name,[x,y]] of Object.entries(positions)) {
    const key = keys.querySelector('.'+name+'Cap');
    const mount = key.closest('g[transform^="translate"]');
    mount.setAttribute('transform', 'translate(181 -16) rotate(-40.5) translate('+x+' '+y+') scale(.5)');
    // Replace DD tilt and oversized seat with one fixed, concentric socket.
    if (key.parentElement !== mount) key.parentElement.removeAttribute('transform');
    mount.querySelector(':scope > .seated')?.remove();
    const socket = key.firstElementChild.cloneNode(false);
    socket.setAttribute('class','wm2-socket');
    socket.setAttribute('fill','url(#floor)');
    socket.setAttribute('stroke','url(#floor)');
    socket.setAttribute('stroke-width','12');
    key.before(socket);
  }
  // Same stroke, height and baseline as the original PLAY lettering.
  keys.querySelector('.playCap path').setAttribute('d',
    'M-8 4.5v-9h6.5M-8 0h5.5M.5-4.5l2.4 9h.6L6-4h.5l2.5 8.5h.6l2.4-9M15-4.5v9h3.3c5.8 0 5.8-9 0-9Z');
  body.querySelector('.original').append(keys);
  // Crop the shared tape to the 412 x 173 opening at the DD scale.
  // The reel centres are at x=428 and x=970 in the 1408-unit cassette.
  const tape = createCassette();
  const scale = 1408 / 735;
  const width = 412 * scale, height = 173 * scale;
  tape.setAttribute('viewBox', [699 - width/2, 351 - height/2, width, height].join(' '));
  tape.setAttribute('preserveAspectRatio', 'xMidYMid slice');
  body.querySelector('.wm2-window').append(tape);
})();
