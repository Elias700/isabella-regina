// Servidor estático mínimo para testar o build (npm run serve:dist), com gzip e cache como numa hospedagem real.
// Não é usado em produção.
const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const root = path.resolve(process.argv[2]);
const port = +process.argv[3] || 4321;
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.mp4': 'video/mp4', '.woff2': 'font/woff2',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain', '.svg': 'image/svg+xml',
};
const compressible = /^(text\/|application\/(json|manifest)|image\/svg)/;

http
  .createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p.endsWith('/')) p += 'index.html';
    const f = path.join(root, p);
    if (!f.startsWith(root)) return res.writeHead(403).end();
    fs.stat(f, (e, st) => {
      if (e) return res.writeHead(404).end('404');
      const ext = path.extname(f);
      const t = types[ext] || 'application/octet-stream';
      const cache = /-[A-Z0-9]{8}\.(js|css)$/.test(f) || p.startsWith('/media/') ? 'public, max-age=31536000, immutable' : 'public, max-age=3600';
      const range = req.headers.range;
      if (range && t === 'video/mp4') {
        const [a, b] = range.replace('bytes=', '').split('-');
        const s = +a;
        const en = b ? +b : st.size - 1;
        res.writeHead(206, { 'Content-Range': `bytes ${s}-${en}/${st.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': en - s + 1, 'Content-Type': t });
        return fs.createReadStream(f, { start: s, end: en }).pipe(res);
      }
      if (compressible.test(t) && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) {
        res.writeHead(200, { 'Content-Type': t, 'Content-Encoding': 'gzip', 'Cache-Control': cache, Vary: 'Accept-Encoding' });
        return fs.createReadStream(f).pipe(zlib.createGzip()).pipe(res);
      }
      res.writeHead(200, { 'Content-Type': t, 'Content-Length': st.size, 'Cache-Control': cache });
      fs.createReadStream(f).pipe(res);
    });
  })
  .listen(port, () => console.log(`http://localhost:${port}`));
