// The printed WM-50 face sits over the moving cassette.
(() => {
  const keys = ['play','stop','ff','rew'].map(key =>
    `<i class="edgeKey ${key}Cap"></i>`).join('');
  document.querySelector('#wm50Templates').outerHTML = `
    <template id="wm50Model">
      <div class="original" role="img" aria-label="Sony Walkman WM-50 with TDK MA-X46">
        <span class="wm50-bay" aria-hidden="true">
          <span class="wm50-cassette"></span>
        </span>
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
  art.querySelector('.wm50-cassette').append(createExposedCassette());
})();
