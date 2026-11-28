/* =========================================================
   BEÁLLÍTÁSOK – ezeket nyugodtan írd át
   ========================================================= */
const CONFIG = {
  // Árak nettó Ft-ban (ÁFA nélkül)
  prices: {
    tier1: 30000,      // Ft/m², 1–5 m²
    tier2: 27000,      // Ft/m², 6–10 m² (10 m² felett is ezzel számol, "-tól" jelzéssel)
    setup: 25000,      // kiszállás + géptelepítés (Budapesten)
    perKm: 300,        // Ft/km Budapesten kívül (oda-vissza egy irányra számolva)
    white: 10000,      // Ft/m² fehér alányomás színes falra
    design: 25000,     // grafikai tervezés (indulóár)
    minArea: 1         // minimum elszámolt m²
  },
  // Ajánlatkérő űrlap: ha üres, az űrlap e-mail klienst nyit (mailto).
  // Formspree-hez pl.: "https://formspree.io/f/xxxxxxx"
  FORM_ENDPOINT: "",
  EMAIL: "hello@falkep.hu"
};

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const ft = n => new Intl.NumberFormat("hu-HU").format(Math.round(n / 100) * 100) + " Ft";

/* ---------- Navigáció ---------- */
const nav = $("#nav");
const onScroll = () => nav.classList.toggle("is-scrolled", scrollY > 20);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

const burger = $(".nav__burger");
burger.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  burger.setAttribute("aria-expanded", open);
});
$$(".nav__links a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("is-open"); burger.setAttribute("aria-expanded", false);
}));

// aktív menüpont görgetéskor
const sections = $$("main section[id]");
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    $$(".nav__links a").forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach(s => spy.observe(s));

/* ---------- Megjelenési animációk ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
  });
}, { threshold: .12, rootMargin: "0px 0px -40px 0px" });
$$(".reveal").forEach((el, i) => {
  // testvér elemek enyhe késleltetéssel
  const sibs = [...el.parentElement.children].filter(c => c.classList.contains("reveal"));
  el.style.transitionDelay = Math.min(sibs.indexOf(el), 6) * 70 + "ms";
  io.observe(el);
});

/* ---------- Hero: nyomtatófej animáció ---------- */
(() => {
  const frame = $("#printframe"), pct = $("#printPct");
  if (!frame) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DURATION = 7000, HOLD = 3500;
  let start = null;
  const set = p => { frame.style.setProperty("--p", p + "%"); pct.textContent = Math.round(p) + "%"; };
  if (reduce) { set(100); frame.classList.add("is-done"); return; }
  const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const loop = ts => {
    if (start === null) start = ts;
    const t = ts - start;
    if (t < DURATION) { set(ease(t / DURATION) * 100); frame.classList.remove("is-done"); }
    else if (t < DURATION + HOLD) { set(100); frame.classList.add("is-done"); }
    else start = ts;
    requestAnimationFrame(loop);
  };
  setTimeout(() => requestAnimationFrame(loop), 600);
})();

/* ---------- Galéria szűrő + lightbox ---------- */
const items = $$(".gallery__item");
$$(".filter").forEach(btn => btn.addEventListener("click", () => {
  $$(".filter").forEach(b => b.classList.toggle("is-active", b === btn));
  const f = btn.dataset.filter;
  items.forEach(it => it.classList.toggle("is-hidden", f !== "all" && it.dataset.cat !== f));
}));

const lb = $("#lightbox"), lbImg = $("img", lb), lbCap = $("figcaption", lb);
let lbIndex = 0;
const visible = () => items.filter(i => !i.classList.contains("is-hidden"));
const showLb = i => {
  const list = visible(); lbIndex = (i + list.length) % list.length;
  const it = list[lbIndex], img = $("img", it);
  lbImg.src = img.src.replace(/w=\d+/, "w=1800"); lbImg.alt = img.alt;
  lbCap.textContent = $("b", it).textContent + " · " + $("span", it).textContent;
  lb.hidden = false; document.body.style.overflow = "hidden";
};
const closeLb = () => { lb.hidden = true; document.body.style.overflow = ""; };
items.forEach(it => {
  it.tabIndex = 0;
  it.addEventListener("click", () => showLb(visible().indexOf(it)));
  it.addEventListener("keydown", e => { if (e.key === "Enter") showLb(visible().indexOf(it)); });
});
$(".lightbox__close").addEventListener("click", closeLb);
$(".lightbox__nav--prev").addEventListener("click", () => showLb(lbIndex - 1));
$(".lightbox__nav--next").addEventListener("click", () => showLb(lbIndex + 1));
lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") showLb(lbIndex - 1);
  if (e.key === "ArrowRight") showLb(lbIndex + 1);
});

/* ---------- Videók: csak akkor játszanak, ha látszanak ---------- */
(() => {
  const vids = $$("video.autoplay");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const vio = new IntersectionObserver(entries => {
    entries.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    });
  }, { threshold: .25 });
  vids.forEach(v => vio.observe(v));
})();

/* ---------- Előtte / utána csúszka ---------- */
(() => {
  const ba = $("#ba"), r = $("#baRange");
  if (!ba) return;
  const set = v => ba.style.setProperty("--x", v + "%");
  r.addEventListener("input", () => set(r.value));
  set(r.value);
})();

/* ---------- Árkalkulátor ---------- */
(() => {
  const P = CONFIG.prices;
  $('[data-price="tier1"]').textContent = ft(P.tier1) + " / m²";
  $('[data-price="tier2"]').textContent = ft(P.tier2) + " / m²";
  $('[data-price="setup"]').textContent = ft(P.setup);
  $('[data-price="white"]').textContent = "+ " + ft(P.white) + " / m²";

  const W = $("#cW"), H = $("#cH"), R = $("#cAreaRange"), A = $("#cArea"),
        km = $("#cKm"), kmWrap = $("#cKmWrap"), design = $("#cDesign"),
        total = $("#cTotal"), note = $("#cNote");

  const area = () => Math.max(P.minArea, (+W.value || 0) * (+H.value || 0));
  const calc = () => {
    const a = area();
    const wall = $('input[name="cWall"]:checked').value;
    const loc = $('input[name="cLoc"]:checked').value;
    kmWrap.hidden = loc !== "far";
    const rate = a <= 5 ? P.tier1 : P.tier2;
    let sum = a * rate + P.setup;
    if (wall === "color") sum += a * P.white;
    if (loc === "far") sum += (+km.value || 0) * P.perKm;
    if (design.checked) sum += P.design;
    A.textContent = a.toLocaleString("hu-HU", { maximumFractionDigits: 1 }) + " m²";
    R.value = Math.min(30, a);
    total.textContent = (a > 10 ? "~" : "") + ft(sum);
    note.textContent = a > 10 ? "+ ÁFA · 10 m² felett egyedi kedvezményt adunk" : "+ ÁFA, irányár";
  };
  // a csúszka a szélességet állítja a magassághoz igazítva
  R.addEventListener("input", () => {
    const h = +H.value || 2;
    W.value = (R.value / h).toFixed(1);
    calc();
  });
  $$("#calc input").forEach(i => i !== R && i.addEventListener("input", calc));
  calc();

  // kalkulátor → űrlap előtöltés
  $("#cToForm").addEventListener("click", () => {
    $("#fW").value = W.value; $("#fH").value = H.value;
  });
})();

/* ---------- Ajánlatkérő űrlap ---------- */
(() => {
  const form = $("#quoteForm"), msg = $("#formMsg");
  form.addEventListener("submit", async e => {
    e.preventDefault();
    msg.className = "form__msg"; msg.textContent = "";
    let ok = true;
    $$("[required]", form).forEach(f => {
      const bad = f.type === "checkbox" ? !f.checked : !f.value.trim() || !f.checkValidity();
      f.classList.toggle("is-invalid", bad); if (bad) ok = false;
    });
    if (!ok) { msg.classList.add("is-err"); msg.textContent = "Kérjük, töltsd ki a csillaggal jelölt mezőket."; return; }

    const data = new FormData(form);
    if (CONFIG.FORM_ENDPOINT) {
      try {
        const res = await fetch(CONFIG.FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error();
        form.reset();
        msg.classList.add("is-ok"); msg.textContent = "Köszönjük! 24 órán belül jelentkezünk.";
      } catch {
        msg.classList.add("is-err"); msg.textContent = "Hiba történt. Írj nekünk közvetlenül: " + CONFIG.EMAIL;
      }
    } else {
      // nincs háttérszolgáltatás → e-mail kliens megnyitása kitöltött levéllel
      const body = [...data.entries()].filter(([k]) => k !== "adatkezeles").map(([k, v]) => `${k}: ${v}`).join("\n");
      location.href = `mailto:${CONFIG.EMAIL}?subject=${encodeURIComponent("Ajánlatkérés – falnyomtatás")}&body=${encodeURIComponent(body)}`;
      msg.classList.add("is-ok"); msg.textContent = "Megnyitottuk a levelezőprogramodat, csak küldd el a levelet.";
    }
  });
  $$("input,select,textarea", form).forEach(f => f.addEventListener("input", () => f.classList.remove("is-invalid")));
})();

$("#year").textContent = new Date().getFullYear();
