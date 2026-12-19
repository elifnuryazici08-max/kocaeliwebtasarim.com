// Konsept siteler: ana sayfadaki canlı taslak, 3B halka ve iç sayfa görselleri bu verilerden üretilir.
export const SEKTOR = {
  restoran: { ad: 'Restoran', ornek: 'Kerpe Balık', bas: 'Bu akşam masanız hazır', alt: 'Günün balığını görün, kişi sayısını seçin, yerinizi ayırın.', btn: 'Masa ayırın', nav: ['Menü', 'Mekân', 'Yol tarifi'], renk: '#0b1c19' },
  uretim: { ad: 'Üretim', ornek: 'Körfez Makina', bas: 'Ölçüsünde parça', alt: 'CNC işleme ve seri imalat. Çiziminizi yükleyin, teklifinizi alın.', btn: 'Çizim gönderin', nav: ['Ürünler', 'Makine parkı', 'Kalite'], renk: '#b84716' },
  klinik: { ad: 'Klinik', ornek: 'Sahil Diş', bas: 'Randevunuz iki dokunuş uzakta', alt: 'Hekimi seçin, boş saatleri görün, size uyanı ayırın.', btn: 'Randevu alın', nav: ['Tedaviler', 'Hekimler', 'Ulaşım'], renk: '#c9d8cc' },
  insaat: { ad: 'İnşaat', ornek: 'Yuvacık Yapı', bas: 'Gün ışığına göre çizilen evler', alt: 'Kat planlarını inceleyin, şantiyenin son durumunu görün.', btn: 'Daireleri görün', nav: ['Projeler', 'Kat planları', 'Şantiye'], renk: '#134587' },
  magaza: { ad: 'E-ticaret', ornek: 'Kartepe Doğal', bas: 'Bal gibi alışveriş', alt: 'Sepete ekleyin, kartla ödeyin, kargonuzu buradan izleyin.', btn: 'Sepete ekleyin', nav: ['Ürünler', 'Hediye', 'Kargo'], renk: '#ea46b0' },
};
export const konIc = (k, ad, on = '/assets/') => { const s = SEKTOR[k]; return `<img src="${on}foto-${k}.jpg" width="1600" height="900" alt="" loading="lazy"><div class="kn"><strong>${ad || s.ornek}</strong>${s.nav.map(n => `<span>${n}</span>`).join('')}</div><div class="ky"><b>${s.bas}</b><small>${s.alt}</small><em>${s.btn}</em></div>`; };
export const kon = (k, ad, on) => `<div class="kon k-${k}" style="--kr:${SEKTOR[k].renk}">${konIc(k, ad, on)}</div>`;
