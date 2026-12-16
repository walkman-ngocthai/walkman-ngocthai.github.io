document.querySelector('#analogView').outerHTML = `
<div class="meters">
  <div class="dial" role="img" aria-label="Left VU meter">
    <svg viewBox="0 0 1640 959" aria-hidden="true">
      <defs>
        <clipPath id="openingL">
          <path d="M120 165H1490V811H912V814Q800 730 697 814V811H120Z" />
        </clipPath>
      </defs>
      <g clip-path="url(#openingL)">
        <g class="needle" transform="rotate(-38 801 1010)">
          <path d="M808 1020L808 287" stroke="#6b401c" opacity=".27" stroke-width="10" />
          <path d="M795 1020L798 283H804L807 1020Z" fill="#211609" />
        </g>
      </g>
    </svg>
  </div>
  <div class="dial" role="img" aria-label="Right VU meter">
    <svg viewBox="0 0 1640 959" aria-hidden="true">
      <defs>
        <clipPath id="openingR">
          <path d="M120 165H1490V811H912V814Q800 730 697 814V811H120Z" />
        </clipPath>
      </defs>
      <g clip-path="url(#openingR)">
        <g class="needle" transform="rotate(-38 801 1010)">
          <path d="M808 1020L808 287" stroke="#6b401c" opacity=".27" stroke-width="10" />
          <path d="M795 1020L798 283H804L807 1020Z" fill="#211609" />
        </g>
      </g>
    </svg>
  </div>
</div>
`;
