// Run with Node after changing the bundled demo. No transcoding or network I/O.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const src = 'music/complicated-heart.m4a';
const bytes = fs.readFileSync(path.join(root, src));
const output = path.join(root, 'music/demo.local.js');
const payload = {src, data: bytes.toString('base64')};
fs.writeFileSync(output, 'document.currentScript.localDemo = ' + JSON.stringify(payload) + ';\n');
console.log('Packed local demo (' + bytes.length + ' bytes)');
