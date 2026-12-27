// Use the first-paint labels even before the media server responds.
const demoDownload = new AbortController();
let demoTrack = null;

// A classic script can load the bundled meter readings even when file: blocks fetch().
function setDemoLevels(src, duration, encoded) {
  if (!demoTrack || demoTrack.src !== src) return;
  demoTrack.meter = {
    duration,
    levels: Float32Array.from(atob(encoded), ch => 2 * (ch.charCodeAt(0) / 255) ** 2),
  };
  if (songs[index] === demoTrack && !audio.paused) startVU();
}

// Direct file: media cannot feed a stereo Web Audio graph. A local-only
// classic script supplies the same bytes as a File chosen with Add music.
async function readLocalDemo(track) {
  const script = document.createElement('script');
  script.src = 'music/demo.local.js';
  try {
    await new Promise(resolve => {
      script.onload = script.onerror = resolve;
      document.head.append(script);
    });
    const pack = script.localDemo;
    localStopFiles = pack?.stops;
    if (demoTrack !== track) return null;
    if (pack?.src === track.src) {
      let bytes;
      if (Uint8Array.fromBase64) {
        bytes = Uint8Array.fromBase64(pack.data);
      } else {
        const binary = atob(pack.data);
        bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      }
      return new Blob([bytes], {type: 'audio/mp4'});
    }
  } catch {
    // An older copy of the site may only have the original M4A.
  } finally {
    script.remove();
  }
  // Retain playback and premeasured VU if the local pack is absent.
  const levels = document.createElement('script');
  levels.src = 'vu/demo-levels.js?v=1';
  document.head.append(levels);
  return null;
}

function installDemo() {
  const title = $('#song').textContent;
  const artist = $('#artist').textContent;
  const album = $('#album').textContent;
  const src = 'music/complicated-heart.m4a';
  let reverseFile;
  demoTrack = {
    name: artist + ' – ' + title + '.m4a',
    src,
    // Reuse the local Blob for reverse playback. HTTP streams as before.
    async arrayBuffer() {
      if (this.localFile) {
        const file = await this.localFile;
        if (!file) throw new Error('Local demo unavailable');
        return file.arrayBuffer();
      }
      reverseFile ??= fetch(src, { signal: demoDownload.signal })
        .then(response => {
          if (!response.ok) throw new Error('Demo not available');
          return response.blob();
        })
        .catch(error => {
          reverseFile = null;
          throw error;
        });
      return (await reverseFile).arrayBuffer();
    },
  };
  tagCache.set(demoTrack, Promise.resolve({ title, artist, album }));
  songs.push(demoTrack);
  audio.preload = 'auto';
  if (location.protocol === 'file:') demoTrack.localFile = readLocalDemo(demoTrack);
  load(0, false);
}
installDemo();
