document.querySelector('#wm20Templates').outerHTML = `
<!-- Store the inactive model outside the document so SVG IDs stay unique. -->
    <template id="otherModel">
      <div class="original" role="img" aria-label="Sony Walkman WM-20">
        <div class="key playCap"></div>
        <div class="key stopCap"></div>
        <div class="key ffCap"></div>
        <div class="key rewCap"></div>
        <div class="photo">
          <svg class="cassette" aria-hidden="true" viewBox="245 181 918 340" preserveAspectRatio="none">
            <defs>
              <clipPath id="port"><rect x="245" y="181" width="918" height="340" rx="56" /></clipPath>
              <path
                id="tapeOpening"
                d="M245 304 Q245 239 310 239 H1098 Q1163 239 1163 304 V398 Q1163 463 1098 463 H310 Q245 463 245 398Z"
              />
              <clipPath id="slot"><use href="#tapeOpening" /></clipPath>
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
              <linearGradient id="shell" x2="0" y2="1">
                <stop stop-color="#020611" />
                <stop offset=".15" stop-color="#182339" />
                <stop offset=".7" stop-color="#0b1426" />
                <stop offset="1" stop-color="#111d33" />
              </linearGradient>
              <radialGradient id="film">
                <stop stop-color="#161211" />
                <stop offset=".68" stop-color="#211b1a" />
                <stop offset=".95" stop-color="#342b28" />
                <stop offset="1" stop-color="#130e0e" />
              </radialGradient>
              <radialGradient id="nylon">
                <stop stop-color="#aaa49d" />
                <stop offset=".49" stop-color="#faf8ef" />
                <stop offset=".66" stop-color="#d5cfc7" />
                <stop offset=".71" stop-color="#fdfaf4" />
                <stop offset=".89" stop-color="#eae5dc" />
                <stop offset=".96" stop-color="#f8f5ec" />
                <stop offset="1" stop-color="#aaa6a2" />
              </radialGradient>
              <linearGradient id="chrome" x1="0" y1="0" x2=".9" y2=".8">
                <stop stop-color="#111" />
                <stop offset=".24" stop-color="#fff" />
                <stop offset=".4" stop-color="#676463" />
                <stop offset=".67" stop-color="#eeeae6" />
                <stop offset=".9" stop-color="#353233" />
                <stop offset="1" stop-color="#ccc" />
              </linearGradient>
              <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
                <stop stop-color="#fff" stop-opacity=".025" />
                <stop offset=".5" stop-color="#fff" stop-opacity=".045" />
                <stop offset="1" stop-color="#fff" stop-opacity=".025" />
              </linearGradient>
              <linearGradient id="lip" x2="0" y2="1">
                <stop stop-color="#000" stop-opacity=".84" />
                <stop offset=".11" stop-color="#000" stop-opacity="0" />
                <stop offset=".88" stop-color="#000" stop-opacity="0" />
                <stop offset="1" stop-color="#000" stop-opacity=".6" />
              </linearGradient>
              <pattern id="knurl" width="4" height="5" patternUnits="userSpaceOnUse">
                <path d="M0 1h4" stroke="#bbb" stroke-opacity=".22" />
              </pattern>
              <g id="tdkWheel">
                <circle r="171" fill="url(#nylon)" stroke="#aca89f" stroke-width="3" />
                <circle r="108" stroke="white" stroke-width="3" opacity=".5" />
                <circle r="158" stroke="#b4aca1" stroke-width="2" opacity=".55" />
                <rect
                  x="122"
                  y="-17"
                  width="31"
                  height="34"
                  rx="6"
                  transform="rotate(40)"
                  fill="#79726c"
                  fill-opacity=".64"
                  stroke="#fcf9f3"
                  stroke-width="2"
                />
                <rect
                  x="122"
                  y="-17"
                  width="31"
                  height="34"
                  rx="6"
                  transform="rotate(60)"
                  fill="#79726c"
                  fill-opacity=".64"
                  stroke="#fcf9f3"
                  stroke-width="2"
                />
                <rect
                  x="122"
                  y="-17"
                  width="31"
                  height="34"
                  rx="6"
                  transform="rotate(80)"
                  fill="#79726c"
                  fill-opacity=".64"
                  stroke="#fcf9f3"
                  stroke-width="2"
                />
                <rect
                  x="122"
                  y="-17"
                  width="31"
                  height="34"
                  rx="6"
                  transform="rotate(100)"
                  fill="#79726c"
                  fill-opacity=".64"
                  stroke="#fcf9f3"
                  stroke-width="2"
                />
                <rect
                  x="122"
                  y="-17"
                  width="31"
                  height="34"
                  rx="6"
                  transform="rotate(120)"
                  fill="#79726c"
                  fill-opacity=".64"
                  stroke="#fcf9f3"
                  stroke-width="2"
                />
                <rect
                  x="122"
                  y="-17"
                  width="31"
                  height="34"
                  rx="6"
                  transform="rotate(140)"
                  fill="#79726c"
                  fill-opacity=".64"
                  stroke="#fcf9f3"
                  stroke-width="2"
                />
                <rect
                  x="122"
                  y="-17"
                  width="31"
                  height="34"
                  rx="6"
                  transform="rotate(160)"
                  fill="#79726c"
                  fill-opacity=".64"
                  stroke="#fcf9f3"
                  stroke-width="2"
                />
                <rect
                  x="122"
                  y="-17"
                  width="31"
                  height="34"
                  rx="6"
                  transform="rotate(180)"
                  fill="#79726c"
                  fill-opacity=".64"
                  stroke="#fcf9f3"
                  stroke-width="2"
                />
                <rect
                  x="122"
                  y="-17"
                  width="31"
                  height="34"
                  rx="6"
                  transform="rotate(200)"
                  fill="#79726c"
                  fill-opacity=".64"
                  stroke="#fcf9f3"
                  stroke-width="2"
                />
                <rect
                  x="122"
                  y="-17"
                  width="31"
                  height="34"
                  rx="6"
                  transform="rotate(220)"
                  fill="#79726c"
                  fill-opacity=".64"
                  stroke="#fcf9f3"
                  stroke-width="2"
                />
                <rect
                  x="122"
                  y="-17"
                  width="31"
                  height="34"
                  rx="6"
                  transform="rotate(240)"
                  fill="#79726c"
                  fill-opacity=".64"
                  stroke="#fcf9f3"
                  stroke-width="2"
                />
                <rect
                  x="122"
                  y="-17"
                  width="31"
                  height="34"
                  rx="6"
                  transform="rotate(260)"
                  fill="#79726c"
                  fill-opacity=".64"
                  stroke="#fcf9f3"
                  stroke-width="2"
                />
                <rect
                  x="122"
                  y="-17"
                  width="31"
                  height="34"
                  rx="6"
                  transform="rotate(280)"
                  fill="#79726c"
                  fill-opacity=".64"
                  stroke="#fcf9f3"
                  stroke-width="2"
                />
                <rect
                  x="122"
                  y="-17"
                  width="31"
                  height="34"
                  rx="6"
                  transform="rotate(300)"
                  fill="#79726c"
                  fill-opacity=".64"
                  stroke="#fcf9f3"
                  stroke-width="2"
                />
                <rect
                  x="122"
                  y="-17"
                  width="31"
                  height="34"
                  rx="6"
                  transform="rotate(320)"
                  fill="#79726c"
                  fill-opacity=".64"
                  stroke="#fcf9f3"
                  stroke-width="2"
                />
                <path
                  d="M126 -41Q141 -40 160 -47Q176 0 160 47L128 38Q138 0 126 -41"
                  fill="#e13523"
                  stroke="#b42b1e"
                  stroke-width="3"
                />
                <path d="M146 -30Q156 0 146 30" stroke="#9c2315" stroke-width="6" />
                <path d="M155 -33Q164 0 154 32" stroke="#ff9582" stroke-width="3" />
                <circle r="76" fill="url(#chrome)" stroke="#b7b5b0" stroke-width="3" />
                <circle r="68" fill="#eae7df" />
                <circle r="60" fill="#171619" stroke="#827e7c" stroke-width="3" />
                <circle r="45" fill="#312e2e" stroke="#09090a" stroke-width="8" />
                <path d="M-10 -68h20l-2 19H-8Z" transform="rotate(0)" fill="#e6e2d9" />
                <path d="M-10 -68h20l-2 19H-8Z" transform="rotate(60)" fill="#e6e2d9" />
                <path d="M-10 -68h20l-2 19H-8Z" transform="rotate(120)" fill="#e6e2d9" />
                <path d="M-10 -68h20l-2 19H-8Z" transform="rotate(180)" fill="#e6e2d9" />
                <path d="M-10 -68h20l-2 19H-8Z" transform="rotate(240)" fill="#e6e2d9" />
                <path d="M-10 -68h20l-2 19H-8Z" transform="rotate(300)" fill="#e6e2d9" />
              </g>
              <g id="bearing">
                <circle r="31" fill="#110f11" />
                <circle r="25" fill="url(#chrome)" />
                <circle r="16" fill="#817c78" />
                <circle r="12" fill="url(#chrome)" />
                <circle r="5" fill="#262425" />
              </g>
            </defs>
            <g clip-path="url(#port)">
              <rect x="240" y="180" width="930" height="350" fill="url(#shell)" />

              <rect x="1041" y="187" width="76" height="46" fill="#656973" />
              <rect x="1041" y="187" width="76" height="46" fill="url(#knurl)" />
              <text
                x="1079"
                y="227"
                text-anchor="middle"
                fill="#131d2f"
                font-family="Arial"
                font-size="46"
              >
                A
              </text>
              <g clip-path="url(#slot)">
                <rect x="240" y="233" width="930" height="235" fill="#837f7a" />
                <circle id="supply" cx="428" cy="351" r="268" fill="url(#film)" />
                <circle id="takeup" cx="970" cy="351" r="174" fill="url(#film)" />
                <g transform="translate(428 351)">
                  <g id="wheelL"><use href="#tdkWheel" /></g>
                  <use href="#bearing" />
                </g>
                <g transform="translate(970 351)">
                  <g id="wheelR"><use href="#tdkWheel" /></g>
                  <use href="#bearing" />
                </g>
                <path
                  d="M617 246v210m33 0V246m33 0v210m33 0V246m33 0v210m33 0V246"
                  stroke="#fff"
                  stroke-opacity=".38"
                  stroke-width="3"
                />
                <path
                  d="M615 246v210m33 0V246m33 0v210m33 0V246m33 0v210m33 0V246"
                  stroke="#282321"
                  stroke-opacity=".48"
                  stroke-width="2"
                />
                <use
                  href="#tapeOpening"
                  fill="none"
                  stroke="#030713"
                  stroke-width="25"
                  opacity=".85"
                  filter="url(#rimShadow)"
                />
              </g>
              <use href="#tapeOpening" fill="none" stroke="#070f1c" stroke-width="4" />
              <g fill="#e3dfd6" font-family="Arial" font-weight="bold">
                <path
                  d="M334 473H1074M334 514H1074"
                  stroke="#e5dfd6"
                  stroke-width="5"
                  stroke-linecap="butt"
                />
                <path
                  d="M370 480l15 26h-30zM354 487h32l-16 20z"
                  fill="none"
                  stroke="#e3dfd6"
                  stroke-width="2"
                />
                <text
                  x="391"
                  y="506"
                  font-size="34"
                  font-family="Georgia"
                  textLength="105"
                  lengthAdjust="spacingAndGlyphs"
                >
                  TDK
                </text>
                <rect x="525" y="484" width="53" height="18" />
                <text x="593" y="504" font-size="27" textLength="305" lengthAdjust="spacingAndGlyphs">
                  Metal Position TYPE Ⅳ
                </text>
                <text x="915" y="506" font-size="34" textLength="143" lengthAdjust="spacingAndGlyphs">
                  MA-X46
                </text>
              </g>
              <rect x="240" y="180" width="930" height="350" fill="url(#glass)" />
              <rect x="240" y="180" width="930" height="345" fill="url(#lip)" opacity=".63" />
            </g>
          </svg>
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
