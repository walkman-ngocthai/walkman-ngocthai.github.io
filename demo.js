// Use the same tag reader and playback path for the demo and imported files.
const demoDownload = new AbortController();
let demoTrack = null;

async function installDemo() {
  const src = 'music/complicated-heart.m4a';
  const name = 'Michael Learns to Rock – Complicated Heart.m4a';
  const { signal } = demoDownload;
  if (location.protocol === 'file:' && !src.startsWith('data:')) {
    // Local file URLs can play media even when the browser blocks reading its bytes.
    demoTrack = { name, src };
    tagCache.set(
      demoTrack,
      Promise.resolve({
        title: 'Complicated Heart',
        artist: 'Michael Learns to Rock',
        album: 'Michael Learns to Rock: Greatest Hits',
      }),
    );
  } else {
    try {
      const response = await fetch(src, { signal });
      if (!response.ok) throw new Error('Demo not found');
      const blob = await response.blob();
      if (signal.aborted) return;
      demoTrack = new File([blob], name, { type: 'audio/mp4' });
    } catch {
      if (!signal.aborted) label('Add music from your device');
      return;
    }
  }
  songs.push(demoTrack);
  load(0, false);
}
installDemo();
