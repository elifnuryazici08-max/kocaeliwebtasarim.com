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
      bos.append(el('strong', '', d), m, bag(bosta ? 'Bu adı ayırın' : 'Boştaki adları görün', bosta ? atak(d) : '/domain-sorgulama.asp?s=' + encodeURIComponent(d.slice(0, -4))));
    }, 700);
  };
  ad.addEventListener('input', () => sor(adYaz()));
  R.forEach(r => { r.addEventListener('change', () => degis(r)); r.parentNode.addEventListener('pointerenter', () => { new Image().src = yol + r.value + '.jpg'; }, { once: true }); });
  sektorSec = k => { const r = R.find(r => r.value === k); if (!r.checked) { r.checked = true; degis(r); } $('#canli').scrollIntoView(); };
  adYaz();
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
    $('.kdvli', h).textContent = `+ KDV (toplam ${tl(Math.round(t * (1 + F.kdv)))})`;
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
    li.append(s === 'dolu' ? bag('Whois bilgisi', '/whois-sorgulama.asp?s=' + encodeURIComponent(d)) : bag('Atak Domain’de kaydet', atak(d)));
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
