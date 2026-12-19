// Yayın öncesi denetim: node denetim.mjs
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const Y = path.join(path.dirname(fileURLToPath(import.meta.url)), '../yayin'), hata = [], bas = new Map(), ac = new Map(), gel = {}, met = {};
const oku = f => fs.readFileSync(path.join(Y, f), 'utf8'), say = fs.readdirSync(Y).filter(f => f.endsWith('.asp'));
const sayfa = say.filter(f => oku(f).includes('<!DOCTYPE')), yon = say.filter(f => !sayfa.includes(f));
const duz = t => t.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ').replace(/&\w+;/g, ' ').replace(/\s+/g, ' ');
for (const f of sayfa) {
  const t = oku(f), e = m => hata.push(f + ': ' + m), b = t.match(/<title>(.*?)<\/title>/)[1], d = t.match(/name="description" content="(.*?)"/)[1].replace(/&\w+;/g, '"');
  if (b.length > 62) e(`başlık ${b.length}`); if (d.length < 110 || d.length > 160) e(`açıklama ${d.length}`);
  if (bas.has(b)) e('başlık tekrar'); bas.set(b, f); if (ac.has(d)) e('açıklama tekrar'); ac.set(d, f);
  if ((t.match(/<h1/g) || []).length !== 1) e('h1 sayısı');
  const g = t.replace(/<%[\s\S]*?%>/g, ''); if (g.includes('<%')) e('asp artığı');
  for (const m of t.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
  const ids = [...g.matchAll(/ id="([^"]+)"/g)].map(m => m[1]).filter(x => !/^[a-e]\d$/.test(x)); if (new Set(ids).size !== ids.length) e('id tekrar ' + ids.filter((x, i) => ids.indexOf(x) !== i));
  for (const m of t.matchAll(/(?:href|src|action)="(\/[^"#?]*)/g)) { const u = m[1] === '/' ? 'index.asp' : m[1].slice(1); if (!fs.existsSync(path.join(Y, u))) e('kırık ' + m[1]); else if (yon.includes(u)) e('yönlendirilene bağlantı ' + m[1]); if (u !== f) (gel[u] ??= new Set()).add(f); }
  for (const m of t.matchAll(/<img[^>]*>/g)) if (!/alt="/.test(m[0])) e('alt yok');
  if (/262 325|atakteknoloji|google-reklam|facebook-reklam/i.test(t)) e('eski bilgi');
  met[f] = duz(t.match(/<main[\s\S]*<\/main>/)[0]);
}
for (const f of sayfa) if (!gel[f]?.size) hata.push(f + ': yetim');
// ilçe sayfalarının birbirine benzerliği (5'li kelime dizisi)
const ilce = sayfa.filter(f => /-web-tasarim\.asp$/.test(f) && !/kurumsal/.test(f)), S = t => { const k = t.toLowerCase().split(' '); return new Set(k.map((_, i) => k.slice(i, i + 5).join(' '))); };
let enb = 0, cift = ''; for (const a of ilce) for (const b of ilce) if (a < b) { const x = S(met[a]), y = S(met[b]); const o = [...x].filter(z => y.has(z)).length / Math.min(x.size, y.size); if (o > enb) { enb = o; cift = a + ' ~ ' + b; } }
console.log(`${sayfa.length} sayfa, ${yon.length} yönlendirme, ${ilce.length} ilçe. En yüksek ilçe benzerliği %${(enb * 100).toFixed(0)} (${cift})`);
console.log('Kelime: ' + ilce.map(f => f.split('-')[0] + ' ' + met[f].split(' ').length).join(', '));
const eski = fs.readFileSync(path.join(Y, '../../kocaeliwebtasarim-eski-site-yedek-20261219/sitemap.xml'), 'utf8'); for (const m of eski.matchAll(/\.com\/([^<]+)</g)) if (!say.includes(m[1])) hata.push('eski adres karşılıksız: ' + m[1]);
console.log(hata.length ? 'HATALAR\n' + hata.join('\n') : 'Hata yok');
