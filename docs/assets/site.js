{
const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
const WA = '905527520841', F = {"taban":10000,"sayfaDahil":10,"ekSayfa":500,"ekDil":5000,"panel":10000,"kdv":0.2}, S = {"restoran":{"ad":"Restoran","ornek":"Kerpe Balık","bas":"Bu akşam masanız hazır","alt":"Günün balığını görün, kişi sayısını seçin, yerinizi ayırın.","btn":"Masa ayırın","nav":["Menü","Mekân","Yol tarifi"],"renk":"#0b1c19"},"uretim":{"ad":"Üretim","ornek":"Körfez Makina","bas":"Ölçüsünde parça","alt":"CNC işleme ve seri imalat. Çiziminizi yükleyin, teklifinizi alın.","btn":"Çizim gönderin","nav":["Ürünler","Makine parkı","Kalite"],"renk":"#b84716"},"klinik":{"ad":"Klinik","ornek":"Sahil Diş","bas":"Randevunuz iki dokunuş uzakta","alt":"Hekimi seçin, boş saatleri görün, size uyanı ayırın.","btn":"Randevu alın","nav":["Tedaviler","Hekimler","Ulaşım"],"renk":"#c9d8cc"},"insaat":{"ad":"İnşaat","ornek":"Yuvacık Yapı","bas":"Gün ışığına göre çizilen evler","alt":"Kat planlarını inceleyin, şantiyenin son durumunu görün.","btn":"Daireleri görün","nav":["Projeler","Kat planları","Şantiye"],"renk":"#134587"},"magaza":{"ad":"E-ticaret","ornek":"Kartepe Doğal","bas":"Bal gibi alışveriş","alt":"Sepete ekleyin, kartla ödeyin, kargonuzu buradan izleyin.","btn":"Sepete ekleyin","nav":["Ürünler","Hediye","Kargo"],"renk":"#ea46b0"}};
const wa = t => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);
const tl = n => n.toLocaleString('tr-TR') + ' TL';
const HARF = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' };
const slug = s => s.toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g, c => HARF[c]).replace(/[^a-z0-9-]/g, '').replace(/^-+|-+$/g, '').slice(0, 60);
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const AZ = matchMedia('(prefers-reduced-motion:reduce)').matches;
const bag = (x, u) => { const a = el('a', '', x); a.href = u; return a; };

// kayıt sunucuları (RDAP) ve DNS
const jget = async u => { const r = await fetch(u, { signal: AbortSignal.timeout(10000) }); if (r.status === 404) return null; if (!r.ok) throw Error(r.status); return r.json(); };
const rdapUrl = d => { const u = d.split('.').pop(); return u === 'com' || u === 'net' ? `https://rdap.verisign.com/${u}/v1/domain/${d}` : u === 'org' ? `https://rdap.publicinterestregistry.org/rdap/domain/${d}` : `https://rdap.org/domain/${d}`; };
const dns = async (d, t) => { const r = await jget(`https://dns.google/resolve?name=${encodeURIComponent(d)}&type=${t}`); if (!r || (r.Status !== 0 && r.Status !== 3)) throw Error('dns'); return r; };
// 'bos' | 'dolu' | 'belki' (.tr uzantısında kayıt DNS'ten okunur, kesin değildir)
const durum = async d => { if (d.endsWith('.tr')) return (await dns(d, 'NS')).Status === 3 ? 'belki' : 'dolu'; return await jget(rdapUrl(d)) ? 'dolu' : 'bos'; };
const atak = d => 'https://www.atakdomain.com/domain-sorgulama?s=' + encodeURIComponent(d);
const alan = v => v.trim().toLocaleLowerCase('tr').replace(/^https?:\/\//, '').replace(/^www\./, '').split(/[/?#:]/)[0].split('.').map(slug).filter(Boolean).join('.');

// menü
const mac = $('.mac'), nav = $('#menu');
mac?.addEventListener('click', () => { const a = nav.classList.toggle('acikmenu'); mac.setAttribute('aria-expanded', a); document.body.style.overflow = a ? 'hidden' : ''; });

// canlı taslak: ad ve sektör değişince bütün ekran o firmanın sitesine dönüşür
const tas = $('#taslak');
let sektorSec = () => {};
if (tas) {
  const ad = $('#firma'), bos = $('.bosmu'), R = $$('#sektor input');
  let z, no = 0;
  const sek = () => R.find(r => r.checked).value;
  const yol = $('img', tas).getAttribute('src').replace(/foto-.*/, 'foto-');
  const adYaz = () => {
    const s = S[sek()], n = ad.value.trim() || s.ornek;
    ad.placeholder = s.ornek;
    $$('.kn strong', tas).forEach(e => e.textContent = n);
    $('#taslak-wa').href = wa(`Merhaba, sitenizde ${ad.value.trim() ? n + ' için ' : ''}${s.ad.toLocaleLowerCase('tr')} taslağına baktım. Web sitesi yaptırmak istiyorum, bilgi alabilir miyim?`);
    return (slug(n) || 'firmaniz') + '.com';
  };
  const kur = k => {
    const s = S[k], d = el('div', 'kon k-' + k), i = new Image(), n = el('div', 'kn'), y = el('div', 'ky');
    d.style.setProperty('--kr', s.renk); i.src = yol + k + '.jpg'; i.alt = '';
    n.append(el('strong'), ...s.nav.map(x => el('span', '', x)));
    y.append(el('b', '', s.bas), el('small', '', s.alt), el('em', '', s.btn));
    d.append(i, n, y); return [d, i];
  };
  const degis = async r => {
    const b = ++no, [d, i] = kur(r.value), e = r.parentNode.getBoundingClientRect(), t = tas.getBoundingClientRect();
    await Promise.race([i.decode().catch(() => {}), new Promise(f => setTimeout(f, 1500))]);
    if (b !== no) return;
    d.style.setProperty('--x', e.left + e.width / 2 - t.left + 'px'); d.style.setProperty('--y', '0px');
    d.classList.add('gelen'); tas.append(d); adYaz();
    const bit = () => { while (tas.firstChild !== d && d.isConnected) tas.firstChild.remove(); };
    AZ ? bit() : d.addEventListener('animationend', bit, { once: true });
  };
  let sn = 0;
  const sor = d => {
    clearTimeout(z); const b = ++sn;
    if (slug(ad.value).length < 3) { bos.textContent = 'Adınızı yazınca .com adresinin boşta olup olmadığına da bakarız.'; return; }
    z = setTimeout(async () => {
      bos.textContent = d + ' sorgulanıyor…';
      let m, bosta = false;
      try { bosta = await durum(d) === 'bos'; m = bosta ? ' şu an boşta. ' : ' kayıtlı. '; } catch { m = ' şu an sorgulanamadı. '; }
      if (b !== sn) return;
      bos.textContent = '';
      bos.append(el('strong', '', d), m, bag(bosta ? 'Bu adı ayırın' : 'Boştaki adları görün', bosta ? atak(d) : 'domain-sorgulama.html?s=' + encodeURIComponent(d.slice(0, -4))));
    }, 700);
  };
  ad.addEventListener('input', () => sor(adYaz()));
  R.forEach(r => { r.addEventListener('change', () => degis(r)); r.parentNode.addEventListener('pointerenter', () => { new Image().src = yol + r.value + '.jpg'; }, { once: true }); });
  sektorSec = k => { const r = R.find(r => r.value === k); if (!r.checked) { r.checked = true; degis(r); } $('#canli').scrollIntoView(); };
  adYaz();
}

// 3B halka: konsept siteler bir silindirin yüzeyinde döner (kütüphanesiz WebGL)
const tuval = $('.halka');
const kok = $('link[rel=icon]').getAttribute('href').replace('favicon.svg', ''), inen = {};
const indir = f => inen[f] ??= fetch(kok + f).then(r => r.blob());
const halka = async () => {
  const g = tuval.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, failIfMajorPerformanceCaveat: true });
  if (!g) return tuval.parentNode.classList.add('duran'); // ekran kartı yok: hazır görüntü
  // cihaz yavaşsa halka durur, tek kare çizilir; sürüklenince yine döner
  let yavas = AZ, agir = 0;
  const V = `#version 300 es
in vec2 p;uniform float a,w,R,hiz,ac,en;uniform vec2 egim;uniform vec3 kam;out vec2 uv;out float on;
void main(){uv=vec2(p.x,1.-p.y);float t=a+(p.x-.5)*w/R;float r=R*mix(.2,1.,ac);vec3 q=vec3(sin(t)*r,(p.y-.5)*1.+hiz*.22*sin(t*2.)+(1.-ac)*-2.5,cos(t)*r);on=cos(t);
float c=cos(egim.x),s=sin(egim.x);q.yz=mat2(c,s,-s,c)*q.yz;c=cos(egim.y);s=sin(egim.y);q.xy=mat2(c,s,-s,c)*q.xy;q.y+=kam.y;float z=kam.x-q.z;gl_Position=vec4(q.x*kam.z/en,q.y*kam.z,z*.98-.1,z);}`;
  const F = `#version 300 es
precision highp float;in vec2 uv;in float on;uniform sampler2D d;uniform float w;uniform vec3 zem;out vec4 o;
void main(){vec2 k=vec2(w,1.),q=abs((uv-.5)*k)-k*.5+.045;float m=length(max(q,0.))+min(max(q.x,q.y),0.)-.045,e=fwidth(m),A=1.-smoothstep(-e,e,m);vec2 u=uv;if(!gl_FrontFacing)u.x=1.-u.x;vec3 c=texture(d,u).rgb;
float ark=1.-smoothstep(-.6,.75,on);c=mix(c,zem,ark*.88);o=vec4(c*A,A);}`;
  const pr = g.createProgram();
  [[g.VERTEX_SHADER, V], [g.FRAGMENT_SHADER, F]].forEach(([t, s]) => { const h = g.createShader(t); g.shaderSource(h, s); g.compileShader(h); g.attachShader(pr, h); });
  g.bindAttribLocation(pr, 0, 'p'); g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) return; g.useProgram(pr);
  const U = n => g.getUniformLocation(pr, n), u = Object.fromEntries(['a', 'w', 'R', 'hiz', 'ac', 'en', 'egim', 'kam', 'zem'].map(n => [n, U(n)]));
  const N = 24, v = []; for (let i = 0; i <= N; i++) v.push(i / N, 1, i / N, 0);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array(v), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
  const K = Object.keys(S);
  const doku = async (f) => { const i = await createImageBitmap(await indir(f), innerWidth < 800 ? { resizeWidth: f.endsWith('-m.jpg') ? 300 : 800, resizeQuality: 'high' } : {}); await new Promise(b => setTimeout(b, 30)); const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, i); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); const an = g.getExtension('EXT_texture_filter_anisotropic'); if (an) g.texParameterf(g.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8); return t; };
  // geniş ve telefon görünümleri dönüşümlü dizilir
  const kart = []; for (let i = 0; i < 5; i++) kart.push([K[i], 1.6, 'kon-' + K[i] + '.jpg'], [K[(i + 2) % 5], .4875, 'kon-' + K[(i + 2) % 5] + '-m.jpg']);
  kart.forEach(k => indir(k[2]).catch(() => {})); // hepsi aynı anda iner, sırayla ekran kartına yüklenir
  let D; try { D = []; for (const k of kart) D.push(await doku(k[2])); } catch { return; }
  const ara = .17, top = kart.reduce((s, k) => s + k[1] + ara, 0), R = top / (2 * Math.PI);
  let x = 0; const aci = kart.map(k => { const m = x + k[1] / 2; x += k[1] + ara; return m / R; });
  let en, yuk, don = -aci[6] + .32, hiz = 0, tut = null, gor = true, t0 = 0, son = 0, oy = scrollY, fx = 0, fy = 0, cx = 0, cy = 0, mob, boy;
  const olc = () => { const c = getComputedStyle(document.documentElement).getPropertyValue('--gok').trim(); g.uniform3fv(u.zem, [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255)); // arkadaki kartlar zemin rengine karışır
     const b = tuval.getBoundingClientRect(), r = Math.min(devicePixelRatio, innerWidth < 800 ? 1.5 : 1.75); en = b.width; yuk = b.height; mob = en < 700; tuval.width = en * r; tuval.height = yuk * r; g.viewport(0, 0, tuval.width, tuval.height);
    // öndeki kartın boyu: başlığın altında kalan yere göre
    const ust = $('.altta').getBoundingClientRect().bottom - b.top, bosluk = yuk - ust; boy = Math.min(en * (mob ? .56 : .3), Math.max(mob ? 190 : en * .215, bosluk * .86)); tuval.oy = 1 - 2 * (ust + bosluk * (mob ? .6 : .62)) / yuk; };
  const ciz = t => {
    const dt = Math.min(50, t - son) / 1000; son = t; if (!t0) t0 = t;
    if (dt > .045) { if (++agir > 25) yavas = true; } else agir = Math.max(0, agir - 1);
    const ac = 1;
    if (!tut && !yavas) { hiz += (.11 - hiz) * Math.min(1, dt * 1.6); don += hiz * dt; }
    cx += (fx - cx) * .06; cy += (fy - cy) * .06;
    // uz: kamera uzaklığı, f: odak; öndeki kart tam "boy" piksel olur
    const uz = R + (mob ? 5.5 : 4.2), f = 2 * boy / yuk * (uz - R);
    const ex = (mob ? .13 : .12) + cy * .035, ez = (mob ? -.1 : -.075) + cx * .02;
    g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT);
    g.uniform1f(u.R, R); g.uniform1f(u.ac, ac); g.uniform1f(u.en, en / yuk); g.uniform2f(u.egim, ex, ez);
    const oney = -Math.sin(ex) * R; // öndeki kartın eğimden gelen kayması
    g.uniform3f(u.kam, uz, tuval.oy * (uz - R) / f - oney, f); g.uniform1f(u.hiz, Math.max(-1, Math.min(1, (hiz - .11) * .5)));
    kart.map((k, i) => [Math.cos(aci[i] + don), i]).sort((a, b) => a[0] - b[0]).forEach(([, i]) => { g.bindTexture(g.TEXTURE_2D, D[i]); g.uniform1f(u.w, kart[i][1]); g.uniform1f(u.a, aci[i] + don); g.drawArrays(g.TRIANGLE_STRIP, 0, (N + 1) * 2); });
  };
  let is = 0; const dongu = t => { ciz(t); is = gor && !document.hidden && !yavas ? requestAnimationFrame(dongu) : 0; };
  const basla = () => { if (!is) { son = performance.now(); is = requestAnimationFrame(dongu); } };
  const yenile = () => { olc(); basla(); };
  olc(); new ResizeObserver(yenile).observe(tuval); addEventListener('renk', yenile);
  new IntersectionObserver(([e]) => { gor = e.isIntersecting; if (gor) basla(); }).observe(tuval);
  document.addEventListener('visibilitychange', basla);
  addEventListener('scroll', () => { if (!yavas) hiz += Math.max(-.4, Math.min(.4, (scrollY - oy) * .004)); oy = scrollY; }, { passive: true });
  addEventListener('pointermove', e => { fx = e.clientX / innerWidth * 2 - 1; fy = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  tuval.addEventListener('pointerdown', e => { tut = { x: e.clientX, b: e.clientX, t: e.timeStamp }; hiz = 0; tuval.setPointerCapture(e.pointerId); });
  tuval.addEventListener('pointermove', e => { if (!tut) return; const d = (e.clientX - tut.x) / boy / R, s = Math.max(8, e.timeStamp - tut.t) / 1000; don += d; hiz = hiz * .6 + d / s * .4; tut.x = e.clientX; tut.t = e.timeStamp; if (yavas) basla(); });
  const birak = e => { if (!tut) return; const tik = e.type === 'pointerup' && Math.abs(e.clientX - tut.b) < 6; tut = null; hiz = Math.max(-3, Math.min(3, hiz));
    if (tik) { const b = tuval.getBoundingClientRect(), a = (e.clientX - b.left - en / 2) / boy / R; let en1 = 9, s; aci.forEach((q, i) => { const f = Math.abs(Math.atan2(Math.sin(q + don - a), Math.cos(q + don - a))); if (f < en1) { en1 = f; s = kart[i][0]; } }); hiz = 0; sektorSec(s); } };
  tuval.addEventListener('pointerup', birak); tuval.addEventListener('pointercancel', birak);
  tuval.classList.add('hazir'); tuval.parentNode.classList.remove('duran');
};
if (tuval) {
  // hazır görüntü HTML'de durur, halka hazır olunca yerini ona bırakır; telefonda halka ilk dokunuşta ya da kaydırmada canlanır
  const b = () => { if (b.o) return; b.o = 1; (window.requestIdleCallback || setTimeout)(halka); };
  const hazir = () => { if (innerWidth >= 800) return b(); ['pointerdown', 'scroll'].forEach(o => addEventListener(o, b, { once: true, passive: true })); };
  document.readyState === 'complete' ? hazir() : addEventListener('load', hazir);
}

// fiyat hesaplayıcı
// rakam eskisinden yenisine sayarak gider
const don = (e, son) => {
  const ilk = e.v ?? son, t0 = performance.now(); e.v = son; cancelAnimationFrame(e.z);
  const k = t => { const o = AZ ? 1 : Math.min(1, (t - t0) / 420), y = 1 - (1 - o) ** 3; e.textContent = Math.round((ilk + (son - ilk) * y) / (o < 1 ? 100 : 1)) * (o < 1 ? 100 : 1) + ''; e.textContent = (+e.textContent).toLocaleString('tr-TR'); if (o < 1) e.z = requestAnimationFrame(k); };
  k(t0);
};
$$('.hesap').forEach(h => {
  const say = () => {
    const p = +$('[name=sayfa]', h).value, d = +$('[name=dil]:checked', h).value, y = $('[name=panel]', h).checked;
    const t = F.taban + Math.max(0, p - F.sayfaDahil) * F.ekSayfa + (d - 1) * F.ekDil + (y ? F.panel : 0);
    $('.sayi', h).textContent = p;
    don($('output span', h), t);
    $('.kdvli', h).textContent = `+ KDV. KDV dahil ${tl(Math.round(t * (1 + F.kdv)))}`;
    $('a.btn', h).href = wa(`Merhaba, sitenizdeki hesaplayıcıda ${p} sayfa, ${d} dil${y ? ', yönetim paneli dahil' : ''} için ${tl(t)} + KDV çıktı. Görüşmek istiyorum.`);
  };
  h.addEventListener('input', say); say();
});

// teklif formu: bilgiler sitede saklanmaz, ziyaretçinin kendi WhatsApp veya e-posta mesajına dönüşür
$$('form.teklif').forEach(f => {
  const metin = () => { const v = new FormData(f); return `Merhaba, web sitesi teklifi istiyorum.\nAd / firma: ${v.get('ad')}\nTelefon: ${v.get('tel')}\nİhtiyaç: ${v.get('is')}\nİlçe: ${v.get('ilce')}` + (v.get('not') ? `\nNot: ${v.get('not')}` : ''); };
  f.addEventListener('submit', e => { e.preventDefault(); location.href = wa(metin()); });
  $('.eposta', f)?.addEventListener('click', () => { if (f.reportValidity()) location.href = 'mailto:info@kocaeliwebtasarim.com?subject=' + encodeURIComponent('Web sitesi teklif talebi') + '&body=' + encodeURIComponent(metin()); });
});

// araçlar
const arac = (id, is) => {
  const f = $(id); if (!f) return;
  const i = $('input[name=s]', f);
  f.addEventListener('submit', e => { e.preventDefault(); is(i.value); });
  const s = new URLSearchParams(location.search).get('s');
  if (s) { i.value = s; is(s); }
};
const yaz = (k, m) => k.replaceChildren(el('p', '', m));
const satir = (ul, d) => {
  const li = el('li'), r = el('span', 'd', 'Sorgulanıyor');
  li.append(el('b', '', d), r); ul.append(li);
  durum(d).then(s => {
    r.textContent = { bos: 'Boşta', dolu: 'Kayıtlı', belki: 'Boşta görünüyor' }[s];
    r.classList.add(s === 'dolu' ? 'dolu' : 'bos');
    li.append(s === 'dolu' ? bag('Whois bilgisi', 'whois-sorgulama.html?s=' + encodeURIComponent(d)) : bag('Atak Domain’de kaydet', atak(d)));
  }, () => { r.textContent = 'Yanıt alınamadı'; li.append(bag('Atak Domain’de sorgula', atak(d))); });
};
arac('#f-domain', v => {
  const k = $('#s-domain'), d = alan(v), ad = d.split('.')[0];
  if (ad.length < 2) return yaz(k, 'En az iki harfli bir ad yazın. Örnek: firmaadi');
  const u = d.slice(ad.length + 1), ul = el('ul', 'sonuc'), u2 = el('ul', 'sonuc'), h = el('h2', '', 'Yakın alternatifler');
  h.style.margin = '1.4em 0 .4em';
  k.replaceChildren(ul, h, u2);
  [...new Set([u, 'com', 'com.tr', 'net', 'org', 'online', 'shop', 'xyz'].filter(Boolean))].forEach(x => satir(ul, ad + '.' + x));
  ['kocaeli', 'izmit', 'online', 'tr'].forEach(x => satir(u2, ad + x + '.com'));
});

const gun = s => s ? new Date(s).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Belirtilmemiş';
const tablo = (k, b, r) => {
  const t = el('table', 'kv'), y = el('tbody'), w = el('div', 'tablo');
  r.forEach(([a, v]) => { const s = el('tr'), c = el('td', '', v); c.style.whiteSpace = 'pre-wrap'; s.append(el('td', '', a), c); y.append(s); });
  t.append(el('caption', '', b), y); w.append(t); k.append(w);
};
arac('#f-whois', async v => {
  const k = $('#s-whois'), d = alan(v);
  if (!d.includes('.')) return yaz(k, 'Alan adını uzantısıyla yazın. Örnek: atakdomain.com');
  yaz(k, d + ' sorgulanıyor…');
  try {
    if (d.endsWith('.tr')) {
      const n = await dns(d, 'NS');
      if (n.Status === 3) return yaz(k, d + ' için kayıt görünmüyor; boşta olabilir.');
      k.replaceChildren();
      tablo(k, d + ' için görünen kayıt', [['Durum', 'Kayıtlı'], ['Ad sunucuları', (n.Answer || []).filter(x => x.type === 2).map(x => x.data.replace(/\.$/, '')).join('\n') || 'Tanımlı değil']]);
      const p = el('p', '', '.tr uzantılarının kayıt ve bitiş tarihi bu araca açık değil. ');
      p.append(bag('Atak Domain whois sayfasında sorgulayın', 'https://www.atakdomain.com/whois-sorgulama')); k.append(p); return;
    }
    const r = await jget(rdapUrl(d));
    if (!r) { yaz(k, d + ' kayıtlı değil, şu an boşta. '); k.firstChild.append(bag('Atak Domain’de kaydedin', atak(d))); return; }
    const o = n => (r.events || []).find(e => e.eventAction === n)?.eventDate;
    const fn = (r.entities || []).find(e => e.roles?.includes('registrar'))?.vcardArray?.[1]?.find(x => x[0] === 'fn')?.[3];
    const bit = o('expiration'), kal = bit ? Math.ceil((new Date(bit) - Date.now()) / 864e5) : null;
    k.replaceChildren();
    tablo(k, d + ' için kayıt bilgileri', [
      ['Kayıt firması', fn || 'Belirtilmemiş'], ['İlk kayıt', gun(o('registration'))],
      ['Bitiş', gun(bit) + (kal == null ? '' : kal > 0 ? ` (${kal.toLocaleString('tr-TR')} gün kaldı)` : ' (süresi geçmiş)')],
      ['Son güncelleme', gun(o('last changed'))],
      ['Ad sunucuları', (r.nameservers || []).map(n => n.ldhName.toLowerCase()).join('\n') || 'Tanımlı değil'],
      ['Durum kodları', (r.status || []).join('\n') || 'Yok']]);
    k.append(el('p', 'kucuk', 'Sahiplik bilgisi, gizlilik kuralları nedeniyle çoğu alan adında yayımlanmaz.'));
  } catch { yaz(k, 'Kayıt sunucusu yanıt vermedi. Birazdan yeniden deneyin.'); }
});
arac('#f-dns', async v => {
  const k = $('#s-dns'), d = alan(v);
  if (!d.includes('.')) return yaz(k, 'Alan adını uzantısıyla yazın. Örnek: atakdomain.com');
  yaz(k, d + ' sorgulanıyor…');
  try {
    const T = [['A', 'Web sunucusu (A)', 1], ['AAAA', 'IPv6 adresi (AAAA)', 28], ['MX', 'E-posta sunucusu (MX)', 15], ['NS', 'Ad sunucuları (NS)', 2], ['TXT', 'Doğrulama ve SPF (TXT)', 16]];
    const r = await Promise.all(T.map(t => dns(d, t[0])));
    if (r[0].Status === 3) return yaz(k, d + ' için DNS kaydı bulunamadı. Alan adı kayıtlı olmayabilir.');
    k.replaceChildren();
    tablo(k, d + ' için DNS kayıtları', T.map((t, i) => [t[1], (r[i].Answer || []).filter(x => x.type === t[2]).map(x => x.data.replace(/^"|"$/g, '')).join('\n') || 'Kayıt yok']));
  } catch { yaz(k, 'DNS sunucusu yanıt vermedi. Birazdan yeniden deneyin.'); }
});
}
