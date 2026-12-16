// Only the active deck is mounted, so each model can use the shared transport IDs.
function mountVerticalTape(art, selector) {
  const dd = document.querySelector('.backcase > svg');
  art.querySelector('defs').append(...Array.from(dd.querySelector('defs').children)
    .filter(el => ['film','nylon','chrome','tdkWheel','bearing'].includes(el.id))
    .map(el => el.cloneNode(true)));
  const tape = art.querySelector(selector);
  for (const id of ['supply','takeup','wheelL','wheelR']) {
    const node = dd.querySelector('#' + id);
    tape.append((id.startsWith('wheel') ? node.parentElement : node).cloneNode(true));
  }
  // Enlarge each reel about its spindle without moving either tape axis.
  for (const wheel of tape.querySelectorAll('#wheelL, #wheelR')) {
    const spindle = wheel.parentElement;
    spindle.setAttribute('transform', spindle.getAttribute('transform') + ' scale(1.25)');
  }
}
