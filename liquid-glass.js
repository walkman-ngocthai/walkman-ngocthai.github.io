// Shared controls for the web and standalone HTML builds.
const LiquidGlass = (() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  // Select on press and keep the same pointer captured for a possible drag.
  function setupLensPicker(picker, select) {
    const buttons = picker.querySelectorAll('button');
    picker.classList.add('glass-picker');
    // A non-interactive copy of the labels is visible only inside the glass lens.
    const lensLabels = document.createElement('div');
    lensLabels.className = 'lens-labels';
    lensLabels.setAttribute('aria-hidden', 'true');
    picker.append(lensLabels);
    function syncLensLabels() {
      lensLabels.replaceChildren(...Array.from(buttons, button => {
        const label = document.createElement('div');
        label.append(...Array.from(button.childNodes, child => child.cloneNode(true)));
        return label;
      }));
    }
    syncLensLabels();
    let gesture = null;
    let suppressClick = false;
    picker.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0 || gesture) return;
      finishScroll();
      suppressClick = false;
      const button = event.target.closest('button');
      if (!button) return;
      button.setPointerCapture(event.pointerId);
      const changing = button.getAttribute('aria-pressed') !== 'true';
      const leftButton = buttons[0].getBoundingClientRect();
      const rightButton = buttons[1].getBoundingClientRect();
      const selected = button === buttons[1] ? rightButton : leftButton;
      gesture = {
        id: event.pointerId,
        changing,
        start: event.clientX,
        offset: event.clientX - selected.left - selected.width / 2,
        origin: leftButton.left + leftButton.width / 2,
        travel: rightButton.left - leftButton.left,
        moved: false,
      };
      if (changing) {
        suppressClick = true;
        select(button === buttons[1]);
      }
    });
    let pickup;
    function moveLens(event) {
      const drag = gesture;
      if (!drag || drag.id !== event.pointerId) return;
      if (!drag.moved && Math.abs(event.clientX - drag.start) < 3) return;
      const fraction = (event.clientX - drag.offset - drag.origin) / drag.travel;
      const target = Math.min(1, Math.max(0, fraction));
      if (!drag.moved) {
        // If the lens is still gliding, blend its visible position into the live target.
        const current = parseFloat(getComputedStyle(picker).getPropertyValue('--center-value'));
        drag.moved = true;
        picker.removeAttribute('data-glide');
        picker.setAttribute('data-dragging', '');
        pickup?.cancel();
        if (picker.animate && !reducedMotion.matches && Math.abs(current - target) > .12) {
          picker.style.setProperty('--pickup-start', current);
          pickup = picker.animate({ '--pickup': [1, 0] },
            { duration: 125, easing: 'cubic-bezier(.26,.08,.25,1)' });
        }
      }
      drag.right = target >= .5;
      picker.style.setProperty('--lens-position', target);
    }
    function finishDrag(event) {
      if (!gesture || event.pointerId !== gesture.id) return;
      if (event.type === 'pointerup') moveLens(event);
      const drag = gesture;
      gesture = null;
      if (!drag.moved) return;
      suppressClick = true;
      if (event.type === 'pointerup') select(drag.right);
      picker.removeAttribute('data-dragging');
      picker.style.removeProperty('--lens-position');
    }
    picker.addEventListener('pointermove', moveLens);
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
      picker.addEventListener(type, finishDrag);
    // Ignore the trailing pointer click, but keep keyboard activation available.
    const motion = setupLiquidMotion(picker, () => gesture);
    picker.addEventListener('click', event => {
      if (suppressClick && event.detail) {
        suppressClick = false;
        event.stopImmediatePropagation();
        return;
      }
      const button = event.target.closest('button');
      if (button) {
        finishScroll();
        motion.tap(button.getAttribute('aria-pressed') !== 'true');
      }
    }, true);

    // Pixel wheel input tracks the measured distance between the button centers.
    // Preserve fractional deltas and keep one axis during diagonal trackpad gestures.
    let scrollTarget = null, scrollTimer, travel, notchDirection;
    let swipeAxis, lastSwipe = -Infinity;
    function finishScroll() {
      if (scrollTarget === null) return;
      clearTimeout(scrollTimer);
      const right = scrollTarget >= .5;
      scrollTarget = null;
      if (buttons[Number(right)].getAttribute('aria-pressed') !== 'true') select(right);
      picker.style.removeProperty('--lens-position');
      picker.removeAttribute('data-scrolling');
    }
    picker.addEventListener('wheel', event => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const unit = event.deltaMode;
      const dx = event.deltaX, dy = event.deltaY;
      if (!dx && !dy) return;
      // Keep the first dominant axis through diagonal drift and inertia.
      // Only accept vertical input with a discrete wheel signature. A fast
      // trackpad swipe can produce large pixel deltas, including multiples of 40.
      const now = performance.now();
      const ticks = event.wheelDeltaY;
      const notch = !dx && (unit !== 0 ||
        (ticks && ticks % 120 === 0 && ticks !== -3 * dy));
      if (now - lastSwipe > 180 || unit !== 0 || swipeAxis === 'wheel') {
        swipeAxis = notch ? 'wheel' : Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      }
      lastSwipe = now;
      if (swipeAxis === 'y') return; // Leave native page scrolling alone.
      const horizontal = swipeAxis === 'x';
      if (horizontal && !dx) return;
      event.preventDefault();
      if (gesture) return;
      const first = scrollTarget === null;
      // Follow finger motion on horizontal swipes, keeping vertical wheel direction.
      const delta = horizontal ? -dx : dy;
      if (first) {
        const left = buttons[0].getBoundingClientRect();
        const right = buttons[1].getBoundingClientRect();
        travel = right.left - left.left + (right.width - left.width) / 2;
        if (travel <= 0) return;
        const visible = parseFloat(getComputedStyle(picker).getPropertyValue('--center-value'));
        scrollTarget = Number.isFinite(visible) ? visible : Number(buttons[1].matches('[aria-pressed=true]'));
      }
      const distance = unit === 1 ? delta / 3 : unit === 2 ? Math.sign(delta) : delta / travel;
      if (!first && pickup?.playState === 'running' && delta * notchDirection < 0) {
        // Reverse from the visible point rather than the unfinished notch destination.
        const current = parseFloat(getComputedStyle(picker).getPropertyValue('--center-value'));
        pickup.cancel();
        if (Number.isFinite(current)) scrollTarget = current;
        picker.style.setProperty('--lens-position', scrollTarget);
      }
      const next = Math.max(0, Math.min(1, scrollTarget + distance));
      const movement = (next - scrollTarget) * travel;
      if (!movement && first) {
        scrollTarget = null;
        return;
      }
      if (first) {
        pickup?.cancel();
        picker.removeAttribute('data-glide');
        picker.setAttribute('data-scrolling', '');
      }
      if (movement) {
        // Ease a single large wheel notch without restarting a tween on every pixel.
        if (first && !horizontal && (unit !== 0 || Math.abs(delta) >= 40) && picker.animate && !reducedMotion.matches) {
          notchDirection = Math.sign(delta);
          picker.style.setProperty('--pickup-start', scrollTarget);
          pickup = picker.animate({ '--pickup': [1, 0] },
            { duration: 140, easing: 'cubic-bezier(.2,.72,.3,1)' });
        }
        scrollTarget = next;
        picker.style.setProperty('--lens-position', next);
        motion.roll(movement);
      }
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(finishScroll, 150);
    }, { passive: false });
    picker.addEventListener('keydown', finishScroll);
    window.addEventListener('blur', finishScroll);
    return syncLensLabels;
  }

  // A damped spring follows horizontal pointer speed, then relaxes even when held still.
  function setupLiquidMotion(surface, getGesture = () => ({})) {
    let pointer = null, frame = 0, releaseTimer, tapTimer;
    // A tap keeps the glass lifted through the glide, then settles at the destination.
    function tap(changing) {
      if (reducedMotion.matches) return;
      clearTimeout(releaseTimer);
      clearTimeout(tapTimer);
      surface.toggleAttribute('data-glide', changing);
      surface.setAttribute('data-pressed', '');
      releaseTimer = setTimeout(() => surface.removeAttribute('data-pressed'), changing ? 225 : 155);
      tapTimer = setTimeout(() => surface.removeAttribute('data-glide'), 470);
    }
    let x, lastMove, pressedAt, lastFrame, speed = 0, stretch = 0, velocity = 0;
    function tick(now) {
      const dt = Math.min(.032, Math.max(0, now - lastFrame) / 1000);
      lastFrame = now;
      if (now - lastMove > 32) speed *= Math.exp(-dt * 18);
      // Small integration steps keep the response consistent at 60 and 120 Hz.
      const count = Math.ceil(dt * 160);
      for (let i = 0; i < count; i++) {
        velocity += ((speed - stretch) * 420 - velocity * 15.6) * dt / count;
        stretch += velocity * dt / count;
      }
      if (Math.abs(stretch) + Math.abs(velocity) + Math.abs(speed) < .003) {
        frame = speed = stretch = velocity = 0;
        surface.style.removeProperty('--flow');
        surface.style.removeProperty('--drift');
        return;
      }
      surface.style.setProperty('--flow', Math.min(1, Math.abs(stretch)).toFixed(3));
      surface.style.setProperty('--drift', Math.max(-1.15, Math.min(1.15, stretch)).toFixed(3));
      frame = requestAnimationFrame(tick);
    }
    surface.addEventListener('pointerdown', event => {
      const press = getGesture();
      if (!press || !event.isPrimary || event.button !== 0 || pointer !== null || reducedMotion.matches) return;
      clearTimeout(releaseTimer);
      clearTimeout(tapTimer);
      surface.toggleAttribute('data-glide', !!press.changing);
      pointer = event.pointerId;
      x = event.clientX;
      lastMove = pressedAt = performance.now();
      surface.setAttribute('data-pressed', '');
    });
    surface.addEventListener('pointermove', event => {
      if (pointer !== event.pointerId) return;
      driveSpring(event.clientX - x);
      x = event.clientX;
    });
    function roll(distance) {
      if (reducedMotion.matches) return;
      clearTimeout(releaseTimer);
      clearTimeout(tapTimer);
      surface.setAttribute('data-pressed', '');
      driveSpring(distance);
      releaseTimer = setTimeout(() => surface.removeAttribute('data-pressed'), 260);
    }
    function driveSpring(distance) {
      const now = performance.now();
      // A wheel gesture can arrive before any pointerdown. Use one frame for its first sample.
      const elapsed = lastMove === undefined ? 1000 / 60 : Math.min(32, Math.max(4, now - lastMove));
      speed = Math.tanh(distance / elapsed / .58);
      lastMove = now;
      if (!frame) {
        lastFrame = now;
        frame = requestAnimationFrame(tick);
      }
    }
    function release(event) {
      if (pointer === null || (event.pointerId != null && pointer !== event.pointerId)) return;
      pointer = null;
      speed = 0;
      const held = performance.now() - pressedAt;
      const gliding = surface.hasAttribute('data-glide');
      releaseTimer = setTimeout(() => surface.removeAttribute('data-pressed'),
        Math.max(0, (gliding ? 225 : 155) - held));
      if (gliding) tapTimer = setTimeout(() => surface.removeAttribute('data-glide'), Math.max(0, 470 - held));
    }
    for (const type of ['pointerup', 'pointercancel'])
      window.addEventListener(type, release, true);
    // Capturing blur would also release a new drag when the previous button loses focus.
    window.addEventListener('blur', release);
    surface.addEventListener('lostpointercapture', release);
    return { tap, roll };
  }

  // Move the highlight within the touched capsule, without moving its label.
  function highlight(surface) {
    surface.addEventListener('pointermove', event => {
      if (reducedMotion.matches) return;
      const rect = surface.getBoundingClientRect();
      surface.style.setProperty('--shine', ((event.clientX - rect.left) / rect.width) * 100 + '%');
    });
    const resetShine = () => surface.style.removeProperty('--shine');
    surface.addEventListener('pointerleave', resetShine);
    surface.addEventListener('pointercancel', resetShine);
  }

  function setupPanel(button, panel, input, importPanel = false, onChange) {
    const content = panel.firstElementChild;
    const narrow = matchMedia('(max-width: 740px)');
    let open = false;
    let animations = [];
    function finish() {
      panel.hidden = !open;
      if (importPanel && !open) document.body.style.removeProperty('--menu-space');
      panel.classList.remove('morphing');
      for (const animation of animations) {
        animation.onfinish = null;
        animation.cancel();
      }
      animations = [];
    }
    function morph() {
      const size = button.offsetHeight;
      const w = panel.offsetWidth;
      const h = panel.offsetHeight;
      const options = { duration: importPanel ? 360 : 480, fill: 'both' };
      // Both panels grow from their trigger. Adapt the VU trajectory to a wide capsule.
      const sideways = importPanel && !narrow.matches;
      const startWidth = button.offsetWidth;
      const frames = [
        // time, width, height, drop, radius, content zoom, blur, opacity
        [0, size, size, 0, size / 2, 1, 8, 0],
        [.22, size, size, 0, size / 2, 1, 8, 0],
        [.31, size * 1.09, size * 1.12, 1, size * .43, 1.25, 8, 0],
        [.43, w * .48, h * .58, h * .14, 35, 1.23, 6, .24],
        [.56, w * .84, h * .9, h * .105, 47, 1.13, 3, .68],
        [.69, w * .965, h * 1.016, h * .035, 37, 1.055, 1.1, .94],
        [.82, w * 1.004, h * 1.01, -1, 26, 1.012, .2, 1],
        [1, w, h, 0, 22, 1, 0, 1],
      ];
      // Add already has a wide capsule. Start expanding it on the first frame
      // and preserve the settling portion of the shared glass animation.
      if (importPanel) frames.splice(1, 2);
      const shell = [], labels = [];
      for (const [offset, width, height, y, radius, zoom, blur, opacity] of frames) {
        const time = importPanel ? Math.max(0, (offset - .31) / .69) : offset;
        const shift = sideways ? 0 : importPanel ? y * .45 : y;
        const expansion = (value, end) => (value - size) / (end - size);
        const widthNow = startWidth === size ? width : offset <= .31
          ? startWidth + width - size
          : startWidth + (w - startWidth) * expansion(width, w);
        const heightNow = sideways && offset > .31
          ? size + (h - size) * expansion(width, w) : height;
        const sx = widthNow / w, sy = heightNow / h;
        const easing = importPanel && offset === 0 ? 'cubic-bezier(.2,.38,.6,.84)' :
          offset === .31 ? 'cubic-bezier(.35,.12,.7,.62)' :
          offset === .82 ? 'ease-out' : 'linear';
        shell.push({
          offset: time, easing, transform: `translate${sideways ? 'X' : 'Y'}(${shift}px) scale(${sx}, ${sy})`,
          borderRadius: `${radius / sx}px / ${radius / sy}px`,
          opacity: Math.min(1, offset / .22),
        });
        labels.push({
          offset: time, easing, opacity, filter: `blur(${blur}px)`,
          transform: `scale(${zoom / sx}, ${zoom / sy})`,
        });
      }
      animations = [
        panel.animate(shell, options),
        content.animate(labels, options),
        button.animate([{ opacity: 1 }, { opacity: 0, offset: .28 }, { opacity: 0 }], options),
        button.querySelector('span').animate(
          [{ opacity: 1 }, { opacity: 0, offset: .14 }, { opacity: 0 }], options),
      ];
      animations[0].onfinish = finish;
    }
    function positionMenu() {
      const anchor = button.parentElement, bounds = anchor.getBoundingClientRect();
      // The wide menu is centred on the button, even on short landscape screens.
      const height = panel.offsetHeight;
      const top = bounds.top + (narrow.matches ? 0 : (bounds.height - height) / 2);
      const bottom = top + height;
      if (narrow.matches) {
        const extra = Math.max(0, bottom + 48 - anchor.closest('main').getBoundingClientRect().bottom);
        document.body.style.setProperty('--menu-space', extra + 'px');
      } else {
        document.body.style.removeProperty('--menu-space');
      }
      const overflow = bottom + 14 - window.innerHeight;
      const delta = top < 14 ? top - 14 : Math.max(0, overflow);
      if (delta) window.scrollBy({top: delta, behavior: reducedMotion.matches ? 'instant' : 'smooth'});
    }
    // Keep the menu centred on the trigger until it reaches the playlist.
    const modelPanel = panel.id === 'modelPanel';
    function positionModelMenu() {
      if (!matchMedia('(max-width: 550px)').matches) return;
      const center = button.offsetLeft + button.offsetWidth / 2;
      const room = document.querySelector('.tools').getBoundingClientRect().left
        - panel.offsetParent.getBoundingClientRect().left - 6;
      const width = panel.offsetWidth;
      const left = Math.max(0, Math.min(center - width / 2, room - width));
      panel.style.setProperty('--model-left', left + 'px');
      // Anchor the opening and closing animation to the same button centre.
      const origin = (button.offsetLeft - left) * width / (width - button.offsetWidth);
      panel.style.setProperty('--model-origin', origin + 'px');
    }
    if (modelPanel) window.addEventListener('resize', () => {
      if (open) positionModelMenu();
    });
    if (importPanel) window.addEventListener('resize', () => {
      if (open) positionMenu();
    });
    function show(next) {
      if (next === open) return;
      open = next;
      button.setAttribute('aria-expanded', String(open));
      panel.hidden = false;
      panel.inert = !open;
      onChange?.(open);
      if (importPanel && open) positionMenu();
      if (modelPanel && open) positionModelMenu();
      if (!panel.animate || reducedMotion.matches) return finish();
      panel.classList.add('morphing');
      const fresh = !animations.length;
      if (fresh) morph();
      for (const animation of animations) {
        if (fresh && !open) animation.currentTime = animation.effect.getTiming().duration;
        animation.playbackRate = open ? 1 : -1.35;
        animation.play();
      }
    }
    if (!importPanel) button.onclick = event => {
      show(!open);
      if (open && event.detail === 0) input.focus({ preventScroll: true });
    };
    // A drag can end on the panel even when it started on a control.
    const controls = 'button, input, label:not([for="vuTrim"]), .glass-picker';
    let fromControl = false;
    panel.addEventListener('pointerdown', event => {
      fromControl = !!event.target.closest(controls);
    }, true);
    panel.addEventListener('click', event => {
      if (!open || !event.detail || fromControl || event.target.closest(controls)) return;
      // Keep the accessible label without forwarding the click to the slider.
      if (event.target.closest('label[for="vuTrim"]')) event.preventDefault();
      show(false);
      button.focus({ preventScroll: true });
    });
    function outside(event) {
      if (open && !panel.contains(event.target) && !button.contains(event.target)) show(false);
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && open) {
        show(false);
        button.focus();
      }
    });
    return show;
  }

  return Object.freeze({
    picker: setupLensPicker,
    slider: setupLiquidMotion,
    button(surface) {
      const motion = setupLiquidMotion(surface);
      surface.addEventListener('click', event => {
        if (!event.detail) motion.tap(false);
      });
    },
    panel: setupPanel,
    highlight,
  });
})();
