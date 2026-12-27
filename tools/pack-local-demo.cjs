// Run with Node after changing the bundled demo. No transcoding or network I/O.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const src = 'music/complicated-heart.m4a';
const bytes = fs.readFileSync(path.join(root, src));
const output = path.join(root, 'music/demo.local.js');
// file: pages cannot fetch the small WAV clips for timed Web Audio playback.
const stops = {};
for (const folder of ['wm-dd', 'wm-3', 'wm-20']) {
  const file = folder + '/stop.wav';
  stops[file] = 'data:audio/wav;base64,' + fs.readFileSync(path.join(root, file)).toString('base64');
}
const payload = {src, data: bytes.toString('base64'), stops};
fs.writeFileSync(output, 'document.currentScript.localDemo = ' + JSON.stringify(payload) + ';\n');
console.log('Packed local demo (' + bytes.length + ' bytes)');
