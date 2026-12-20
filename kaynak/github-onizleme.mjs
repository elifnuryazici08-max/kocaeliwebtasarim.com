// GitHub Pages önizlemesi: node github-onizleme.mjs  ->  ../docs
// GitHub .asp çalıştırmaz; sayfalar .html'e, adresler göreli bağlantıya çevrilir.
// Önizleme arama motorlarına kapalıdır (noindex), asıl sitenin kopyası olarak dizine girmesin.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url'; import { renkEkle } from './renk-onizleme.mjs';
const K = path.dirname(fileURLToPath(import.meta.url)), Y = path.join(K, '../yayin'), D = path.join(K, '../docs');
fs.rmSync(D, { recursive: true, force: true });
fs.cpSync(path.join(Y, 'assets'), path.join(D, 'assets'), { recursive: true });
fs.cpSync(path.join(K, 'renk'), path.join(D, 'assets'), { recursive: true });
let n = 0;
for (const f of fs.readdirSync(Y).filter(f => f.endsWith('.asp'))) {
  let t = fs.readFileSync(path.join(Y, f), 'utf8');
  if (!t.includes('<!DOCTYPE')) continue; // 301 dosyaları
  t = t.replace(/<%[\s\S]*?%>/g, '')
    .replace(/<link rel="canonical"[^>]*>/, '')
    .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex,nofollow">')
    .replace(/(href|src|action)="\/"/g, '$1="./"')
    .replace(/(href|src|action)="\/(?!\/)([^"]*)"/g, (_, a, u) => `${a}="${u.replace(/\.asp\b/, '.html')}"`)
    .replaceAll('url(/assets/', 'url(assets/');
  fs.writeFileSync(path.join(D, f.replace('.asp', '.html')), renkEkle(t)); n++;
}
const js = path.join(D, 'assets/site.js');
fs.writeFileSync(js, fs.readFileSync(js, 'utf8').replace(/'\/(domain|whois)-sorgulama\.asp/g, "'$1-sorgulama.html"));
fs.writeFileSync(path.join(D, '.nojekyll'), '');
// kontrol: kırık bağlantı ya da kalan mutlak adres
const hata = [];
for (const f of fs.readdirSync(D).filter(f => f.endsWith('.html'))) for (const m of fs.readFileSync(path.join(D, f), 'utf8').matchAll(/(?:href|src|action)="([^"]*)"/g)) {
  const u = m[1].split(/[?#]/)[0]; if (!u || /^(https?:|tel:|mailto:|\.\/$)/.test(m[1])) continue;
  if (u.startsWith('/') || !fs.existsSync(path.join(D, u))) hata.push(`${f}: ${m[1]}`);
}
console.log(n, 'önizleme sayfası', hata.length ? hata : 'kırık bağlantı yok');
