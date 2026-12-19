{
const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
const WA = '905527520841', F = {"taban":10000,"sayfaDahil":10,"ekSayfa":500,"ekDil":5000,"panel":10000,"kdv":0.2}, S = {"uretim":{"ad":"Üretim","ornek":"Körfez Makina","bas":"Çizimden sevkiyata, ölçüsünde parça.","alt":"CNC işleme, kaynaklı imalat ve seri üretim için teklif isteyin.","btn":"Çizim gönderin","nav":["Ürünler","Makine parkı","Kalite"],"renk":["#12324a","#fff","#c2410c"],"svg":"<svg viewBox=\"0 0 800 420\" preserveAspectRatio=\"xMaxYMid slice\" aria-hidden=\"true\"><defs><linearGradient id=\"a1\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#1d4b68\"/><stop offset=\"1\" stop-color=\"#e9a06a\"/></linearGradient></defs><rect width=\"800\" height=\"420\" fill=\"url(#a1)\"/><circle cx=\"600\" cy=\"205\" r=\"58\" fill=\"#ffd9a3\"/><path d=\"M0 300q120-60 260-36t270-30 270 20v166H0z\" fill=\"#2b5a72\"/><path d=\"M640 350V92h34v258z\" fill=\"#173c52\"/><path d=\"M640 92h12v258h-12z\" fill=\"#f2b98a\"/><path d=\"M640 122h34v16h-34zM640 154h34v16h-34z\" fill=\"#f2642b\"/><path d=\"M430 350V232l70-46v46l70-46v46l70-46v46l70-46v164z\" fill=\"#0e2a3d\"/><path d=\"M500 186v46h-70zM570 186v46h-70zM640 186v46h-70zM710 186v46h-70z\" fill=\"#f4b27e\"/><path d=\"M454 262h40v30h-40zM514 262h40v30h-40zM574 262h40v30h-40zM634 262h40v30h-40z\" fill=\"#ffd9a3\"/><path d=\"M710 350v-96h90v96z\" fill=\"#123449\"/><path d=\"M724 280h60v70h-60z\" fill=\"#f2642b\"/><path d=\"M0 348h800v72H0z\" fill=\"#0a1f2e\"/></svg>"},"klinik":{"ad":"Klinik","ornek":"Sahil Diş","bas":"Randevunuzu iki dokunuşla alın.","alt":"Hekimleri tanıyın, boş saatleri görün, size uyan zamanı seçin.","btn":"Randevu al","nav":["Tedaviler","Hekimler","Ulaşım"],"renk":["#e8f3f4","#123f48","#0b7276"],"svg":"<svg viewBox=\"0 0 800 420\" preserveAspectRatio=\"xMaxYMid slice\" aria-hidden=\"true\"><defs><linearGradient id=\"b1\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#cfe9ee\"/><stop offset=\"1\" stop-color=\"#f5fbfb\"/></linearGradient></defs><rect width=\"800\" height=\"420\" fill=\"#e8f3f4\"/><path d=\"M430 40h330v230H430z\" fill=\"url(#b1)\"/><path d=\"M430 210q70-44 150-20t180-24v104H430z\" fill=\"#8cc3c4\"/><path d=\"M590 40h8v230h-8zM420 270h350v12H420z\" fill=\"#fff\"/><path d=\"M0 340h800v80H0z\" fill=\"#c9dfe1\"/><path d=\"M500 318q4-30 34-30h94l66-96q12-16 28-6t6 28l-70 112q-8 14-28 14H520q-20 0-20-22z\" fill=\"#0f8a8f\"/><path d=\"M534 288h94l66-96q12-16 28-6l-74 108q-8 10-22 10H504q8-16 30-16z\" fill=\"#3fb0b1\"/><path d=\"M570 340h36v40h-36zM530 378h116v14H530z\" fill=\"#4d7f86\"/><path d=\"M470 60q60 10 74 70\" fill=\"none\" stroke=\"#4d7f86\" stroke-width=\"8\"/><path d=\"m520 124 48-10 10 30-50 12z\" fill=\"#fff\"/><path d=\"m524 150 54-12 24 60-40 10z\" fill=\"#fff5cf\" opacity=\".7\"/><path d=\"M748 340v-60q-34-10-36-52 34 2 40 34 2-44 34-56 8 50-26 76v58z\" fill=\"#2e7d5b\"/><path d=\"M728 336h52l-8 52h-36z\" fill=\"#fff\"/></svg>"},"magaza":{"ad":"E-ticaret","ornek":"Kartepe Doğal","bas":"Köyden çıktığı gibi, kapınıza kadar.","alt":"Kartla ödeyin, kargonuzu sipariş sayfasından takip edin.","btn":"Sepete ekle","nav":["Ürünler","Hediye kutuları","Kargo"],"renk":["#f7d9c8","#4a1d1f","#a32b27"],"svg":"<svg viewBox=\"0 0 800 420\" preserveAspectRatio=\"xMaxYMid slice\" aria-hidden=\"true\"><defs><linearGradient id=\"c1\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#f2a33c\"/><stop offset=\"1\" stop-color=\"#c8641b\"/></linearGradient><linearGradient id=\"c2\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#8a2b2a\"/><stop offset=\"1\" stop-color=\"#5e1a1e\"/></linearGradient></defs><rect width=\"800\" height=\"420\" fill=\"#f7d9c8\"/><circle cx=\"620\" cy=\"200\" r=\"170\" fill=\"#f0b89d\"/><path d=\"M0 330h800v90H0z\" fill=\"#e79c7c\"/><ellipse cx=\"620\" cy=\"352\" rx=\"180\" ry=\"14\" fill=\"#c97757\"/><path d=\"M470 190h110v148q0 14-14 14h-82q-14 0-14-14z\" fill=\"url(#c1)\"/><path d=\"M470 190h26v162h-12q-14 0-14-14z\" fill=\"#f9c46e\"/><path d=\"M462 160h126v34H462z\" fill=\"#4a1d1f\"/><path d=\"M482 236h86v70h-86z\" fill=\"#fff6ea\"/><path d=\"M496 252h58v8h-58zM496 270h40v6h-40z\" fill=\"#b3332e\"/><path d=\"M610 130h40v50q34 14 34 50v108q0 14-14 14h-80q-14 0-14-14V230q0-36 34-50z\" fill=\"url(#c2)\"/><path d=\"M604 120h52v22h-52z\" fill=\"#fff6ea\"/><path d=\"M576 250h108v60H576z\" fill=\"#f2a33c\"/><path d=\"M700 270h84v82h-84z\" fill=\"#b3332e\"/><path d=\"M700 270h84l-12-18h-60z\" fill=\"#d95a4c\"/><path d=\"M734 252h16v100h-16z\" fill=\"#fff6ea\"/></svg>"},"restoran":{"ad":"Restoran","ornek":"Kerpe Balık","bas":"Bu akşam masanız hazır.","alt":"Menüye bakın, kişi sayısını seçin, yerinizi ayırın.","btn":"Masa ayır","nav":["Menü","Mekân","Yol tarifi"],"renk":["#1c2438","#fff","#b9382a"],"svg":"<svg viewBox=\"0 0 800 420\" preserveAspectRatio=\"xMaxYMid slice\" aria-hidden=\"true\"><defs><linearGradient id=\"d1\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#27325a\"/><stop offset=\"1\" stop-color=\"#e88a6a\"/></linearGradient></defs><rect width=\"800\" height=\"420\" fill=\"#1c2438\"/><path d=\"M400 30h380v240H400z\" fill=\"url(#d1)\"/><circle cx=\"640\" cy=\"206\" r=\"34\" fill=\"#ffd8a0\"/><path d=\"M400 206h380v64H400z\" fill=\"#31507a\"/><path d=\"M606 216h68v5h-68zM594 232h92v5h-92zM612 248h56v5h-56z\" fill=\"#ffd8a0\"/><path d=\"M586 30h8v240h-8zM390 270h400v12H390z\" fill=\"#0f1524\"/><path d=\"M480 0h4v70h-4zM700 0h4v50h-4z\" fill=\"#0f1524\"/><path d=\"M448 104q0-38 34-38t34 38zM668 84q0-38 34-38t34 38z\" fill=\"#e5533d\"/><circle cx=\"482\" cy=\"106\" r=\"11\" fill=\"#fff0c2\"/><circle cx=\"702\" cy=\"86\" r=\"11\" fill=\"#fff0c2\"/><path d=\"M430 340h370v80H430z\" fill=\"#f4efe6\"/><path d=\"M430 340h370v14H430z\" fill=\"#fff\"/><ellipse cx=\"590\" cy=\"344\" rx=\"104\" ry=\"17\" fill=\"#c9d6e2\"/><ellipse cx=\"590\" cy=\"339\" rx=\"92\" ry=\"13\" fill=\"#fff\"/><path d=\"M524 336q50-34 106-8l30-14-6 18 10 16-34-8q-60 18-106-4z\" fill=\"#8fa9bd\"/><circle cx=\"542\" cy=\"333\" r=\"3.500\" fill=\"#1c2438\"/><path d=\"M722 276h40q0 36-16 40v28h12v5h-32v-5h12v-28q-16-4-16-40z\" fill=\"#dfe9f2\" opacity=\".85\"/></svg>"},"insaat":{"ad":"İnşaat","ornek":"Yuvacık Yapı","bas":"Teslim tarihi sözleşmede yazan evler.","alt":"Kat planlarını inceleyin, şantiyenin son durumunu fotoğraflarla görün.","btn":"Daireleri gör","nav":["Projeler","Kat planları","Şantiye"],"renk":["#dfe9d8","#1f3a2c","#2f6b47"],"svg":"<svg viewBox=\"0 0 800 420\" preserveAspectRatio=\"xMaxYMid slice\" aria-hidden=\"true\"><defs><linearGradient id=\"e1\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#f6edd2\"/><stop offset=\"1\" stop-color=\"#cfe2d2\"/></linearGradient></defs><rect width=\"800\" height=\"420\" fill=\"url(#e1)\"/><path d=\"M400 290 480 190l70 50 90-130 170 160v150H400z\" fill=\"#a9c9b0\"/><path d=\"M0 350q360-80 800-40v110H0z\" fill=\"#79a885\"/><path d=\"M460 360V150h120v210z\" fill=\"#fff\"/><path d=\"M460 150h30v210h-30z\" fill=\"#e7dcc0\"/><path d=\"M506 170h24v26h-24zM542 170h24v26h-24zM506 214h24v26h-24zM542 214h24v26h-24zM506 258h24v26h-24zM542 258h24v26h-24zM506 302h24v26h-24zM542 302h24v26h-24z\" fill=\"#2f6b47\"/><path d=\"M610 360V214h130v146z\" fill=\"#d9b98a\"/><path d=\"M610 214h130v12H610zM610 258h130v10H610zM610 302h130v10H610z\" fill=\"#b88c56\"/><path d=\"M610 214h12v146h-12zM668 214h12v146h-12zM728 214h12v146h-12z\" fill=\"#8f6a3d\"/><path d=\"M684 84h12v130h-12z\" fill=\"#e0a21b\"/><path d=\"M560 84h220v10H560zM684 62h12v22h-12z\" fill=\"#e0a21b\"/><path d=\"m690 62-110 24M690 62l84 24\" stroke=\"#1f3a2c\" stroke-width=\"3\"/><path d=\"M592 94h3v46h-3z\" fill=\"#1f3a2c\"/><path d=\"M576 140h36v18h-36z\" fill=\"#b88c56\"/><path d=\"M0 358h800v62H0z\" fill=\"#4f8060\"/></svg>"}};
const wa = t => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);
const tl = n => n.toLocaleString('tr-TR') + ' TL';
const HARF = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' };
const slug = s => s.toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g, c => HARF[c]).replace(/[^a-z0-9-]/g, '').replace(/^-+|-+$/g, '').slice(0, 60);
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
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
mac?.addEventListener('click', () => mac.setAttribute('aria-expanded', nav.classList.toggle('acikmenu')));

// canlı taslak
const tas = $('#taslak');
if (tas) {
  const ad = $('#firma'), sah = $('.sahne', tas), bos = $('.bosmu', tas);
  let z, no = 0;
  const sek = () => $('input[name=sektor]:checked').value;
  const ciz = () => {
    const s = S[sek()], n = ad.value.trim() || s.ornek, d = (slug(n) || 'firmaniz') + '.com';
    ad.placeholder = s.ornek;
    ['--s0', '--s1', '--s2'].forEach((k, i) => sah.style.setProperty(k, s.renk[i]));
    $('svg', sah).outerHTML = s.svg;
    $('.adres b', tas).textContent = d;
    $('.in strong', sah).textContent = n;
    $$('.in span', sah).forEach((e, i) => e.textContent = s.nav[i]);
    $('.yazi b', sah).textContent = s.bas; $('.yazi small', sah).textContent = s.alt; $('.yazi em', sah).textContent = s.btn;
    $('#taslak-wa').href = wa(`Merhaba, sitenizde ${ad.value.trim() ? n + ' için ' : ''}${s.ad.toLocaleLowerCase('tr')} taslağına baktım. Web sitesi yaptırmak istiyorum, bilgi alabilir miyim?`);
    return d;
  };
  const sor = d => {
    clearTimeout(z); const b = ++no;
    if (slug(ad.value).length < 3) { bos.textContent = 'Firma adınızı yazın, .com adresinin boşta olup olmadığına da bakalım.'; return; }
    z = setTimeout(async () => {
      bos.textContent = d + ' sorgulanıyor…';
      let m, bosta = false;
      try { bosta = await durum(d) === 'bos'; m = bosta ? ' şu an boşta. ' : ' kayıtlı. '; } catch { m = ' şu an sorgulanamadı. '; }
      if (b !== no) return;
      bos.textContent = '';
      bos.append(el('strong', '', d), m, bag(bosta ? 'Bu adı ayırın' : 'Boştaki adları görün', bosta ? atak(d) : 'domain-sorgulama.html?s=' + encodeURIComponent(d.slice(0, -4))));
    }, 700);
  };
  ad.addEventListener('input', () => sor(ciz()));
  $$('input[name=sektor]').forEach(r => r.addEventListener('change', ciz));
  ciz();
}

// fiyat hesaplayıcı
$$('.hesap').forEach(h => {
  const say = () => {
    const p = +$('[name=sayfa]', h).value, d = +$('[name=dil]:checked', h).value, y = $('[name=panel]', h).checked;
    const t = F.taban + Math.max(0, p - F.sayfaDahil) * F.ekSayfa + (d - 1) * F.ekDil + (y ? F.panel : 0);
    $('.sayi', h).textContent = p;
    $('output', h).textContent = tl(t);
    $('.kdvli', h).textContent = `KDV dahil ${tl(Math.round(t * (1 + F.kdv)))}`;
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
