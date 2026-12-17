// Two upright faces. The diagonal opening masks the same live MA-X46
// mechanism as the DD, with the cassette standing on its short edge.
(() => {
  const keys = ['play','stop','ff','rew'].map(key =>
    `<i class="edgeKey ${key}Cap"></i>`).join('');
  document.querySelector('#wm100Templates').outerHTML = `
    <template id="wm100Model">
      <div class="original" role="img" aria-label="Sony Walkman WM-100 with TDK MA-X46">
        ${keys}
        <svg viewBox="0 0 630 980" aria-hidden="true">
          <defs>
            <clipPath id="wm100Window">
              <rect transform="translate(315 460) rotate(-63.435)" x="-238" y="-65" width="476" height="130" rx="4"/>
            </clipPath>
          </defs>
          <g clip-path="url(#wm100Window)">
            <rect width="630" height="980" fill="#837f7a"/>
            <g id="wm100Tape" transform="translate(314 460) rotate(-90) scale(.665) translate(-699 -351)"></g>
            <rect width="630" height="980" fill="#090a10" opacity=".328"/>
          </g>
          <rect transform="translate(315 460) rotate(-63.435)" x="-238" y="-65" width="476" height="130" rx="4" stroke="#080808" stroke-width="3"/>
        </svg>
      </div>
      <div class="backcase" role="img" aria-hidden="true" aria-label="Sony Walkman WM-100 rear view">${keys}</div>
    </template>
    <template id="wm100Icons">
      <svg viewBox="0 0 32 28" aria-hidden="true" stroke-width="1.6">
        <rect x="7.8" y="1.5" width="16.4" height="25" rx="1.6"/>
        <g stroke-width="1.15">
          <path d="M8 24.6h16M10.3 4h4.6"/>
          <g transform="translate(16 13) rotate(-63.435)">
            <rect x="-10.8" y="-2.25" width="21.6" height="4.5" rx="2.25"/>
            <path d="M-6 -1.45l-3.6 1.45 3.6 1.45zM6 -1.45L9.6 0 6 1.45z" fill="currentColor" stroke="none"/>
            <path d="M-5 4.7h8M-3 -4.1h7"/>
          </g>
        </g>
        <g fill="currentColor" stroke="none">
          <circle cx="10.7" cy="6.3" r=".73"/><circle cx="12.7" cy="6.3" r=".85"/>
          <circle cx="10.7" cy="8.4" r=".73"/><circle cx="12.7" cy="8.4" r=".85"/>
        </g>
      </svg>
      <svg viewBox="0 0 32 28" aria-hidden="true" stroke-width="1.6">
        <rect x="8" y="2" width="16" height="24" rx="2"/><circle cx="20" cy="6" r="2"/>
        <path d="M12 18h8v5h-8zM25 8v2m0 2v2"/>
      </svg>
    </template>`;
  mountVerticalTape(document.querySelector('#wm100Model').content, '#wm100Tape');
})();
