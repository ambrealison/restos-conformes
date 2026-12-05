// La Carte : liste, carte, fiches et avis de JT et ER.

const CFG = window.LA_CARTE_CONFIG || {};
const REMOTE = Boolean(CFG.supabaseUrl && CFG.supabaseKey);
const AUTHORS = ["JT", "ER"];
const STATUS_LABEL = { ok: "Conforme", adapt: "Adaptable", check: "À vérifier", no: "Non conforme" };
const STATUS_ORDER = ["ok", "adapt", "check", "no"];
const REVIEW_STATUS = [
  ["favori", "Coup de cœur"],
  ["teste", "Testé"],
  ["envie", "Envie d'y aller"],
  ["eviter", "À éviter"],
];
const REVIEW_LABEL = Object.fromEntries(REVIEW_STATUS);
const TYPE_LABEL = { vegan: "Vegan", vegetarien: "Végétarien", classique: "Classique" };
const MINE_FILTERS = [
  ["", "Tous"],
  ["favori", "Coups de cœur"],
  ["teste", "Testés"],
  ["envie", "Envies"],
  ["eviter", "À éviter"],
  ["jamais", "Jamais notés"],
];
const PRICE_LEVELS = ["€", "€€", "€€€", "€€€€"];

// ---------- small helpers ----------
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const safeUrl = (u) => (typeof u === "string" && /^https?:\/\//i.test(u.trim()) ? u.trim() : null);
const norm = (s) =>
  String(s ?? "")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
const num = (n, d = 1) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
const euro = (n) =>
  n == null ? "–" : `${n.toLocaleString("fr-FR", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })} €`;
const plural = (n, one, many) => `${n} ${n > 1 ? many : one}`;
const store = {
  get(k, d) {
    try {
      const v = localStorage.getItem(k);
      return v == null ? d : JSON.parse(v);
    } catch {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {
      /* stockage indisponible */
    }
  },
  del(k) {
    try {
      localStorage.removeItem(k);
    } catch {
      /* stockage indisponible */
    }
  },
};
const ICON = {
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7.5 8.5 12 4l4.5 4.5M5 13v5.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  target: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="11" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
  ext: '<svg class="ext" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path d="M14 5h5v5M19 5l-8 8M17 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

// ---------- state ----------
const state = {
  all: [],
  byId: new Map(),
  rules: null,
  generated: null,
  reviews: {}, // id -> { JT: row, ER: row }
  f: {
    q: "",
    type: "",
    cuisines: new Set(),
    arrs: new Set(),
    prices: new Set(),
    tags: new Set(),
    mine: "",
    minGoogle: null,
    minOk: 1,
    strict: false,
    showAll: false,
    noChains: false,
    inView: false,
  },
  sort: store.get("lacarte.sort", "score"),
  selected: null,
  menuFilter: "all",
  user: store.get("lacarte.user", null),
  view: "list",
};

const score = (r) => (state.f.strict ? r.mains.ok : r.mains.ok + r.mains.adapt);

// ---------- note Google : seuils tirés des déciles des notes du site ----------
const googleOf = (r) => {
  const g = r.ratings.find((x) => /google/i.test(x.platform) && x.scale === 5);
  return g ? g.score : null;
};
const gStats = { scores: [], thresholds: [], median: null };

function computeGoogleStats() {
  const s = state.all.map(googleOf).filter((x) => x != null).sort((a, b) => a - b);
  gStats.scores = s;
  if (!s.length) return;
  const q = (p) => s[Math.floor(p * (s.length - 1))];
  gStats.median = q(0.5);
  const cuts = new Set();
  for (let d = 1; d <= 9; d++) cuts.add(Math.floor(q(d / 10) * 10 + 1e-6) / 10);
  gStats.thresholds = [...cuts].sort((a, b) => a - b).map((t) => ({ t, share: topShare(t) }));
}

// Part des restos notés sur Google dont la note est au moins t.
function topShare(t) {
  const s = gStats.scores;
  if (!s.length) return null;
  return s.filter((x) => x >= t - 1e-9).length / s.length;
}
const pct = (x) => `${Math.max(1, Math.round(x * 100))} %`;

// ---------- reviews API (Supabase REST, ou stockage local) ----------
const api = {
  headers() {
    const h = { apikey: CFG.supabaseKey, "Content-Type": "application/json" };
    if (String(CFG.supabaseKey).startsWith("eyJ")) h.Authorization = `Bearer ${CFG.supabaseKey}`;
    return h;
  },
  async list() {
    if (!REMOTE) return store.get("lacarte.reviews", []);
    const res = await fetch(`${CFG.supabaseUrl}/rest/v1/reviews?select=*`, { headers: this.headers() });
    if (!res.ok) throw new Error(`lecture des avis impossible (${res.status})`);
    return res.json();
  },
  async rpc(fn, body) {
    const res = await fetch(`${CFG.supabaseUrl}/rest/v1/rpc/${fn}`, {
      method: "POST",
      headers: this.headers(),
      body: JSON.stringify(body),
    });
    const txt = await res.text();
    let json = null;
    try {
      json = txt ? JSON.parse(txt) : null;
    } catch {
      /* réponse non JSON */
    }
    if (!res.ok) throw new Error(json?.message || txt || `erreur ${res.status}`);
    return json;
  },
  async checkCode(author, code) {
    if (!REMOTE) return true;
    return (await this.rpc("check_code", { p_author: author, p_code: code })) === true;
  },
  async save(user, rv) {
    const empty = !rv.stars && !rv.status && !(rv.note || "").trim();
    if (!REMOTE) {
      const rows = store.get("lacarte.reviews", []).filter(
        (x) => !(x.restaurant_id === rv.restaurant_id && x.author === user.author)
      );
      const row = empty ? null : { ...rv, author: user.author, updated_at: new Date().toISOString() };
      if (row) rows.push(row);
      store.set("lacarte.reviews", rows);
      return row;
    }
    const row = await this.rpc("save_review", {
      p_author: user.author,
      p_code: user.code,
      p_restaurant_id: rv.restaurant_id,
      p_stars: rv.stars || null,
      p_status: rv.status || null,
      p_note: rv.note || "",
    });
    return row && row.restaurant_id ? row : null;
  },
};

function setReview(id, author, row) {
  state.reviews[id] = state.reviews[id] || {};
  if (row) state.reviews[id][author] = row;
  else delete state.reviews[id][author];
}

function ourAvg(id) {
  const rv = state.reviews[id];
  if (!rv) return null;
  const s = AUTHORS.map((a) => rv[a]?.stars).filter(Boolean);
  return s.length ? s.reduce((a, b) => a + b, 0) / s.length : null;
}

// ---------- filtering ----------
function matches(r) {
  const f = state.f;
  if (!f.showAll && score(r) < f.minOk) return false;
  if (f.type && r.type !== f.type) return false;
  if (f.noChains && r.chain) return false;
  if (f.cuisines.size && !r.cuisine.some((c) => f.cuisines.has(c))) return false;
  if (f.arrs.size && !f.arrs.has(r.arr.key)) return false;
  if (f.prices.size && !f.prices.has(r.price_level)) return false;
  for (const t of f.tags) if (!r.tags.includes(t)) return false;
  if (f.minGoogle != null) {
    const g = googleOf(r);
    if (g == null || g < f.minGoogle - 1e-9) return false;
  }
  if (f.mine) {
    const rv = state.reviews[r.id] || {};
    const rows = AUTHORS.map((a) => rv[a]).filter(Boolean);
    if (f.mine === "jamais") {
      if (rows.length) return false;
    } else if (f.mine === "teste") {
      if (!rows.some((x) => x.stars || x.status === "teste" || x.status === "favori")) return false;
    } else if (!rows.some((x) => x.status === f.mine)) return false;
  }
  if (f.q) {
    const words = norm(f.q).split(/\s+/).filter(Boolean);
    if (!words.every((w) => r._search.includes(w))) return false;
  }
  if (!inZone(r)) return false;
  if (f.inView && map && r.lat != null) {
    if (!map.getBounds().contains([r.lng, r.lat])) return false;
  }
  return true;
}

function sorted(list) {
  const by = {
    score: (a, b) => score(b) - score(a) || (b.rating_avg ?? 0) - (a.rating_avg ?? 0),
    rating: (a, b) => (b.rating_avg ?? -1) - (a.rating_avg ?? -1) || score(b) - score(a),
    ours: (a, b) => (ourAvg(b.id) ?? -1) - (ourAvg(a.id) ?? -1) || score(b) - score(a),
    price: (a, b) => (a.price.avg_main ?? 999) - (b.price.avg_main ?? 999),
    name: (a, b) => a.name.localeCompare(b.name, "fr"),
  }[state.sort];
  return [...list].sort(by || (() => 0));
}

function activeFilterCount() {
  const f = state.f;
  return (
    f.cuisines.size +
    f.arrs.size +
    f.prices.size +
    f.tags.size +
    (f.mine ? 1 : 0) +
    (f.minGoogle != null ? 1 : 0) +
    (f.minOk !== 1 ? 1 : 0) +
    (f.strict ? 1 : 0) +
    (f.showAll ? 1 : 0) +
    (f.noChains ? 1 : 0) +
    (f.inView ? 1 : 0)
  );
}

// ---------- rendering: list ----------
let visible = [];

function render() {
  visible = sorted(state.all.filter(matches));
  renderList();
  renderMarkers();
  const n = activeFilterCount();
  const badge = $("#filtersCount");
  badge.hidden = !n;
  badge.textContent = n;
  renderZoneUI();
}

function ratingBadge(r) {
  const g = r.ratings.find((x) => x.platform === "Google") || r.ratings[0];
  if (!g) return "";
  return `<span><span class="stars-mini">★</span> ${num(g.score, g.scale === 10 ? 1 : 1)}${g.scale !== 5 ? `/${g.scale}` : ""} ${esc(g.platform)}</span>`;
}

function ourMini(id) {
  const rv = state.reviews[id];
  if (!rv) return "";
  const parts = AUTHORS.filter((a) => rv[a]).map((a) => {
    const x = rv[a];
    const heart = x.status === "favori" ? '<span class="tag-heart">♥</span>' : "";
    return `<span class="our-mini"><span class="avatar avatar--${a}">${a}</span>${x.stars ? `${x.stars}★` : ""}${heart}</span>`;
  });
  return parts.join("");
}

function cardHTML(r) {
  const s = score(r);
  const total = STATUS_ORDER.reduce((a, k) => a + r.counts[k], 0);
  const bar = total
    ? STATUS_ORDER.map((k) => (r.counts[k] ? `<i class="b-${k}" style="flex:${r.counts[k]}"></i>` : "")).join("")
    : "";
  const meta = [TYPE_LABEL[r.type], ...r.cuisine.slice(0, 2), r.arr.label, r.price_level].filter(Boolean);
  const dishes = [];
  if (r.counts.ok) dishes.push(plural(r.counts.ok, "conforme", "conformes"));
  if (r.counts.adapt) dishes.push(plural(r.counts.adapt, "adaptable", "adaptables"));
  if (r.counts.check) dishes.push(`${r.counts.check} à vérifier`);
  return `<li class="card${state.selected === r.id ? " is-sel" : ""}" data-id="${esc(r.id)}" tabindex="0">
    <div class="card-top">
      <div style="flex:1;min-width:0">
        <h3>${esc(r.name)}</h3>
        <p class="meta">${meta.map(esc).join(" · ")}</p>
      </div>
      <div class="score${s ? "" : " score--zero"}" title="Plats principaux ${state.f.strict ? "conformes" : "conformes ou adaptables"}"><b>${s}</b><small>plat${s > 1 ? "s" : ""}</small></div>
    </div>
    ${r.menu ? `<div class="bar" aria-hidden="true">${bar}</div>` : '<div class="bar" aria-hidden="true"></div>'}
    <div class="card-foot">
      ${ratingBadge(r)}
      ${r.price.avg_main != null ? `<span>Plat ~${euro(Math.round(r.price.avg_main))}</span>` : ""}
      <span class="sep"></span>
      ${ourMini(r.id) || `<span style="font-size:12px">${r.menu ? esc(dishes.join(" · ")) : "carte non lue"}</span>`}
    </div>
  </li>`;
}

function renderList() {
  const ul = $("#results");
  const total = state.all.length;
  $("#count").innerHTML = `<strong>${visible.length}</strong> restaurant${visible.length > 1 ? "s" : ""} sur ${total}`;
  if (!total) {
    ul.innerHTML = `<li class="empty"><h3>Recensement en cours</h3><p>Les restaurants et leurs cartes annotées arrivent très bientôt.</p></li>`;
    return;
  }
  if (!visible.length) {
    ul.innerHTML = `<li class="empty"><h3>Aucun restaurant</h3><p>Aucune adresse ne correspond à ces filtres.</p><button class="btn-s" type="button" data-reset>Réinitialiser les filtres</button></li>`;
    return;
  }
  ul.innerHTML = visible.map(cardHTML).join("");
}

// ---------- rendering: filters ----------
function chipsHTML(items, selected, attr) {
  return items
    .map(
      ([value, label, count]) =>
        `<button type="button" class="chip${selected(value) ? " is-on" : ""}" data-${attr}="${esc(value)}">${esc(label)}${
          count != null ? `<small>${count}</small>` : ""
        }</button>`
    )
    .join("");
}

function countBy(fn) {
  const m = new Map();
  for (const r of state.all) for (const k of fn(r)) m.set(k, (m.get(k) || 0) + 1);
  return m;
}

function renderFilters() {
  const f = state.f;
  const cuisines = [...countBy((r) => r.cuisine)].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "fr"));
  $("#cuisineChips").innerHTML = chipsHTML(
    cuisines.map(([c, n]) => [c, c, n]),
    (v) => f.cuisines.has(v),
    "cuisine"
  );
  const arrs = new Map();
  for (const r of state.all) {
    const a = arrs.get(r.arr.key) || { ...r.arr, n: 0 };
    a.n++;
    arrs.set(r.arr.key, a);
  }
  $("#arrChips").innerHTML = chipsHTML(
    [...arrs.values()].sort((a, b) => a.order - b.order).map((a) => [a.key, a.label, a.n]),
    (v) => f.arrs.has(v),
    "arr"
  );
  $("#priceChips").innerHTML = chipsHTML(
    PRICE_LEVELS.map((p) => [p, p, null]),
    (v) => f.prices.has(v),
    "price"
  );
  const tags = [...countBy((r) => r.tags)].sort((a, b) => b[1] - a[1]);
  $("#tagChips").innerHTML = chipsHTML(
    tags.map(([t, n]) => [t, t, n]),
    (v) => f.tags.has(v),
    "tag"
  );
  const gOpts = [["", "Toutes", null], ...gStats.thresholds.map(({ t, share }) => [String(t), `${num(t, 1)}+`, `top ${pct(share)}`])];
  $("#googleChips").innerHTML = chipsHTML(
    gOpts,
    (v) => (v === "" ? f.minGoogle == null : f.minGoogle === Number(v)),
    "google"
  );
  $("#googleHint").textContent = gStats.median != null
    ? `Seuils calés sur les déciles des ${gStats.scores.length} notes Google du site (médiane ${num(gStats.median, 1)}). « top 30 % » : 30 % des restos notés ont au moins cette note.`
    : "";
  $("#mineChips").innerHTML = chipsHTML(
    MINE_FILTERS.map(([v, l]) => [v, l, null]),
    (v) => f.mine === v,
    "mine"
  );
  $("#minOk").textContent = f.minOk;
  $("#strict").checked = f.strict;
  $("#showAll").checked = f.showAll;
  $("#noChains").checked = f.noChains;
  $("#inView").checked = f.inView;
  $$("#typeSeg button").forEach((b) => b.classList.toggle("is-on", b.dataset.type === f.type));
}

// ---------- rendering: detail ----------
function starsHTML(n) {
  if (!n) return "";
  return `<span class="stars" aria-label="${n} sur 5">${"★".repeat(n)}<span class="off">${"★".repeat(5 - n)}</span></span>`;
}

function ourCard(r, author) {
  const row = state.reviews[r.id]?.[author];
  const mine = state.user?.author === author;
  const date = row?.updated_at ? new Date(row.updated_at).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" }) : "";
  return `<div class="our">
    <div class="our-head"><span class="avatar avatar--${author}">${author}</span>${row?.stars ? starsHTML(row.stars) : ""}</div>
    ${row?.status ? `<span class="status-tag status-tag--${esc(row.status)}">${esc(REVIEW_LABEL[row.status] || row.status)}</span>` : ""}
    ${row?.note ? `<p>${esc(row.note)}</p>` : `<p class="empty-our">${row ? "Pas d'indication." : "Pas encore d'avis."}</p>`}
    <div class="our-foot">${date ? `<span>${esc(date)}</span>` : ""}
      ${mine ? `<button class="btn-s" type="button" data-review="${esc(author)}">${row ? "Modifier" : "Noter"}</button>` : ""}
    </div>
  </div>`;
}

function menuHTML(r) {
  if (!r.menu || !r.menu.sections?.length) {
    return `<div class="no-menu">Carte non lue : ${esc(r.verdict || "aucune carte lisible en ligne.")}</div>`;
  }
  const mf = state.menuFilter;
  const keep = (it) => mf === "all" || (mf === "ok" ? it.status === "ok" : it.status !== "no");
  let hidden = 0;
  const secs = r.menu.sections
    .map((s) => {
      const items = (s.items || []).filter((it) => {
        const k = keep(it);
        if (!k) hidden++;
        return k;
      });
      if (!items.length) return "";
      return `<section class="menu-sec"><h3>${esc(s.name)}</h3><ul class="dishes">${items
        .map(
          (it) => `<li class="dish dish--${esc(it.status)}">
            <div class="dish-line"><span class="dish-name">${it.status === "no" ? esc(it.name) : `<mark>${esc(it.name)}</mark>`}</span><span class="dish-dots"></span><span class="dish-price">${
              it.price != null ? euro(it.price) : ""
            }</span></div>
            ${it.description ? `<p class="dish-desc">${esc(it.description)}</p>` : ""}
            <p class="dish-why"><span class="pill pill--${esc(it.status)}">${esc(STATUS_LABEL[it.status])}</span>${it.reason ? esc(it.reason) : ""}</p>
          </li>`
        )
        .join("")}</ul></section>`;
    })
    .join("");
  const src = safeUrl(r.menu.source);
  return `<div class="menu-tools">
      <div class="seg" id="menuSeg" role="group" aria-label="Plats affichés">
        <button type="button" data-mf="all" class="${mf === "all" ? "is-on" : ""}">Toute la carte</button>
        <button type="button" data-mf="possible" class="${mf === "possible" ? "is-on" : ""}">Possibles</button>
        <button type="button" data-mf="ok" class="${mf === "ok" ? "is-on" : ""}">Conformes</button>
      </div>
    </div>
    <div class="menu-card">${secs || '<p class="menu-hidden-note">Aucun plat dans ce filtre.</p>'}
      ${hidden ? `<p class="menu-hidden-note">${plural(hidden, "plat masqué", "plats masqués")}</p>` : ""}
    </div>
    <p class="menu-src">Carte lue ${src ? `sur <a href="${esc(src)}" target="_blank" rel="noopener">${esc(r.menu.source_kind || "la source")}</a>` : esc(r.menu.source_kind ? `(${r.menu.source_kind})` : "")}${
      r.menu.as_of ? `, le ${esc(new Date(r.menu.as_of).toLocaleDateString("fr-FR"))}` : ""
    }.${r.menu.complete ? "" : " Carte partielle."} Les cartes changent : confirmer sur place.</p>`;
}

function linksHTML(r) {
  const L = r.links || {};
  const list = [
    ["reservation", "Réserver", true],
    ["website", "Site"],
    ["menu", "Carte en ligne"],
    ["google_maps", "Google Maps"],
    ["thefork", "TheFork"],
    ["tripadvisor", "Tripadvisor"],
    ["happycow", "HappyCow"],
    ["instagram", "Instagram"],
  ];
  const out = list
    .filter(([k]) => safeUrl(L[k]))
    .map(([k, label, primary]) => `<a href="${esc(safeUrl(L[k]))}" target="_blank" rel="noopener"${primary ? ' class="primary-link"' : ""}>${label} ${ICON.ext}</a>`);
  if (r.lat != null) {
    out.push(
      `<a href="https://www.google.com/maps/dir/?api=1&destination=${r.lat},${r.lng}" target="_blank" rel="noopener">Itinéraire ${ICON.ext}</a>`
    );
  }
  return out.join("");
}

function renderDetail() {
  const el = $("#detail");
  const r = state.byId.get(state.selected);
  document.body.classList.toggle("has-detail", Boolean(r));
  if (!r) {
    el.hidden = true;
    el.innerHTML = "";
    return;
  }
  const s = score(r);
  const kicker = [TYPE_LABEL[r.type], { Neuilly: "Neuilly-sur-Seine", Levallois: "Levallois-Perret" }[r.arr.label] || `Paris ${r.arr.label}`, r.price_level]
    .filter(Boolean)
    .join(" · ");
  const ratings = r.ratings.length
    ? r.ratings
        .map((x) => {
          const u = safeUrl(x.url);
          const tag = u ? "a" : "div";
          return `<${tag} class="rating"${u ? ` href="${esc(u)}" target="_blank" rel="noopener"` : ""}>
            <small><span>${esc(x.platform)}</span>${u ? ICON.ext : ""}</small>
            <b>${num(x.score, 1)}</b><i> / ${x.scale}</i>
            <p>${x.count ? `${x.count.toLocaleString("fr-FR")} avis` : "nombre d'avis inconnu"}</p>
            ${/google/i.test(x.platform) && x.scale === 5 && gStats.scores.length ? `<p class="decile">top ${pct(topShare(x.score))} du site</p>` : ""}
          </${tag}>`;
        })
        .join("")
    : '<p class="muted" style="margin:0">Aucune note trouvée en ligne.</p>';

  const info = [];
  if (r.address) info.push(["Adresse", esc(r.address)]);
  if (r.hours) info.push(["Horaires", esc(r.hours)]);
  if (r.chain) info.push(["Chaîne", esc(r.chain)]);
  if (r.cuisine.length) info.push(["Cuisine", esc(r.cuisine.join(", "))]);

  el.innerHTML = `
    <div class="d-nav" id="dNav">
      <button class="icon-btn" type="button" data-close aria-label="Retour à la liste">${ICON.back}</button>
      <span class="d-mini">${esc(r.name)}</span>
      <span class="spacer"></span>
      ${r.lat != null ? `<button class="icon-btn" type="button" data-locate aria-label="Voir sur la carte">${ICON.target}</button>` : ""}
      <button class="icon-btn" type="button" data-share aria-label="Copier le lien">${ICON.share}</button>
    </div>
    <header class="d-head">
      <div class="d-kicker">${esc(kicker)}</div>
      <h1 class="d-title">${esc(r.name)}</h1>
      ${r.summary ? `<p class="d-summary">${esc(r.summary)}</p>` : ""}
      ${r.verdict ? `<p class="d-verdict${s ? "" : " is-none"}">${esc(r.verdict)}</p>` : ""}
    </header>
    ${
      r.menu
        ? `<div class="d-stats">
      ${STATUS_ORDER.map((k) => `<div class="stat stat--${k}"><b>${r.counts[k]}</b><span>${STATUS_LABEL[k]}${r.counts[k] > 1 && k !== "check" ? "s" : ""}</span></div>`).join("")}
    </div>`
        : ""
    }
    <section class="d-section">
      <h2>En bref</h2>
      <div class="facts">
        <div class="fact"><small>Prix moyen d'un plat</small><b>${euro(r.price.avg_main)}</b><p>${r.price.n_main ? `sur ${plural(r.price.n_main, "plat", "plats")} de la carte` : "prix non relevés"}</p></div>
        <div class="fact"><small>Plat possible moyen</small><b>${euro(r.price.avg_ok_main)}</b><p>plats conformes ou adaptables</p></div>
      </div>
    </section>
    <section class="d-section">
      <h2>Notes en ligne</h2>
      <div class="ratings">${ratings}</div>
    </section>
    <section class="d-section">
      <h2>Nos avis</h2>
      <div class="ours">${AUTHORS.map((a) => ourCard(r, a)).join("")}</div>
      ${!state.user ? `<p class="muted" style="margin:10px 0 0;font-size:13px">JT ou ER ? <button class="link" type="button" data-login>Connectez-vous</button> pour noter et laisser des indications.</p>` : ""}
    </section>
    <section class="d-section">
      <h2>La carte</h2>
      ${menuHTML(r)}
    </section>
    <section class="d-section">
      <h2>Infos et liens</h2>
      <div class="links">${linksHTML(r)}</div>
      ${info.length ? `<ul class="info-list" style="margin-top:14px">${info.map(([k, v]) => `<li><b>${k}</b><span>${v}</span></li>`).join("")}</ul>` : ""}
      ${r.tags.length ? `<div class="tags" style="margin-top:12px">${r.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>` : ""}
    </section>
    <p class="d-foot">Fiche vérifiée le ${r.researched ? esc(new Date(r.researched).toLocaleDateString("fr-FR")) : "–"} d'après les sources en ligne. Les cartes et recettes changent : en cas de doute, demander au restaurant.</p>
  `;
  el.hidden = false;
  el.scrollTop = 0;
  const nav = $("#dNav");
  el.onscroll = () => nav.classList.toggle("is-stuck", el.scrollTop > 60);
}

// ---------- map ----------
// Fond de carte : OpenFreeMap (gratuit, sans compte ni clé), rendu par MapLibre GL.
let map = null;
const markers = new Map(); // id -> { marker, el }
const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
const isDark = () =>
  document.documentElement.dataset.theme === "dark" ||
  (document.documentElement.dataset.theme !== "light" && darkQuery.matches);
const styleUrl = () => `https://tiles.openfreemap.org/styles/${isDark() ? "dark" : "positron"}`;

function initMap() {
  if (typeof maplibregl === "undefined") return;
  map = new maplibregl.Map({
    container: "map",
    style: styleUrl(),
    center: [2.3376, 48.8606],
    zoom: 12,
    minZoom: 10,
    maxZoom: 19,
    attributionControl: { compact: true },
    dragRotate: false,
    pitchWithRotate: false,
  });
  map.touchZoomRotate.disableRotation();
  map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "bottom-right");
  darkQuery.addEventListener("change", () => map.setStyle(styleUrl()));
  // Calques de la zone : à (re)créer à chaque chargement de style (thème clair ou sombre).
  map.on("style.load", ensureZoneLayers);
  bindZone();
  map.on("moveend", () => {
    if (state.f.inView) {
      visible = sorted(state.all.filter(matches));
      renderList();
    }
  });
}

function pinTone(r) {
  const s = score(r);
  return s >= 3 ? "high" : s >= 1 ? "mid" : "none";
}

function paintPin(r, entry) {
  const pin = entry.el.firstElementChild;
  pin.className = `pin pin--${pinTone(r)}${state.selected === r.id ? " is-sel" : ""}`;
  pin.firstElementChild.textContent = score(r);
  entry.el.style.zIndex = state.selected === r.id ? 1000 : 10 + score(r);
}

function renderMarkers() {
  if (!map) return;
  const keep = new Set(visible.filter((r) => r.lat != null).map((r) => r.id));
  for (const [id, entry] of markers) {
    if (!keep.has(id)) {
      entry.marker.remove();
      markers.delete(id);
    }
  }
  for (const r of visible) {
    if (r.lat == null) continue;
    let entry = markers.get(r.id);
    if (!entry) {
      const el = document.createElement("div");
      el.className = "pin-host";
      el.innerHTML = `<div class="pin"><span></span></div><span class="pin-label">${esc(r.name)}</span>`;
      el.setAttribute("role", "button");
      el.setAttribute("aria-label", r.name);
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        select(r.id, { fromMap: true });
      });
      const marker = new maplibregl.Marker({ element: el, anchor: "bottom" }).setLngLat([r.lng, r.lat]).addTo(map);
      entry = { marker, el };
      markers.set(r.id, entry);
    }
    paintPin(r, entry);
  }
}

function fitAll() {
  if (!map) return;
  const pts = state.all.filter((r) => r.lat != null);
  if (!pts.length) return;
  const b = new maplibregl.LngLatBounds();
  for (const r of pts) b.extend([r.lng, r.lat]);
  map.fitBounds(b, { padding: 50, maxZoom: 14, duration: 0 });
}

function hoverPin(id, on) {
  const entry = markers.get(id);
  if (entry) entry.el.classList.toggle("is-hover", on);
}

// ---------- zone : lasso dessiné à la main, ou cercle autour d'un point ----------
const RADII = [
  [500, "500 m", "~6 min à pied"],
  [1000, "1 km", "~12 min"],
  [2000, "2 km", "~25 min"],
];
const zone = {
  mode: null, // "draw" | "point" | null
  shape: null, // { type: "polygon", ring: [[lng, lat]…] } | { type: "circle", center: [lng, lat], radius }
  radius: 1000,
};
// Marge haute plus grande : la barre de la zone recouvre le haut de la carte.
const ZONE_PAD = { top: 130, bottom: 50, left: 50, right: 50 };
const EMPTY_FC = { type: "FeatureCollection", features: [] };
const ICON_ZONE =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="2.6 2.4"/><circle cx="12" cy="12" r="2.4" fill="currentColor"/></svg>';

function distM(a, b) {
  const R = 6371000;
  const k = Math.PI / 180;
  const dLat = (b[1] - a[1]) * k;
  const dLng = (b[0] - a[0]) * k;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[1] * k) * Math.cos(b[1] * k) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function pointInRing([x, y], ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function circleRing([lng, lat], radius, n = 72) {
  const dLat = radius / 111320;
  const dLng = radius / (111320 * Math.cos((lat * Math.PI) / 180));
  const ring = [];
  for (let i = 0; i <= n; i++) {
    const t = (2 * Math.PI * i) / n;
    ring.push([lng + dLng * Math.cos(t), lat + dLat * Math.sin(t)]);
  }
  return ring;
}

function zoneRing() {
  const s = zone.shape;
  if (!s) return null;
  return s.type === "circle" ? circleRing(s.center, s.radius) : [...s.ring, s.ring[0]];
}

function inZone(r) {
  const s = zone.shape;
  if (!s) return true;
  if (r.lat == null) return false;
  if (s.type === "circle") return distM(s.center, [r.lng, r.lat]) <= s.radius;
  return pointInRing([r.lng, r.lat], s.ring);
}

function cssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "#2D6A55";
}

function ensureZoneLayers() {
  if (!map || map.getSource("zone")) return;
  const accent = cssVar("--accent-2");
  map.addSource("zone", { type: "geojson", data: EMPTY_FC });
  map.addSource("draft", { type: "geojson", data: EMPTY_FC });
  map.addLayer({ id: "zone-fill", type: "fill", source: "zone", paint: { "fill-color": accent, "fill-opacity": 0.1 } });
  map.addLayer({
    id: "zone-line",
    type: "line",
    source: "zone",
    paint: { "line-color": accent, "line-width": 2.2, "line-dasharray": [2, 1.4] },
  });
  map.addLayer({
    id: "draft-line",
    type: "line",
    source: "draft",
    layout: { "line-cap": "round", "line-join": "round" },
    paint: { "line-color": cssVar("--pin-sel"), "line-width": 3 },
  });
  // Centre du cercle (point touché, position ou adresse).
  map.addLayer({
    id: "zone-center",
    type: "circle",
    source: "zone",
    filter: ["==", ["geometry-type"], "Point"],
    paint: {
      "circle-radius": 6,
      "circle-color": cssVar("--pin-sel"),
      "circle-stroke-width": 2.5,
      "circle-stroke-color": "#ffffff",
    },
  });
  paintZone();
}

function paintZone() {
  if (!map || !map.getSource("zone")) return;
  const ring = zoneRing();
  if (!ring) return map.getSource("zone").setData(EMPTY_FC);
  const features = [{ type: "Feature", geometry: { type: "Polygon", coordinates: [ring] }, properties: {} }];
  if (zone.shape.type === "circle") {
    features.push({ type: "Feature", geometry: { type: "Point", coordinates: zone.shape.center }, properties: {} });
  }
  map.getSource("zone").setData({ type: "FeatureCollection", features });
}

// ---------- recherche d'adresse (Base Adresse Nationale, gratuite, sans clé) ----------
const addr = { results: [], active: -1, timer: null, seq: 0 };

async function searchAddress(q) {
  const url = new URL("https://api-adresse.data.gouv.fr/search/");
  url.searchParams.set("q", q);
  url.searchParams.set("limit", "6");
  url.searchParams.set("lat", "48.8606"); // priorité aux résultats parisiens
  url.searchParams.set("lon", "2.3376");
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  return (json.features || []).map((f) => ({
    label: f.properties.label,
    context: [f.properties.postcode, f.properties.city].filter(Boolean).join(" "),
    kind: f.properties.type,
    center: f.geometry.coordinates,
  }));
}

function renderSuggestions(message) {
  const ul = $("#zbSugg");
  if (!ul) return;
  if (message) {
    ul.innerHTML = `<li class="zb-empty">${esc(message)}</li>`;
    ul.hidden = false;
    return;
  }
  ul.hidden = !addr.results.length;
  ul.innerHTML = addr.results
    .map(
      (r, i) =>
        `<li><button type="button" data-sugg="${i}" class="${i === addr.active ? "is-active" : ""}">${esc(r.label)}${
          r.context && !r.label.includes(r.context) ? `<small>${esc(r.context)}</small>` : ""
        }</button></li>`
    )
    .join("");
}

function pickAddress(i) {
  const r = addr.results[i];
  if (!r) return;
  addr.results = [];
  setZoneShape({ type: "circle", center: r.center, radius: zone.radius, label: r.label });
}

function onAddressInput(q) {
  clearTimeout(addr.timer);
  addr.active = -1;
  if (q.trim().length < 3) {
    addr.results = [];
    renderSuggestions();
    return;
  }
  const seq = ++addr.seq;
  addr.timer = setTimeout(async () => {
    try {
      const results = await searchAddress(q.trim());
      if (seq !== addr.seq) return; // une frappe plus récente a pris le relais
      addr.results = results;
      renderSuggestions(results.length ? null : "Aucune adresse trouvée");
    } catch {
      if (seq === addr.seq) renderSuggestions("Recherche d'adresse indisponible");
    }
  }, 220);
}

function setDraft(points) {
  if (!map || !map.getSource("draft")) return;
  map.getSource("draft").setData(
    points.length > 1 ? { type: "Feature", geometry: { type: "LineString", coordinates: points }, properties: {} } : EMPTY_FC
  );
}

function setMapInteractions(on) {
  for (const h of ["dragPan", "boxZoom", "doubleClickZoom", "touchZoomRotate"]) {
    if (on) map[h].enable();
    else map[h].disable();
  }
  if (on) map.touchZoomRotate.disableRotation();
}

function setZoneMode(mode) {
  if (!map) return;
  zone.mode = mode;
  const wrap = $(".map-wrap");
  wrap.classList.toggle("is-drawing", mode === "draw");
  wrap.classList.toggle("is-picking", mode === "point");
  setMapInteractions(mode !== "draw");
  if (mode !== "draw") setDraft([]);
  $$("#mapTools button").forEach((b) => b.classList.toggle("is-on", b.dataset.tool === mode));
  addr.results = [];
  renderZoneUI();
  if (mode === "address") $("#zbAddress")?.focus();
}

function setZoneShape(shape, { fit = true } = {}) {
  zone.shape = shape;
  if (shape?.type === "circle") zone.radius = shape.radius;
  store.set("lacarte.zone", shape);
  paintZone();
  setZoneMode(null);
  render();
  if (shape && fit && map) {
    const ring = zoneRing();
    const b = new maplibregl.LngLatBounds();
    for (const p of ring) b.extend(p);
    map.fitBounds(b, { padding: ZONE_PAD, maxZoom: 16, duration: 600 });
  }
}

function zoneCount() {
  return visible.length;
}

function renderZoneUI() {
  const bar = $("#zoneBar");
  const chip = $("#zoneChip");
  const radiusChips = (cur) =>
    RADII.map(
      ([m, label, walk]) =>
        `<button type="button" data-radius="${m}" class="${cur === m ? "is-on" : ""}" title="${walk}">${label}<small>${walk}</small></button>`
    ).join("");
  const isMobile = window.matchMedia("(max-width: 900px)").matches;
  const radiusLabel = (m) => (m >= 1000 ? `${m / 1000} km` : `${m} m`);

  // En cours de saisie d'adresse : ne pas reconstruire le champ (on perdrait la frappe).
  if (zone.mode === "address" && bar.dataset.mode === "address" && !bar.hidden) {
    $$("#zoneBar [data-radius]").forEach((b) => b.classList.toggle("is-on", Number(b.dataset.radius) === zone.radius));
    return;
  }
  bar.dataset.mode = zone.mode || "";

  if (zone.mode === "address") {
    bar.innerHTML = `<form class="zb-search" id="zbForm" role="search" autocomplete="off"><input type="search" id="zbAddress" placeholder="Une adresse ou une rue (ex. 12 rue de Rivoli)" aria-label="Adresse" enterkeyhint="search"><ul class="zb-sugg" id="zbSugg" hidden></ul></form>${radiusChips(zone.radius)}<button type="button" data-zone="cancel">Annuler</button>`;
  } else if (zone.mode === "draw") {
    bar.innerHTML = `<span class="zb-text">Tracez le contour de la zone sans relâcher</span><button type="button" data-zone="cancel">Annuler</button>`;
  } else if (zone.mode === "point") {
    bar.innerHTML = `<span class="zb-text">Touchez la carte pour placer le centre</span>${radiusChips(zone.radius)}<span class="zb-sep"></span><button type="button" data-zone="locate">Ma position</button><button type="button" data-zone="cancel">Annuler</button>`;
  } else if (zone.shape) {
    const n = zoneCount();
    const where = zone.shape.label ? `<span class="zb-where">à ${radiusLabel(zone.shape.radius)} de ${esc(zone.shape.label)}</span>` : "";
    bar.innerHTML = `<span class="zb-text"><b>${n}</b> resto${n > 1 ? "s" : ""} dans la zone ${where}</span>${
      zone.shape.type === "circle" ? radiusChips(zone.shape.radius) + '<span class="zb-sep"></span>' : ""
    }${isMobile ? `<button type="button" class="zb-main" data-zone="list">Voir la liste</button>` : ""}<button type="button" data-zone="clear">Effacer</button>`;
  }
  bar.hidden = !zone.mode && !zone.shape;

  if (zone.shape) {
    const what =
      zone.shape.type === "circle"
        ? zone.shape.label
          ? `À moins de ${radiusLabel(zone.shape.radius)} de ${esc(zone.shape.label)}`
          : `Dans un rayon de ${radiusLabel(zone.shape.radius)} sur la carte`
        : "Dans la zone dessinée sur la carte";
    chip.innerHTML = `${ICON_ZONE}<span>${what}</span><button type="button" data-zone="show">Voir</button><button type="button" data-zone="clear">Effacer</button>`;
  }
  chip.hidden = !zone.shape;
}

function bindZone() {
  if (!map) return;
  const box = map.getCanvasContainer();
  let drawing = false;
  let pts = [];
  let last = null;

  const local = (e) => {
    const r = box.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };

  box.addEventListener("pointerdown", (e) => {
    if (zone.mode !== "draw" || e.button > 0) return;
    e.preventDefault();
    e.stopPropagation();
    last = local(e);
    const ll = map.unproject(last);
    pts = [[ll.lng, ll.lat]];
    drawing = true;
    try {
      box.setPointerCapture(e.pointerId);
    } catch {
      /* capture impossible : le tracé marche quand même tant que le pointeur reste sur la carte */
    }
  });
  box.addEventListener("pointermove", (e) => {
    if (!drawing) return;
    e.preventDefault();
    const p = local(e);
    if (Math.hypot(p[0] - last[0], p[1] - last[1]) < 4) return;
    last = p;
    const ll = map.unproject(p);
    pts.push([ll.lng, ll.lat]);
    setDraft(pts);
  });
  const finish = (e) => {
    if (!drawing) return;
    drawing = false;
    try {
      box.releasePointerCapture(e.pointerId);
    } catch {
      /* rien à relâcher */
    }
    if (pts.length < 6) {
      setDraft([]);
      toast("Zone trop petite : tracez un contour plus grand");
      return;
    }
    setZoneShape({ type: "polygon", ring: pts });
  };
  box.addEventListener("pointerup", finish);
  box.addEventListener("pointercancel", finish);

  map.on("click", (e) => {
    if (zone.mode !== "point") return;
    setZoneShape({ type: "circle", center: [e.lngLat.lng, e.lngLat.lat], radius: zone.radius });
  });

  $("#mapTools").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    setZoneMode(zone.mode === b.dataset.tool ? null : b.dataset.tool);
  });

  const onZoneAction = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.sugg != null) return pickAddress(Number(b.dataset.sugg));
    if (b.dataset.radius) {
      const m = Number(b.dataset.radius);
      zone.radius = m;
      if (zone.shape?.type === "circle" && !zone.mode) setZoneShape({ ...zone.shape, radius: m });
      else renderZoneUI();
      return;
    }
    const a = b.dataset.zone;
    if (a === "cancel") setZoneMode(null);
    else if (a === "clear") setZoneShape(null);
    else if (a === "list") setView("list");
    else if (a === "show") {
      setView("map");
      setTimeout(() => {
        const b2 = new maplibregl.LngLatBounds();
        for (const p of zoneRing()) b2.extend(p);
        map.fitBounds(b2, { padding: ZONE_PAD, maxZoom: 16, duration: 600 });
      }, 60);
    } else if (a === "locate") {
      if (!navigator.geolocation) return toast("Position indisponible sur cet appareil");
      toast("Recherche de votre position…");
      navigator.geolocation.getCurrentPosition(
        (pos) =>
          setZoneShape({
            type: "circle",
            center: [pos.coords.longitude, pos.coords.latitude],
            radius: zone.radius,
            label: "votre position",
          }),
        () => toast("Position refusée ou introuvable"),
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
      );
    }
  };
  $("#zoneBar").addEventListener("click", onZoneAction);
  $("#zoneChip").addEventListener("click", onZoneAction);

  // Champ d'adresse : frappe, flèches, Entrée, Échap.
  $("#zoneBar").addEventListener("input", (e) => {
    if (e.target.id === "zbAddress") onAddressInput(e.target.value);
  });
  $("#zoneBar").addEventListener("keydown", (e) => {
    if (e.target.id !== "zbAddress") return;
    const n = addr.results.length;
    if (e.key === "ArrowDown" && n) {
      e.preventDefault();
      addr.active = (addr.active + 1) % n;
      renderSuggestions();
    } else if (e.key === "ArrowUp" && n) {
      e.preventDefault();
      addr.active = (addr.active - 1 + n) % n;
      renderSuggestions();
    } else if (e.key === "Escape") {
      e.stopPropagation();
      setZoneMode(null);
    }
  });
  $("#zoneBar").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (addr.results.length) return pickAddress(Math.max(0, addr.active));
    const q = $("#zbAddress")?.value.trim();
    if (!q || q.length < 3) return;
    try {
      addr.results = await searchAddress(q);
      if (addr.results.length) pickAddress(0);
      else renderSuggestions("Aucune adresse trouvée");
    } catch {
      renderSuggestions("Recherche d'adresse indisponible");
    }
  });
}

function restoreZone() {
  const s = store.get("lacarte.zone", null);
  const okPt = (p) => Array.isArray(p) && p.length === 2 && p.every((x) => typeof x === "number" && isFinite(x));
  if (s?.type === "circle" && okPt(s.center) && s.radius > 0) {
    zone.shape = { type: "circle", center: s.center, radius: s.radius };
    if (typeof s.label === "string" && s.label.length < 200) zone.shape.label = s.label;
  }
  else if (s?.type === "polygon" && Array.isArray(s.ring) && s.ring.length >= 3 && s.ring.every(okPt)) zone.shape = s;
  if (zone.shape?.type === "circle") zone.radius = zone.shape.radius;
}

// ---------- selection ----------
function select(id, { fromMap = false, fromHash = false } = {}) {
  const prev = state.selected;
  state.selected = id && state.byId.has(id) ? id : null;
  state.menuFilter = "all";
  for (const pid of [prev, state.selected]) {
    const r = pid && state.byId.get(pid);
    const entry = pid && markers.get(pid);
    if (r && entry) paintPin(r, entry);
  }
  $$("#results .card").forEach((c) => c.classList.toggle("is-sel", c.dataset.id === state.selected));
  renderDetail();
  const r = state.byId.get(state.selected);
  if (r && map && r.lat != null && !fromMap) {
    const b = map.getBounds();
    const padLng = (b.getEast() - b.getWest()) * 0.1;
    const padLat = (b.getNorth() - b.getSouth()) * 0.1;
    const inside =
      r.lng > b.getWest() + padLng && r.lng < b.getEast() - padLng && r.lat > b.getSouth() + padLat && r.lat < b.getNorth() - padLat;
    if (!inside) map.easeTo({ center: [r.lng, r.lat], duration: 500 });
  }
  if (!fromHash) {
    const target = state.selected ? `#/r/${encodeURIComponent(state.selected)}` : " ";
    if (location.hash !== target) {
      if (state.selected) location.hash = target;
      else history.replaceState(null, "", location.pathname + location.search);
    }
  }
}

function syncHash() {
  const m = location.hash.match(/^#\/r\/(.+)$/);
  const id = m ? decodeURIComponent(m[1]) : null;
  if (id !== state.selected) select(id, { fromHash: true });
}

// ---------- dialogs ----------
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => (t.hidden = true), 2600);
}

function renderUser() {
  const b = $("#userBtn");
  if (state.user) {
    b.classList.add("is-in");
    b.innerHTML = `<span class="avatar avatar--${esc(state.user.author)}">${esc(state.user.author)}</span>${esc(state.user.author)}`;
    b.setAttribute("aria-label", `Connecté en tant que ${state.user.author}`);
  } else {
    b.classList.remove("is-in");
    b.textContent = "Se connecter";
  }
}

let loginAuthor = null;
function openLogin() {
  const d = $("#loginDialog");
  const logged = Boolean(state.user);
  $("#loginError").hidden = true;
  $("#codeInput").value = "";
  loginAuthor = state.user?.author || null;
  $$("#authorSeg button").forEach((b) => b.classList.toggle("is-on", b.dataset.author === loginAuthor));
  $("#loginDialog h2").textContent = logged ? `Connecté : ${state.user.author}` : "Qui note ?";
  $("#authorSeg").hidden = logged;
  $("#codeField").hidden = logged || !REMOTE;
  $("#loginSubmit").textContent = logged ? "Se déconnecter" : "Se connecter";
  $("#loginHelp").textContent = logged
    ? "Vos notes et indications restent enregistrées."
    : REMOTE
      ? "Les notes et indications sont visibles par tous ; seuls JT et ER peuvent en écrire, avec leur code."
      : "Base partagée pas encore branchée : les notes restent sur cet appareil.";
  d.showModal();
}

async function submitLogin(e) {
  e.preventDefault();
  if (state.user) {
    state.user = null;
    store.del("lacarte.user");
    $("#loginDialog").close();
    renderUser();
    renderDetail();
    toast("Déconnecté");
    return;
  }
  const err = $("#loginError");
  err.hidden = true;
  if (!loginAuthor) {
    err.textContent = "Choisissez JT ou ER.";
    err.hidden = false;
    return;
  }
  const code = $("#codeInput").value.trim();
  if (REMOTE && !code) {
    err.textContent = "Entrez votre code.";
    err.hidden = false;
    return;
  }
  $("#loginSubmit").disabled = true;
  try {
    const ok = await api.checkCode(loginAuthor, code);
    if (!ok) throw new Error("Code incorrect.");
    state.user = { author: loginAuthor, code: REMOTE ? code : null };
    store.set("lacarte.user", state.user);
    $("#loginDialog").close();
    renderUser();
    renderDetail();
    toast(`Bonjour ${loginAuthor}`);
  } catch (ex) {
    err.textContent = ex.message === "Code incorrect." ? ex.message : `Connexion impossible : ${ex.message}`;
    err.hidden = false;
  } finally {
    $("#loginSubmit").disabled = false;
  }
}

const draft = { stars: 0, status: null };
function openReview() {
  const r = state.byId.get(state.selected);
  if (!r || !state.user) return;
  const row = state.reviews[r.id]?.[state.user.author];
  draft.stars = row?.stars || 0;
  draft.status = row?.status || null;
  $("#reviewTitle").textContent = `Avis de ${state.user.author}`;
  $("#reviewSub").textContent = r.name;
  $("#noteInput").value = row?.note || "";
  $("#reviewError").hidden = true;
  $("#reviewDelete").hidden = !row;
  renderDraft();
  $("#reviewDialog").showModal();
}

function renderDraft() {
  $("#starsInput").innerHTML = [1, 2, 3, 4, 5]
    .map(
      (n) =>
        `<button type="button" role="radio" aria-checked="${draft.stars === n}" aria-label="${n} sur 5" data-star="${n}" class="${n <= draft.stars ? "is-on" : ""}">★</button>`
    )
    .join("");
  $("#statusInput").innerHTML = REVIEW_STATUS.map(
    ([v, l]) => `<button type="button" class="chip${draft.status === v ? " is-on" : ""}" data-status="${v}">${l}</button>`
  ).join("");
}

async function saveReview(clear = false) {
  const r = state.byId.get(state.selected);
  if (!r || !state.user) return;
  const err = $("#reviewError");
  err.hidden = true;
  const rv = clear
    ? { restaurant_id: r.id, stars: null, status: null, note: "" }
    : { restaurant_id: r.id, stars: draft.stars || null, status: draft.status, note: $("#noteInput").value.trim() };
  $("#reviewSave").disabled = true;
  try {
    const row = await api.save(state.user, rv);
    setReview(r.id, state.user.author, row);
    $("#reviewDialog").close();
    renderDetail();
    renderList();
    toast(row ? "Avis enregistré" : "Avis effacé");
  } catch (ex) {
    err.textContent = /code invalide/i.test(ex.message)
      ? "Code refusé : reconnectez-vous."
      : `Enregistrement impossible : ${ex.message}`;
    err.hidden = false;
  } finally {
    $("#reviewSave").disabled = false;
  }
}

function renderRules() {
  const R = state.rules;
  if (!R) return;
  $("#rulesBody").innerHTML = `
    <h2>Les règles de JT</h2>
    <p class="muted">${esc(R.diet)} ${R.notes.map(esc).join(" ")}</p>
    <div class="cols">
      <div><h3>Exclus</h3>${R.excluded.map((g) => `<h4>${esc(g.group)}</h4><ul class="x">${g.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`).join("")}</div>
      <div><h3>Autorisés</h3>${R.allowed.map((g) => `<h4>${esc(g.group)}</h4><ul class="v">${g.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`).join("")}
        <h3 style="margin-top:22px">Les 4 statuts d'un plat</h3>
        <div class="legend-list">${Object.entries(R.statuses)
          .map(([k, v]) => `<div><span class="pill pill--${k}">${esc(v.label)}</span><span>${esc(v.help)}</span></div>`)
          .join("")}</div>
      </div>
    </div>
    <p class="note">Les plats sont classés d'après le texte des cartes publiées en ligne (site du restaurant, TheFork, plateformes de livraison). Une carte ne dit pas tout : les plats « À vérifier » demandent une question au serveur, et même un plat « Conforme » mérite un mot en commandant. Un bowl ou une assiette « à composer » est conforme si l'on peut le composer uniquement avec des éléments conformes (la composition est indiquée). Liste de restaurants : tous les vegan et végétariens recensés à Paris, Neuilly et Levallois, les restaurants de poké, plus une sélection de restaurants classiques. Données du ${esc(
      new Date(state.generated).toLocaleDateString("fr-FR")
    )}.</p>`;
}

// ---------- events ----------
function bind() {
  let qTimer;
  $("#q").addEventListener("input", (e) => {
    clearTimeout(qTimer);
    qTimer = setTimeout(() => {
      state.f.q = e.target.value;
      render();
    }, 120);
  });
  $("#typeSeg").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    state.f.type = b.dataset.type;
    renderFilters();
    render();
  });
  $("#filtersToggle").addEventListener("click", () => {
    const f = $("#filters");
    f.hidden = !f.hidden;
    $("#filtersToggle").setAttribute("aria-expanded", String(!f.hidden));
  });
  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const f = state.f;
    const toggle = (set, v) => (set.has(v) ? set.delete(v) : set.add(v));
    if (b.dataset.cuisine != null) toggle(f.cuisines, b.dataset.cuisine);
    else if (b.dataset.arr != null) toggle(f.arrs, b.dataset.arr);
    else if (b.dataset.price != null) toggle(f.prices, b.dataset.price);
    else if (b.dataset.tag != null) toggle(f.tags, b.dataset.tag);
    else if (b.dataset.mine != null) f.mine = b.dataset.mine;
    else if (b.dataset.google != null) f.minGoogle = b.dataset.google === "" ? null : Number(b.dataset.google);
    else if (b.dataset.step) f.minOk = Math.max(1, Math.min(8, f.minOk + Number(b.dataset.step)));
    else return;
    renderFilters();
    render();
  });
  for (const id of ["strict", "showAll", "noChains", "inView"]) {
    $(`#${id}`).addEventListener("change", (e) => {
      state.f[id] = e.target.checked;
      render();
      if (state.selected) renderDetail();
    });
  }
  const reset = () => {
    Object.assign(state.f, { q: "", type: "", mine: "", minGoogle: null, minOk: 1, strict: false, showAll: false, noChains: false, inView: false });
    for (const k of ["cuisines", "arrs", "prices", "tags"]) state.f[k].clear();
    $("#q").value = "";
    zone.shape = null;
    store.del("lacarte.zone");
    paintZone();
    renderFilters();
    render();
  };
  $("#resetFilters").addEventListener("click", reset);
  $("#sort").value = state.sort;
  $("#sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    store.set("lacarte.sort", state.sort);
    render();
  });

  const results = $("#results");
  results.addEventListener("click", (e) => {
    if (e.target.closest("[data-reset]")) return reset();
    const c = e.target.closest(".card");
    if (c) select(c.dataset.id);
  });
  results.addEventListener("keydown", (e) => {
    const c = e.target.closest(".card");
    if (c && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      select(c.dataset.id);
    }
  });
  results.addEventListener("mouseover", (e) => {
    const c = e.target.closest(".card");
    if (c) hoverPin(c.dataset.id, true);
  });
  results.addEventListener("mouseout", (e) => {
    const c = e.target.closest(".card");
    if (c && !c.contains(e.relatedTarget)) hoverPin(c.dataset.id, false);
  });

  $("#detail").addEventListener("click", async (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.hasAttribute("data-close")) return select(null);
    if (b.hasAttribute("data-login")) return openLogin();
    if (b.dataset.review) return openReview();
    if (b.dataset.mf) {
      state.menuFilter = b.dataset.mf;
      const top = $("#detail").scrollTop;
      renderDetail();
      $("#detail").scrollTop = top;
      return;
    }
    if (b.hasAttribute("data-locate")) {
      const r = state.byId.get(state.selected);
      setView("map");
      if (map && r) setTimeout(() => map.flyTo({ center: [r.lng, r.lat], zoom: Math.max(map.getZoom(), 16), duration: 700 }), 60);
      if (window.matchMedia("(max-width: 900px)").matches) select(null);
      return;
    }
    if (b.hasAttribute("data-share")) {
      try {
        await navigator.clipboard.writeText(location.href);
        toast("Lien copié");
      } catch {
        toast(location.href);
      }
    }
  });

  $("#userBtn").addEventListener("click", openLogin);
  $("#authorSeg").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    loginAuthor = b.dataset.author;
    $$("#authorSeg button").forEach((x) => x.classList.toggle("is-on", x === b));
    if (REMOTE) $("#codeInput").focus();
  });
  $("#loginForm").addEventListener("submit", submitLogin);
  $("#loginCancel").addEventListener("click", () => $("#loginDialog").close());

  $("#starsInput").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const n = Number(b.dataset.star);
    draft.stars = draft.stars === n ? 0 : n;
    renderDraft();
  });
  $("#statusInput").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    draft.status = draft.status === b.dataset.status ? null : b.dataset.status;
    renderDraft();
  });
  $("#reviewForm").addEventListener("submit", (e) => {
    e.preventDefault();
    saveReview(false);
  });
  $("#reviewCancel").addEventListener("click", () => $("#reviewDialog").close());
  $("#reviewDelete").addEventListener("click", () => saveReview(true));

  $("#rulesBtn").addEventListener("click", () => $("#rulesDialog").showModal());
  $("#rulesClose").addEventListener("click", () => $("#rulesDialog").close());
  for (const d of $$("dialog")) {
    d.addEventListener("click", (e) => {
      if (e.target === d) d.close();
    });
  }

  $("#mobileSwitch").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) setView(b.dataset.view);
  });
  window.addEventListener("hashchange", syncHash);
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || document.querySelector("dialog[open]")) return;
    if (zone.mode) setZoneMode(null);
    else if (state.selected) select(null);
  });
}

function setView(v) {
  state.view = v;
  document.body.dataset.view = v;
  $$("#mobileSwitch button").forEach((b) => b.classList.toggle("is-on", b.dataset.view === v));
  if (v === "map" && map) setTimeout(() => map.resize(), 30);
}

// ---------- boot ----------
async function boot() {
  document.body.dataset.view = "list";
  bind();
  renderUser();
  initMap();
  let data;
  try {
    const res = await fetch("data.json", { cache: "no-cache" });
    data = await res.json();
  } catch (e) {
    $("#results").innerHTML = `<li class="empty"><h3>Données indisponibles</h3><p>${esc(e.message)}</p></li>`;
    return;
  }
  state.rules = data.rules;
  state.generated = data.generated;
  state.all = data.restaurants.map((r) => {
    const dishes = (r.menu?.sections || []).flatMap((s) => (s.items || []).map((i) => i.name));
    r._search = norm([r.name, r.chain, r.address, r.arr.label, TYPE_LABEL[r.type], ...r.cuisine, ...r.tags, r.summary, ...dishes].join(" "));
    return r;
  });
  state.byId = new Map(state.all.map((r) => [r.id, r]));
  computeGoogleStats();
  renderRules();

  try {
    const rows = await api.list();
    for (const row of rows) setReview(row.restaurant_id, row.author, row);
  } catch (e) {
    toast(`Avis indisponibles : ${e.message}`);
  }
  if (!REMOTE) {
    const b = document.createElement("p");
    b.className = "banner";
    b.textContent = "Mode local : la base partagée n'est pas encore branchée, les avis restent sur cet appareil.";
    $(".results-bar").before(b);
  }

  restoreZone();
  paintZone(); // le style a pu se charger avant : on redessine la zone retrouvée
  renderFilters();
  render();
  if (zone.shape) {
    const b = new maplibregl.LngLatBounds();
    for (const p of zoneRing()) b.extend(p);
    map?.fitBounds(b, { padding: ZONE_PAD, maxZoom: 16, duration: 0 });
  } else fitAll();
  syncHash();
}

boot();
