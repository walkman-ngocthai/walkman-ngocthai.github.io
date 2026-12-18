// Local build only. Open the printed address in the integrated browser.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const output = path.join(root, 'rendered');
fs.mkdirSync(output, {recursive:true});
const server = http.createServer((req, res) => {
  const origin = 'http://127.0.0.1:' + server.address().port;
  const file = req.url.slice(1);
  res.setHeader('Cache-Control','no-store');
  if (req.headers.host !== origin.slice(7)) return res.writeHead(403).end();
  if (!file) return res.end(fs.readFileSync(path.join(__dirname,'render.html')));
  if (req.method === 'GET' && /^(wm-[a-z0-9]+|cassette)\/[a-z0-9-]+\.(png|jpg|svg)$/.test(file)) {
    const source = path.join(root,file);
    if (!fs.existsSync(source)) return res.writeHead(404).end();
    res.setHeader('Content-Type',file.endsWith('.svg') ? 'image/svg+xml' : file.endsWith('.jpg') ? 'image/jpeg' : 'image/png');
    return res.end(fs.readFileSync(source));
  }
  if (req.method === 'POST' && req.headers.origin === origin &&
      /^[a-z0-9-]+\.(webp|png)$/.test(file) && +req.headers['content-length'] < 12000000) {
    const data = [];
    req.on('data',part=>data.push(part));
    req.on('end',()=>{
      const bytes = Buffer.concat(data);
      if (file.endsWith('.png') ? bytes.readUInt32BE(0)!==0x89504e47 : bytes.toString('ascii',8,12)!=='WEBP')
        return res.writeHead(400).end();
      fs.writeFileSync(path.join(output,file),bytes);
      res.end('ok');
    });
    return;
  }
  res.writeHead(403).end();
});
server.listen(0,'127.0.0.1',()=>console.log('http://127.0.0.1:'+server.address().port+'/'));
