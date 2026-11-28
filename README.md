# FALKÉP – falnyomtatás weboldal

Egyoldalas, statikus weboldal (HTML + CSS + JS, nincs build lépés). Bármilyen tárhelyre feltölthető, és GitHub Pages-en is fut.

## Szerkezet

```
index.html      – a teljes oldal (szekciók: Hero, Mi ez, Szolgáltatások, Felületek, Munkáink,
                  Time-lapse, Előtte/utána, Folyamat, Adatok, Árak + kalkulátor, GYIK, Ajánlatkérés)
css/style.css   – minden stílus (a színek a fájl tetején, :root alatt)
js/main.js      – animációk, galéria, kalkulátor, űrlap. A fájl TETEJÉN van a CONFIG (árak, e-mail, űrlap)
images/         – ide jönnek a saját fotók
videos/         – ide jönnek a time-lapse videók
```

## Amit cserélni kell, mielőtt élesbe megy

- [ ] **Cégnév**: a „FALKÉP” helyőrző név. Keress rá az `index.html`-ben.
- [ ] **Telefon és e-mail**: `+36 30 123 4567` és `hello@falkep.hu` (`index.html` és `js/main.js` CONFIG).
- [ ] **Árak**: `js/main.js` → `CONFIG.prices`. A mostani számok piaci irányárak, nem a te áraid.
- [ ] **Gép adatai** (Adatok szekció, GYIK): 270 cm magasság, 1440 dpi, 1–3 m²/óra. Írd át a saját géped adataira.
- [ ] **Képek**: most Unsplash stock fotók (ingyenes, kereskedelmi célra is használható licenc). A saját munkáidat tedd az `images/` mappába, és cseréld az `src="..."` értékeket.
- [ ] **Time-lapse**: tedd a videót a `videos/` mappába (pl. `timelapse-01.mp4`), és az `index.html`-ben vedd ki a kommentből a `<source ...>` sort.
- [ ] **Előtte/utána**: most ugyanaz a kép szerepel kifakítva. Saját előtte és utána fotóval cseréld (`.ba__after` = utána, `.ba__before img` = előtte, és a CSS-ben vedd le a `filter`-t).
- [ ] **Ajánlatkérő űrlap**: alapból a látogató levelezőprogramját nyitja meg. Ha az üzenetek közvetlenül hozzád érkezzenek, regisztrálj egy ingyenes [Formspree](https://formspree.io) fiókot, és a kapott címet írd be a `CONFIG.FORM_ENDPOINT` értéknek.
- [ ] **Közösségi linkek, adatkezelési tájékoztató, impresszum**: most `href="#"`.

## Helyi megnyitás

Elég duplán kattintani az `index.html`-re.
