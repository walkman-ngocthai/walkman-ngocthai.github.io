document.querySelector('#vuSettings').outerHTML = `
<button
  id="vuSwitch"
  aria-expanded="false"
  aria-controls="vuPanel"
  aria-label="VU settings"
>
  <span>VU</span>
</button>
<div class="vu-adjust" id="vuPanel" hidden>
  <div class="vu-content">
    <label for="vuTrim">VU sensitivity</label>
    <div class="trim-control">
      <input
        id="vuTrim"
        type="range"
        autocomplete="off"
        min="-18"
        max="12"
        step="0.5"
        value="-7"
      />
      <button id="resetTrim" type="button" aria-label="Reset VU sensitivity"></button>
    </div>
    <output for="vuTrim" id="vuValue">−7 dB</output>
    <div class="mode-picker" role="group" aria-label="Meter type">
      <button id="analogMode" aria-pressed="true">Analog</button>
      <button id="digitalMode" aria-pressed="false">VFD</button>
    </div>
  </div>
</div>
`;
