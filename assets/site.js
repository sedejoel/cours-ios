(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* stockage indisponible */ } }
  };

  // Thème
  const theme = $(".theme");
  const label = () => { theme.textContent = root.dataset.theme === "dark" ? "Mode clair" : "Mode sombre"; };
  label();
  theme.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    store.set("theme", root.dataset.theme);
    label();
  });

  // Menu mobile
  const menu = $(".menu");
  menu.addEventListener("click", () => {
    menu.setAttribute("aria-expanded", $("#menu").classList.toggle("open"));
  });

  // Copier
  $$(".copy").forEach(b => b.addEventListener("click", async () => {
    const pre = b.closest(".code").querySelector("pre");
    try {
      await navigator.clipboard.writeText(pre.textContent);
      b.textContent = "Copié";
    } catch (e) {
      getSelection().selectAllChildren(pre);
      b.textContent = "Texte sélectionné";
    }
    setTimeout(() => { b.textContent = "Copier"; }, 2000);
  }));

  // Progression, conservée dans ce navigateur
  let done = [];
  try { done = JSON.parse(store.get("modules-termines")) || []; } catch (e) { done = []; }
  const paint = () => {
    $$("a[data-m]").forEach(a => a.classList.toggle("ok", done.includes(a.dataset.m)));
    $$(".fini").forEach(b => {
      const on = done.includes(b.dataset.m);
      b.setAttribute("aria-pressed", on);
      b.textContent = on ? "Module terminé ✓" : "Marquer comme terminé";
    });
  };
  $$(".fini").forEach(b => b.addEventListener("click", () => {
    const m = b.dataset.m;
    done = done.includes(m) ? done.filter(x => x !== m) : [...done, m];
    store.set("modules-termines", JSON.stringify(done));
    paint();
  }));
  paint();

  // Recherche, sans tenir compte des accents
  const norm = s => s.toLowerCase().replace(/œ/g, "oe").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const index = (window.INDEX || []).map(x => ({ m: x[0], title: x[1], id: x[2], h: x[3], a: norm(x[1] + " " + x[3]), b: norm(x[4]) }));
  const input = $(".search input"), res = $(".res");
  const search = () => {
    const words = norm(input.value).split(/\s+/).filter(Boolean);
    res.replaceChildren();
    res.hidden = !words.length;
    if (!words.length) return;
    const hits = index
      .map(x => ({ x, s: words.every(w => x.a.includes(w) || x.b.includes(w)) ? 1 + words.filter(w => x.a.includes(w)).length * 5 : 0 }))
      .filter(r => r.s).sort((p, q) => q.s - p.s).slice(0, 10);
    hits.forEach(({ x }) => {
      const a = document.createElement("a"), s = document.createElement("small");
      a.href = root.dataset.root + "modules/" + x.m + ".html#" + x.id;
      a.textContent = x.h;
      s.textContent = "Module " + Number(x.m) + ", " + x.title;
      a.append(s);
      res.append(a);
    });
    if (!hits.length) {
      const p = document.createElement("p");
      p.textContent = "Aucun résultat. Essayez un autre mot, par exemple « liste » ou « bouton ».";
      res.append(p);
    }
  };
  input.addEventListener("input", search);
  input.addEventListener("focus", search);
  document.addEventListener("click", e => { if (!e.target.closest(".search") || e.target.closest(".res a")) res.hidden = true; });
  document.addEventListener("keydown", e => { if (e.key === "Escape") res.hidden = true; });

  // Section active
  const links = $$(".toc a");
  if (links.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(l => l.classList.toggle("on", l.hash === "#" + e.target.id));
    }), { rootMargin: "-20% 0px -70% 0px" });
    $$("section[id]").forEach(s => io.observe(s));
  }
})();
