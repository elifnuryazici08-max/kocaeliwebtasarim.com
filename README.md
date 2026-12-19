# kocaeliwebtasarim.com

Kocaeli Web Tasarım sitesi. Bir Atak Domain projesidir.

**Önizleme:** https://elifnuryazici08-max.github.io/kocaeliwebtasarim.com/

| Klasör | İçerik |
|---|---|
| `kaynak/` | Metinler, tasarım ve üretim betikleri |
| `yayin/` | Sunucuya yüklenecek dosyalar (`.asp`) |
| `docs/` | GitHub Pages önizlemesi (`.html`, arama motorlarına kapalı) |

Telefon, e-posta ve fiyatlar `kaynak/ayar.mjs` içindedir. Değişiklikten sonra:

```
cd kaynak
node build.mjs
node denetim.mjs
node github-onizleme.mjs
```
