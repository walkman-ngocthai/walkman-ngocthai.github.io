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

function installDemo() {
  const title = $('#song').textContent;
  const artist = $('#artist').textContent;
  const album = $('#album').textContent;
  const src = 'music/complicated-heart.m4a';
  let reverseFile;
  demoTrack = {
    name: artist + ' – ' + title + '.m4a',
    src,
    // Forward playback streams directly. Only reverse decoding needs all bytes.
    async arrayBuffer() {
      if (location.protocol === 'file:') throw new Error('Reverse audio requires HTTP');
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
  load(0, false);
  if (location.protocol === 'file:') {
    const script = document.createElement('script');
    script.src = 'vu/demo-levels.js?v=1';
    document.head.append(script);
  }
}
installDemo();
