// Yerel önizleme: node onizleme.mjs  ->  http://localhost:5650
// IIS yerine geçer: .asp dosyalarındaki <% %> bloklarını ayıklar, 301'leri uygular.
import http from 'http'; import fs from 'fs'; import path from 'path'; import zlib from 'zlib'; import { fileURLToPath } from 'url';
const Y = path.join(path.dirname(fileURLToPath(import.meta.url)), '../yayin');
const T = { '.asp': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.xml': 'text/xml', '.txt': 'text/plain' };
http.createServer((q, r) => {
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p === '/') p = '/index.asp';
  const f = path.join(Y, p); if (!f.startsWith(path.normalize(Y)) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); return r.end('404'); }
  let b = fs.readFileSync(f); const e = path.extname(f), h = { 'content-type': T[e] || 'application/octet-stream', 'cache-control': e === '.asp' ? 'private' : 'max-age=86400' };
  if (e === '.asp') { let s = b.toString(); const m = s.match(/"Location", "https:\/\/[^/]+(.*?)"/); if (m && s.startsWith('<%\r\n')) { r.writeHead(301, { location: m[1] }); return r.end(); } b = Buffer.from(s.replace(/<%[\s\S]*?%>/g, '')); }
  if (/asp|js|svg|xml|txt/.test(e) && /gzip/.test(q.headers['accept-encoding'] || '')) { b = zlib.gzipSync(b); h['content-encoding'] = 'gzip'; }
  r.writeHead(200, h); r.end(b);
}).listen(5650, () => console.log('http://localhost:5650'));
