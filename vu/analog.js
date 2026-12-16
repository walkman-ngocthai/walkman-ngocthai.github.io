// Clip the rotating needle at the stationary pivot, in the original 1640×959 coordinates.
document.querySelector('#analogView').outerHTML = `
<div class="meters">
  ${['Left', 'Right'].map(channel => `
  <div class="dial" role="img" aria-label="${channel} VU meter">
    <div class="needle-window" aria-hidden="true">
      <div class="needle">
        <svg viewBox="785 283 32 727" preserveAspectRatio="none">
          <path d="M808 1020L808 287" stroke="#6b401c" opacity=".27" stroke-width="10" />
          <path d="M795 1020L798 283H804L807 1020Z" fill="#211609" />
        </svg>
      </div>
    </div>
  </div>`).join('')}
</div>`;
