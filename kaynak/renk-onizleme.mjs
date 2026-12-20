// Yalnız GitHub önizlemesinde görünen renk seçici. Seçim kesinleşince renkler stil.css'teki :root satırına yazılır, bu dosya silinir.
export const RENK = {
  gok: ['Gök', '#bfe8ff', '#ffdb4d', '#edf8ff', '#0a58f5', '#0e2148', '#4a5a7c', '#cbdff0', '#ffffff'],
  nane: ['Nane', '#b9f2d6', '#ffc2ae', '#effbf5', '#00754e', '#0c3327', '#47665b', '#c9e5d8', '#ffffff'],
  limon: ['Limon', '#ffe45c', '#ffc7dd', '#fffae0', '#d62f14', '#33180f', '#6d554a', '#eadfb4', '#ffffff'],
  seftali: ['Şeftali', '#ffd2bd', '#ffe680', '#fff4ee', '#c4264f', '#401428', '#75505e', '#f0d8cc', '#ffffff'],
  lila: ['Lila', '#ddd3ff', '#d3f56b', '#f5f2ff', '#5d2fe0', '#251650', '#5c5279', '#dcd4f2', '#ffffff'],
  beyaz: ['Beyaz', '#ffffff', '#ffa35c', '#f5f5f2', '#c73e00', '#1f1d1a', '#5d5a54', '#e0ded8', '#f1f1ed'],
};
const AD = ['gok', 'gunes', 'acik', 'mavi', 'ink', 'soluk', 'cizgi', 'kart'];
const css = Object.entries(RENK).map(([k, v]) => `:root[data-renk=${k}]{${AD.map((a, i) => `--${a}:${v[i + 1]}`).join(';')}}`).join('\n') + `
:root[data-renk] :is(.gok .btn.ikinci,.ara.buyuk,.ust nav a:hover,.ust nav [aria-current]){background:var(--kart)}
@media(max-width:1180px){:root[data-renk] .ust nav a{background:none!important}}
${Object.keys(RENK).filter(k => k !== 'gok').map(k => `:root[data-renk=${k}] .duran::before{background-image:url(assets/halka-${k}.jpg)}@media(max-width:700px){:root[data-renk=${k}] .duran::before{background-image:url(assets/halka-${k}-m.jpg)}}`).join('\n')}
:root[data-renk] .canli #firma::placeholder{color:color-mix(in srgb,var(--mavi) 62%,#fff)}:root[data-renk] .onay input:not(:checked)+i::after{background:var(--soluk)}:root[data-renk] :is(input,select,textarea){border-color:var(--soluk)}:root[data-renk] .canli #firma{border-color:var(--mavi)}:root[data-renk] .ara.buyuk input{border:0}
.renksec{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:40;display:flex;gap:4px;background:#fff;border-radius:18px;padding:7px;box-shadow:0 12px 40px -8px #0006;color:#1c1c1c;max-width:calc(100vw - 20px)}
.renksec button{display:grid;justify-items:center;gap:5px;border:0;background:none;border-radius:12px;padding:8px 11px;font:600 14px/1 MS,Arial,sans-serif;color:inherit;cursor:pointer}
.renksec button[aria-pressed=true]{background:#e9e9e9}
.renksec button:focus-visible{outline-color:#1c1c1c!important}
.renksec i{display:block;width:46px;height:26px;border-radius:8px;box-shadow:inset 0 0 0 1px #0002}
@media(max-width:760px){.renksec{bottom:66px;gap:0;padding:5px}.renksec button{padding:6px;font-size:12px}.renksec i{width:38px;height:22px}}`;
const js = `(()=>{const d=document.documentElement,A=${JSON.stringify(Object.keys(RENK))};let r=new URLSearchParams(location.search).get('renk');try{r=r||localStorage.renk}catch{}if(!A.includes(r))r='gok';const sec=k=>{d.dataset.renk=k;try{localStorage.renk=k}catch{}document.querySelectorAll('.renksec button').forEach(b=>b.setAttribute('aria-pressed',b.value===k));dispatchEvent(new Event('renk'))};sec(r);addEventListener('DOMContentLoaded',()=>{sec(d.dataset.renk);document.querySelector('.renksec').addEventListener('click',e=>{const b=e.target.closest('button');if(b)sec(b.value)})})})()`;
const html = `<div class="renksec" role="group" aria-label="Renk seçenekleri">${Object.entries(RENK).map(([k, v]) => `<button type="button" value="${k}"><i style="background:linear-gradient(90deg,${v[1]} 45%,${v[2]} 45% 72%,${v[4]} 72%)"></i>${v[0]}</button>`).join('')}</div>`;
export const renkEkle = t => t.replace('</head>', `<style>${css}</style><script>${js}</script></head>`).replace('</body>', html + '</body>');
