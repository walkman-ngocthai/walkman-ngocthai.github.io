// Give each spindle a continuous transform animation. The transport supplies
// position and velocity, but a late JS frame no longer stalls the rotation.
function createReelMotion(left, right) {
  const wheels = [left, right];
  for (const wheel of wheels) {
    wheel.style.transformOrigin = "center";
    wheel.style.willChange = "transform";
  }
  const animations = [];
  let lastRate = 0, nextSync = 0;
  const offset = Number(left.parentNode.dataset.angle);
  const rotation = angle => 'rotate(' + angle + 'deg)';
  const stop = () => {
    for (const animation of animations) animation.cancel();
    animations.length = 0;
    lastRate = 0;
  };
  function update(frame, rate, a, b, speedA, speedB) {
    if (rate && lastRate === rate && frame < nextSync) return;
    const angles = [a+offset,b+offset], speeds = [speedA,speedB];
    if (!rate || !left.animate || !window.Animation?.prototype.updatePlaybackRate) {
      stop();
      wheels.forEach((wheel,i) => wheel.style.transform = rotation(angles[i]));
      return;
    }
    if (lastRate !== rate) stop();
    lastRate = rate;
    nextSync = frame + 180;
    wheels.forEach((wheel,i) => {
      const direction = Math.sign(speeds[i]);
      let animation = animations[i];
      const speed = Math.abs(speeds[i]);
      let correction = 0;
      if (animation) {
        const position = direction * animation.currentTime * .36;
        // Approach small A/V offsets over time instead of snapping the wheel.
        const error = (angles[i] - position) % 360;
        correction = direction * (error > 180 ? error - 360 : error < -180 ? error + 360 : error);
        if (Math.abs(correction) > 45) {
          animation.cancel();
          animation = null;
          correction = 0;
        }
      }
      if (!animation) {
        animation = wheels[i].animate(
          [{transform:rotation(0)}, {transform:rotation(direction * 360)}],
          {duration:1000, iterations:Infinity, easing:'linear'}
        );
        animation.playbackRate = speed / 360;
        const phase = ((angles[i] * direction % 360) + 360) % 360;
        animation.startTime = frame - phase * 1000 / speed;
        animations[i] = animation;
      } else {
        const trim = Math.max(-speed * .035, Math.min(speed * .035, correction * 2));
        animation.updatePlaybackRate((speed + trim) / 360);
      }
    });
  }
  return {update,stop};
}

// Keep the glass and bearings fixed above two independently composited hubs.
// Animating a group inside the same SVG invalidates its layout on every frame.
function separateSpindles(template, vertical, aperture) {
  const face = document.querySelector(template).content.querySelector('.original');
  const base = face.querySelector('svg');
  const top = base.cloneNode(false);
  top.style.position = 'absolute';
  if (vertical) top.style.inset = '0';
  const layer = document.createElement('span');
  layer.className = 'reel-plane';
  layer.dataset.angle = vertical ? '-90' : '0';
  layer.setAttribute('aria-hidden','true');
  base.after(layer,top);
  const [vx,vy,w,h] = base.getAttribute('viewBox').split(' ').map(Number);
  let glass = top;
  if (vertical) {
    const tape = base.querySelector(vertical);
    if (tape.parentNode !== base) {
      glass = tape.parentNode.cloneNode(false);
      top.append(glass);
    }
    while (tape.nextElementSibling) glass.append(tape.nextElementSibling);
  } else {
    const slot = base.querySelector('g[clip-path="url(#slot)"]');
    glass = slot.cloneNode(false);
    top.append(glass);
    const spindle = base.querySelector('#wheelR').parentNode;
    while (spindle.nextElementSibling) glass.append(spindle.nextElementSibling);
  }
  if (aperture) {
    const [x,y,width,height,angle] = aperture;
    const points = [[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>{
      const dx = i*width/2, dy = j*height/2;
      return (x-vx+dx*Math.cos(angle)-dy*Math.sin(angle))*100/w+'% '+
        (y-vy+dx*Math.sin(angle)+dy*Math.cos(angle))*100/h+'%';
    });
    layer.style.clipPath = 'polygon('+points.join(',')+')';
  }
  for (const id of ['wheelL','wheelR']) {
    const wheel = base.querySelector('#'+id);
    const spindle = wheel.parentNode;
    const matrix = spindle.transform.baseVal.consolidate().matrix;
    const pos = vertical ? spindle.parentNode.transform.baseVal.consolidate().matrix.multiply(matrix) : matrix;
    const size = Math.hypot(pos.a,pos.b)*348;
    const hub = document.createElement('span');
    hub.id = id;
    Object.assign(hub.style,{
      left: (pos.e-vx-size/2)*100/w+'%', top:(pos.f-vy-size/2)*100/h+'%',
      width:size*100/w+'%', height:size*100/h+'%'
    });
    hub.innerHTML = '<svg viewBox="-174 -174 348 348" preserveAspectRatio="none"><use href="#tdkWheel"/></svg>';
    layer.append(hub);
    wheel.remove();
    spindle.setAttribute('transform','matrix('+[pos.a,pos.b,pos.c,pos.d,pos.e,pos.f]+')');
    glass.prepend(spindle);
  }
}
separateSpindles('#wm50Model','#wm50Tape');
separateSpindles('#wm100Model','#wm100Tape',[315,460,476,130,-63.435*Math.PI/180]);
separateSpindles('#d6cModel',null,[704,351,918,224,0]);
