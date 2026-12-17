document.querySelector('#ddViews').outerHTML = `
<button id="portrait" aria-pressed="true" aria-label="Front">
  <svg viewBox="0 0 32 28" aria-hidden="true">
    <rect x="7" y="1.6" width="18" height="24.8" rx="1.3" stroke-width="1.7" />
    <path d="M9.6 5h4.2M10 23.4h9.3m2.1 0h.8" stroke-width="1.45" />
    <path d="M16.2 7.9 19 5.5M15.8 12.6l6.5-5.5m-2.9 6 3-2.5" stroke-width="1.65" />
    <circle cx="22.3" cy="7.1" r="1.25" fill="currentColor" stroke="none" />
    <path stroke-width="1.5" d="M10.2 17.4h.1m2.2 0h.1m-2.4 2.5h.1m2.2 0h.1m2.2 0h.1" /></svg
  ><span>Front</span>
</button>
<button id="landscape" aria-pressed="false" aria-label="Back">
  <svg viewBox="0 0 32 28" aria-hidden="true">
    <rect x="1.4" y="3.4" width="29.2" height="21.2" rx="1.4" stroke-width="1.7" />
    <path d="M6.2 7.5h19.6V12q0 2.8-2.8 2.8H9q-2.8 0-2.8-2.8Z" stroke-width="1.5" />
    <g stroke-width="1.5">
      <circle cx="10.8" cy="11.3" r="1.65" />
      <circle cx="21.2" cy="11.3" r="1.65" />
      <path d="M13 18.3h6m-2-1.5 2.3 1.5-2.3 1.5M13.3 22h5.4" />
    </g></svg
  ><span>Back</span>
</button>
`;
document.querySelector('#ddBody').outerHTML = `
<div class="original" role="img" aria-label="Sony Walkman WM-DD">
          <!-- Only moving keys remain live over the pre-rendered case. -->
          <img class="face" src="wm-dd/face.webp" alt="" draggable="false" />
          <svg class="face" viewBox="0 0 1070 1470" aria-hidden="true">
            <defs>
              <linearGradient id="floor" x1=".2" y1="0" x2=".4" y2="1">
                <stop stop-color="#272729" />
                <stop offset=".25" stop-color="#333336" />
                <stop offset=".8" stop-color="#363639" />
                <stop offset="1" stop-color="#28282b" />
              </linearGradient>
              <linearGradient id="metal" x1=".28" y1="0" x2=".68" y2="1">
                <stop stop-color="#bcbcbc" />
                <stop offset=".17" stop-color="#eee" />
                <stop offset=".5" stop-color="#d6d6d7" />
                <stop offset=".83" stop-color="#e9e9e9" />
                <stop offset="1" stop-color="#bfbfc0" />
              </linearGradient>
              <linearGradient id="edge" x1="0" y1="0" x2=".25" y2="1">
                <stop stop-color="#f8f8f8" />
                <stop offset=".35" stop-color="#adadae" />
                <stop offset=".78" stop-color="#848485" />
                <stop offset="1" stop-color="#e4e4e5" />
              </linearGradient>
              <radialGradient id="pin">
                <stop stop-color="#ececee" />
                <stop offset=".79" stop-color="#d3d3d5" />
                <stop offset=".9" stop-color="#eeeef0" />
                <stop offset="1" stop-color="#99999b" />
              </radialGradient>
              <radialGradient id="green">
                <stop stop-color="#009944" />
                <stop offset=".88" stop-color="#008f3a" />
                <stop offset="1" stop-color="#04632e" />
              </radialGradient>
              <pattern
                id="grain"
                width="3"
                height="3"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(35)"
              >
                <circle cx="1" cy="1" r=".7" fill="#111" opacity=".24" />
              </pattern>
              <linearGradient id="flatMetal" x1=".35" y1="0" x2=".47" y2="1">
                <stop stop-color="#929295" />
                <stop offset=".15" stop-color="#b0b0b3" />
                <stop offset=".62" stop-color="#c5c5c7" />
                <stop offset="1" stop-color="#cbcbcc" />
              </linearGradient>
            </defs>
            <g transform="translate(596 308)">
              <circle class="seated ffSeat" r="39" fill="url(#floor)" />
              <g class="ffCap">
                <circle r="29" fill="url(#pin)" stroke="url(#edge)" stroke-width="2" />
                <circle r="25" fill="none" stroke="#f4f4f4" stroke-opacity=".5" stroke-width="1.3" />
                <circle
                  class="seated ffSeat"
                  r="29"
                  fill="url(#flatMetal)"
                  stroke="#18181a"
                  stroke-width="2.8"
                />
              </g>
            </g>
            <g transform="translate(722 206)">
              <circle class="seated rewSeat" r="39" fill="url(#floor)" />
              <g class="rewCap">
                <circle r="29" fill="url(#pin)" stroke="url(#edge)" stroke-width="2" />
                <circle r="25" fill="none" stroke="#f4f4f4" stroke-opacity=".5" stroke-width="1.3" />
                <circle
                  class="seated rewSeat"
                  r="29"
                  fill="url(#flatMetal)"
                  stroke="#18181a"
                  stroke-width="2.8"
                />
              </g>
            </g>
            <g transform="translate(591 518)">
              <g transform="rotate(-39.1)">
                <g class="playCap">
                  <rect
                    x="-120"
                    y="-38"
                    width="240"
                    height="76"
                    rx="38"
                    fill="url(#metal)"
                    stroke="url(#edge)"
                    stroke-width="3"
                  />
                  <circle cx="-82" r="29.4" fill="url(#green)" stroke="#525654" stroke-width="2.2" />
                  <circle cx="-82" r="27.5" fill="url(#grain)" />
                  <g transform="scale(3)">
                    <path
                      d="M-9 4.5v-9h4.3c3.9 0 3.9 4.9 0 4.9H-9M.8-4.5v9h6M9.3 4.5l3.9-9h.7l3.9 9M10.6 1.6h5.9M19.5-4.5l3.9 5 3.9-5M23.4.5v4"
                      fill="none"
                      stroke="#303032"
                      stroke-width="1.1"
                      stroke-linejoin="round"
                      stroke-linecap="square"
                    />
                  </g>
                </g>
              </g>
            </g>
            <g transform="translate(869 485)">
              <g transform="rotate(-39.1)">
                <g class="stopCap">
                  <rect
                    x="-105"
                    y="-26"
                    width="210"
                    height="52"
                    rx="26"
                    fill="url(#metal)"
                    stroke="url(#edge)"
                    stroke-width="3"
                  />
                  <g transform="scale(2.9)">
                    <path
                      d="M-11.8-2.4c-.45-3.4-7.1-3.5-7.1.05 0 3.05 7.4 1.6 7.4 4.55 0 3.5-7.3 3.3-7.7-.05M-9-4.6h8m-4 0v9M5.4-4.8C-.4-4.8-.4 4.6 5.4 4.6S11.2-4.8 5.4-4.8ZM13 4.4v-9h4.1c4.1 0 4.1 5.1 0 5.1H13"
                      stroke="#303032"
                      stroke-width="1.12"
                      stroke-linecap="square"
                      fill="none"
                    />
                  </g>
                </g>
              </g>
            </g>
          </svg>
        </div>

        <!-- Cassette window -->
        <div class="backcase" role="group" aria-label="Sony Walkman WM-DD rear view" aria-hidden="true">
          <button id="tapeKey" type="button" aria-label="Play via cassette window"></button>
        </div>
`;
{
  const tape = createCassette();
  tape.setAttribute('viewBox','0 0 1408 986');
  fitReels(tape, 1470 / 1070);
  tape.classList.add('dd-tape');
  document.querySelector('.backcase').prepend(tape);
}
