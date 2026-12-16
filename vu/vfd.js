document.querySelector('#digitalView').outerHTML = `
<div id="vfd" hidden data-state="stop" role="img" aria-label="Stereo VFD level meter">
  <svg viewBox="0 0 608 174" text-anchor="middle" aria-hidden="true">
    <defs>
      <pattern id="coldCells" width="2.5" height="2.5" patternUnits="userSpaceOnUse">
        <rect width="2.5" height="2.5" fill="#7fc4b9" />
        <circle cx="1.2" cy="1.2" r="1.04" fill="#dcfff8" />
      </pattern>
      <pattern id="warmCells" width="2.5" height="2.5" patternUnits="userSpaceOnUse">
        <rect width="2.5" height="2.5" fill="#c33206" />
        <circle cx="1.2" cy="1.2" r="1.04" fill="#ff7226" />
      </pattern>
    </defs>
    <g class="marks">
      <text x="30" y="41" class="cyan">dB</text>
      <text class="cyan" x="67" y="41">−40</text>
      <text class="cyan" x="109" y="41">−30</text>
      <text class="cyan" x="151" y="41">−20</text>
      <text class="cyan" x="193" y="41">−10</text>
      <text class="cyan" x="235" y="41">−5</text>
      <text class="cyan" x="277" y="41">−3</text>
      <text class="cyan" x="319" y="41">−1</text>
      <text class="orange" x="361" y="41">0</text>
      <text class="orange" x="403" y="41">+1</text>
      <text class="orange" x="445" y="41">+3</text>
      <text class="orange" x="487" y="41">+5</text>
      <text class="orange" x="529" y="41">+10</text>
      <text class="orange" x="571" y="41">+15</text>
    </g>
    <g class="rack">
      <text x="30" y="64" class="cyan" font-size="23">L</text>
      <g class="segments" fill="url(#coldCells)">
        <rect class="segment" x="58" y="51" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="79" y="51" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="100" y="51" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="121" y="51" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="142" y="51" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="163" y="51" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="184" y="51" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="205" y="51" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="226" y="51" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="247" y="51" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="268" y="51" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="289" y="51" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="310" y="51" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="331" y="51" width="17.8" height="12.5" rx=".8" />
      </g>
      <g class="segments warm" fill="url(#warmCells)">
        <rect class="segment" x="352" y="51" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="373" y="51" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="394" y="51" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="415" y="51" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="436" y="51" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="457" y="51" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="478" y="51" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="499" y="51" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="520" y="51" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="541" y="51" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="562" y="51" width="17.8" height="12.5" rx=".8" />
      </g>
    </g>
    <g class="rack">
      <text x="30" y="104" class="cyan" font-size="23">R</text>
      <g class="segments" fill="url(#coldCells)">
        <rect class="segment" x="58" y="91" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="79" y="91" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="100" y="91" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="121" y="91" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="142" y="91" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="163" y="91" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="184" y="91" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="205" y="91" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="226" y="91" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="247" y="91" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="268" y="91" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="289" y="91" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="310" y="91" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="331" y="91" width="17.8" height="12.5" rx=".8" />
      </g>
      <g class="segments warm" fill="url(#warmCells)">
        <rect class="segment" x="352" y="91" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="373" y="91" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="394" y="91" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="415" y="91" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="436" y="91" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="457" y="91" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="478" y="91" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="499" y="91" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="520" y="91" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="541" y="91" width="17.8" height="12.5" rx=".8" />
        <rect class="segment" x="562" y="91" width="17.8" height="12.5" rx=".8" />
      </g>
    </g>
    <g class="symbols">
      <path class="play" d="M133 129L158 139L133 149Z" />
      <path class="stop" d="M136 130h18v18h-18z" />
      <path class="pause" d="M139 130v18m11-18v18" stroke-width="5" />
      <path class="ff" d="M128 130l16 9-16 9zM145 130l16 9-16 9z" />
      <path class="rew" d="M161 130l-16 9 16 9zM144 130l-16 9 16 9z" />
    </g>
  </svg>
</div>
`;
