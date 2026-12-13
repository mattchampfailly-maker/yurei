if (location.search.includes("debug")) document.body.classList.add("debug");
document.documentElement.style.setProperty("--ratio", RATIO);

const SPRITE_GAP = 0;
const BASE = "place/", CLE = "yurei_save";
const CH = {};
const $ = s => document.querySelector(s);

const MUSIQUE = "audio/boby.m4a";
const CLE_PROG = "yurei_prog", CLE_GAL = "yurei_galerie", CLE_SON = "yurei_son", CLE_PSEUDO = "yurei_pseudo";

function lire(cle, def) { try { const v = JSON.parse(localStorage.getItem(cle)); return v === null || v === undefined ? def : v; } catch (e) { return def; } }
function ecrire(cle, v) { try { localStorage.setItem(cle, JSON.stringify(v)); } catch (e) {} }
const lireSave = () => lire(CLE, null);
const progression = () => { const p = lire(CLE_PROG, {}); p.max = p.max || 0; p.snaps = p.snaps || {}; return p; };
function maxChap() { const s = lireSave(); return Math.max(1, progression().max, s ? s.chap : 0); }
const urlIll = id => BASE + id.replace(/\.\w+$/, ".webp");

let PSEUDO = lire(CLE_PSEUDO, "Alex");
function getVoisin() {
  if (FLAGS.pl_R || FLAGS.f5_rina || FLAGS.f6_rina || FLAGS.f7_rina) return "Rina";
  if (FLAGS.pl_S || FLAGS.f5_shiori || FLAGS.f6_shiori || FLAGS.f7_shiori) return "Shiori";
  if (FLAGS.pl_Mi || FLAGS.f5_midori || FLAGS.f6_midori || FLAGS.f7_midori) return "Midori";
  if (FLAGS.pl_A || FLAGS.f5_akane || FLAGS.f6_akane || FLAGS.f7_akane) return "Akane";
  if (FLAGS.pl_H || FLAGS.f5_haru || FLAGS.f6_haru || FLAGS.f7_haru) return "Haru";
  return "ton voisin";
}
function formaterTexte(str) {
  if (!str) return "";
  return String(str).replace(/\{pseudo\}/g, PSEUDO).replace(/\{voisin\}/g, getVoisin());
}

function gagner(id) {
  const g = lire(CLE_GAL, []);
  if (g.includes(id)) return false;
  g.push(id); ecrire(CLE_GAL, g);
  msg("Illustration gagnée : Plus > Gallery");
  return true;
}

const ILL_SEUIL = 60;
const ILL_AMITIE = "Haru";
function illustrationChap(n) {
  const top = topLove(), nom = top && LOVE[top] >= ILL_SEUIL ? top : ILL_AMITIE;
  return nom ? "illustrations/ch" + n + "_" + nom.toLowerCase() + ".webp" : null;
}
let apresVue = null;
function finChapitre(cb) {
  const id = lignes === CH[chap] ? illustrationChap(chap) : null;
  if (!id) return cb();
  occupe = true;
  img(urlIll(id)).then(im => {
    if (!im.naturalWidth) { console.warn("Illustration introuvable : " + urlIll(id)); return cb(); }
    if (!gagner(id)) return cb();
    apresVue = cb;
    $("#vue img").src = srcImg(urlIll(id));
    $("#vue").classList.add("on");
  });
}

// ---------- Musique ----------
const audio = new Audio(MUSIQUE);
audio.loop = true; audio.volume = 0.5; audio.preload = "metadata";
let sonOn = lire(CLE_SON, true);
function lancerMusique() { if (sonOn) audio.play().catch(() => {}); }
function majSon() {
  const s = SON[sonOn ? "on" : "off"], [bx, by, bw, bh] = s.corps, g = G.son, im = $("#son-img");
  im.src = srcImg(urlOv(s.f));
  im.style.width = (s.w / bw * g.w) + "cqw"; im.style.height = (s.h / bh * g.h) + "cqw";
  im.style.left = (g.x - bx / bw * g.w) + "cqw"; im.style.top = (g.y - by / bh * g.h) + "cqw";
}

let chap = 1, i = 0, lignes = [], choix = null, selSet = null, timerMsg, token = 0, occupe = false, snap = null;
let LOVE = {}, FLAGS = {}, ETAT = {}, FOCUS = null;
const bag = {}, dernier = {};

function reset() {
  LOVE = { "Rina": 30, "Shiori": 30, "Midori": 30, "Akane": 30, "Haru": 30 };
  FLAGS = {}; FOCUS = null;
  ETAT = { lieu: "classroom", h: "08:00" };
}
reset();

function msg(t) {
  $("#message").textContent = t;
  $("#message").classList.add("visible");
  clearTimeout(timerMsg);
  timerMsg = setTimeout(() => $("#message").classList.remove("visible"), 2000);
}

// ---------- Images : fallback webp -> png -> jpg (minuscule & majuscule) ----------
const EXTS = ["webp", "WEBP", "png", "PNG", "jpg", "JPG", "jpeg", "JPEG"];
const cache = {};
const resolvedUrl = {};
const sansExt = u => u.replace(/\.(webp|png|jpe?g)$/i, "");
const srcImg = u => resolvedUrl[sansExt(u)] || u;

function testerImg(u) {
  return new Promise(res => {
    const im = new Image();
    im.onload = () => im.decode().catch(() => {}).then(() => res(im.naturalWidth > 0 ? im : null));
    im.onerror = () => res(null);
    im.src = u;
  });
}

function img(url) {
  const base = sansExt(url);
  if (!cache[base]) {
    cache[base] = (async () => {
      const m = /\.(webp|png|jpe?g)$/i.exec(url);
      const ordre = m ? [m[1], ...EXTS.filter(e => e !== m[1])] : EXTS;
      for (const ext of ordre) {
        const candidat = base + "." + ext;
        const im = await testerImg(candidat);
        if (im) {
          resolvedUrl[base] = candidat;
          return im;
        }
      }
      return new Image();
    })();
  }
  return cache[base];
}

const urlLieu = l => BASE + l + ".webp";
const urlBarre = n => BASE + "overlay/bar-pa" + n + ".webp";
const urlOv = f => BASE + "overlay/" + f.replace(/\.\w+$/, "") + ".webp";
const urlMap = u => u.startsWith(BASE) ? u : BASE + u;
const urlSelfie = n => urlOv(n.toLowerCase() + "_selfie");

function sprite(nom, emo) {
  const p = PERSOS[nom];
  if (!p || !p.e[emo]) return null;
  const k = nom + emo;
  if (!bag[k] || !bag[k].length) {
    bag[k] = [...p.e[emo]].sort(() => Math.random() - 0.5);
    if (bag[k].length > 1 && bag[k][bag[k].length - 1] === dernier[k]) bag[k].reverse();
  }
  const n = bag[k].pop();
  dernier[k] = n;
  return BASE + "characters/" + p.dossier + "/" + p.pre + (p.pad ? String(n).padStart(2, "0") : n) + ".webp";
}

function avant() {
  let lCourant = ETAT.lieu, spritesPrecharges = 0;
  for (let k = i + 1; k < Math.min(lignes.length, i + 8); k++) {
    const l = lignes[k];
    if (l.lieu) lCourant = l.lieu;
    const uLieu = urlLieu(lCourant);
    if (!cache[sansExt(uLieu)]) img(uLieu);
    if (l._src && !cache[sansExt(l._src)] && spritesPrecharges < 2) {
      img(l._src);
      spritesPrecharges++;
    }
  }
}

// ---------- Affichage ----------
function cropBg(el, n) {
  const [bx, by, bw, bh] = BAR_BBOX[n - 1];
  el.style.backgroundImage = 'url("' + srcImg(urlBarre(n)) + '")';
  el.style.backgroundSize = (100 / bw) + "% " + (100 / bh) + "%";
  el.style.backgroundPosition = (bx / (1 - bw) * 100) + "% " + (by / (1 - bh) * 100) + "%";
}

function majLove() {
  $("#love").style.display = FOCUS ? "block" : "none";
  if (!FOCUS) return;
  $("#lfill").style.width = (LOVE[FOCUS] * 0.9) + "%";
  $("#lname").textContent = FOCUS + " " + LOVE[FOCUS] + "%";
}
function delta(nom, v) {
  const d = $("#delta");
  d.textContent = nom + " " + (v > 0 ? "+" : "") + v;
  d.style.color = v > 0 ? "#8dffb0" : "#ff8d8d";
  d.classList.remove("go"); void d.offsetWidth; d.classList.add("go");
}

function appliquerEffetsLigne(l) {
  if (l._fait === i) return;
  l._fait = i;
  if (l.clear) [].concat(l.clear).forEach(f => { delete FLAGS[f]; });
  if (l.set) [].concat(l.set).forEach(f => { FLAGS[f] = true; });
  if (l.lieu === "stand_haru" || l.lieu === "stand_boisson") FLAGS.boisson_haru = true;
  if (l.love) {
    const top = topLove();
    for (const cle in l.love) {
      const nom = cle === "@top" ? top : cle;
      let gain = l.love[cle];
      if (FLAGS.boisson_haru && gain > 0 && nom !== "Haru") {
        gain += 3;
        delete FLAGS.boisson_haru;
        msg("Boisson fraîche d'Haru offerte : +3 Love Points !");
      }
      LOVE[nom] = Math.max(0, Math.min(100, (LOVE[nom] || 0) + gain));
      FOCUS = nom; delta(nom, gain);
    }
  }
}

async function afficher() {
  const tk = ++token, l = lignes[i];
  occupe = true;
  if (l.va) {
    const cible = lignes.findIndex(x => x.id === l.va);
    if (cible !== -1) { i = cible; return afficher(); }
  }
  appliquerEffetsLigne(l);
  if (l.lieu) ETAT.lieu = l.lieu;
  if (l.h) ETAT.h = l.h;
  const ub = urlLieu(ETAT.lieu);

  const aCharger = [];
  if (!cache[sansExt(ub)]) aCharger.push(img(ub));
  if (l._src && !cache[sansExt(l._src)]) aCharger.push(img(l._src));

  if (aCharger.length) {
    const lent = setTimeout(() => msg("Chargement..."), 500);
    await Promise.all(aCharger);
    clearTimeout(lent);
  }
  if (tk !== token) return;
  if (l.ill) gagner(l.ill);

    const bgEl = $("#bg");
  bgEl.onerror = () => { console.warn("Lieu introuvable :", ub); };
  bgEl.src = srcImg(ub);
  $("#nom").textContent = formaterTexte(l.n || "");
  $("#texte").textContent = formaterTexte(texteLigne(l));
  $("#heure").textContent = ETAT.h;

  const sb = $("#spritebox");
  if (l._src) { $("#sprite").src = srcImg(l._src); sb.style.display = "flex"; sb.style.bottom = (100 - G.panneauHaut + SPRITE_GAP) + "%"; }
  else sb.style.display = "none";

  const ch = $("#choix");
  ch.innerHTML = "";
  if (l.choix) {
    l.choix.forEach(o => {
      const ouvert = condOk(o.si);
      if (!ouvert && o.secret) return;
      const bt = document.createElement("button");
      bt.textContent = formaterTexte(o.t);
      if (!ouvert) {
        bt.classList.add("locked"); bt.disabled = true;
        if (o.lock) { const s = document.createElement("small"); s.textContent = formaterTexte(o.lock); bt.appendChild(s); }
      }
      bt.addEventListener("click", e => { e.stopPropagation(); choisir(o); });
      ch.appendChild(bt);
    });
    ch.style.display = "flex";
  } else ch.style.display = "none";
  majLove();
  occupe = false;
  avant();
}

// ---------- Déroulement ----------
function topLove() {
  let best = null;
  for (const nom in LOVE) if (best === null || LOVE[nom] > LOVE[best]) best = nom;
  return best;
}
function condUnit(c) {
  let m = /^top:(\S+)$/.exec(c);
  if (m) return topLove() === m[1];
  m = /^(\S+?)(>=|<)(\d+)$/.exec(c);
  if (m) { const v = LOVE[m[1]] || 0; return m[2] === ">=" ? v >= +m[3] : v < +m[3]; }
  return c[0] === "!" ? !FLAGS[c.slice(1)] : !!FLAGS[c];
}
function condOk(c) {
  if (!c) return true;
  return c.split("|").some(g => g.split("&").every(condUnit));
}

const SEUILS = { froid: 25, neutre: 40, ami: 60 };
const NIV = ["froid", "neutre", "ami", "proche"];
function niveau(nom) {
  const v = LOVE[nom];
  if (v === undefined) return "neutre";
  if (v < SEUILS.froid) return "froid";
  if (v < SEUILS.neutre) return "neutre";
  if (v < SEUILS.ami) return "ami";
  return "proche";
}
function texteLigne(l) {
  if (typeof l.t !== "object") return l.t || "";
  for (let j = NIV.indexOf(niveau(l.n)); j >= 0; j--) if (l.t[NIV[j]]) return l.t[NIV[j]];
  return Object.values(l.t)[0];
}
function suivant() {
  let k = i + 1;
  while (k < lignes.length && !condOk(lignes[k].si)) k++;
  if (k >= lignes.length) finChapitre(() => demarrerChap(chap + 1));
  else { i = k; afficher(); sauver(); }
}

function charger(n, cb) {
  if (CH[n]) return cb(true);
  fetch("chapters/ch" + n + ".json")
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(d => { d.lignes.forEach(l => { if (l.e) l._src = sprite(l.n, l.e); }); CH[n] = d.lignes; cb(true); })
    .catch(() => cb(false));
}

async function prechargerChapitre(listeLignes) {
  const urls = new Set([urlLieu(ETAT.lieu), ...FICHIERS_OV.map(urlOv)]);
  listeLignes.forEach(l => { if (l.lieu) urls.add(urlLieu(l.lieu)); });
  await Promise.all([...urls].map(img));
}

function demarrerChap(n, ligne = 0, tp = false) {
  $("#loader").classList.add("on");
  charger(n, async ok => {
    if (!ok) {
      $("#loader").classList.remove("on");
      lignes = [{ t: "Suite à venir." }]; i = 0; afficher(); return;
    }
    chap = n; lignes = CH[n]; i = ligne;
    lignes.forEach(l => { delete l._fait; });
    const pr = progression();
    if (ligne === 0) snap = { love: { ...LOVE }, flags: { ...FLAGS }, etat: { ...ETAT }, focus: FOCUS };
    else if (pr.snaps[n]) snap = pr.snaps[n];
    if (!tp) { pr.max = Math.max(pr.max, n); if (ligne === 0) pr.snaps[n] = snap; ecrire(CLE_PROG, pr); }

    await prechargerChapitre(lignes);
    $("#loader").classList.remove("on");
    $("#menu").style.display = "none";
    $("#jeu").classList.add("on");
    afficher(); sauver();
  });
}

function avancer() {
  lancerMusique();
  if (occupe || lignes[i].choix) return;
  if (!PA.depenser()) { msg("Plus de PA, attends un peu"); return; }
  suivant();
}
function appliquer(o) {
  const e = o.alt ? (o.alt.find(a => condOk(a.si)) || {}) : o;
  if (e.love) {
    const top = topLove();
    for (const cle in e.love) {
      const nom = cle === "@top" ? top : cle;
      let gain = e.love[cle];
      if (FLAGS.boisson_haru && gain > 0 && nom !== "Haru") {
        gain += 3;
        delete FLAGS.boisson_haru;
        msg("Boisson fraîche d'Haru offerte : +3 Love Points !");
      }
      LOVE[nom] = Math.max(0, Math.min(100, (LOVE[nom] || 0) + gain));
      FOCUS = nom; delta(nom, gain);
    }
  }
  [].concat(e.flag || []).forEach(f => { FLAGS[f] = true; });
}
function choisir(o) {
  if (occupe || !condOk(o.si)) return;
  if (!PA.depenser()) { msg("Plus de PA, attends un peu"); return; }
  appliquer(o);
  suivant();
}

function sauver() {
  try { localStorage.setItem(CLE, JSON.stringify({ chap, i, pa: PA.exporter(), love: LOVE, flags: FLAGS, etat: ETAT, focus: FOCUS })); } catch (e) {}
}
function nouvellePartie() {
  reset();
  PA.importer({ pa: PA_MAX, dernierTick: Date.now() });
  demarrerChap(1, 0);
}
function chargerSave() {
  const s = lireSave();
  if (!s) { msg("Aucune sauvegarde"); return; }
  LOVE = s.love || LOVE; FLAGS = s.flags || {}; ETAT = s.etat || ETAT; FOCUS = s.focus || null;
  PA.importer(s.pa);
  demarrerChap(s.chap, s.i);
}
function recommencerChap() {
  if (snap) { LOVE = { ...snap.love }; FLAGS = { ...snap.flags }; ETAT = { ...snap.etat }; FOCUS = snap.focus; }
  demarrerChap(chap, 0, true);
}

// ---------- Modale Pseudo ----------
function ouvrirPseudo() {
  $("#pseudo-input").value = PSEUDO;
  $("#pseudo-modal").classList.add("ouvert");
  majFlou();
  requestAnimationFrame(() => { $("#pseudo-input").focus(); $("#pseudo-input").select(); });
}
function fermerPseudo() {
  $("#pseudo-input").blur();
  $("#pseudo-modal").classList.remove("ouvert");
  majFlou();
}
$("#pseudobox").addEventListener("submit", e => {
  e.preventDefault();
  const val = $("#pseudo-input").value.trim();
  if (val) {
    PSEUDO = val;
    ecrire(CLE_PSEUDO, PSEUDO);
    msg("Pseudo enregistré : " + PSEUDO);
    if ($("#sub").classList.contains("on") && $("#subtitre").textContent === "PLUS") ouvrirSub("plus");
    if ($("#jeu").classList.contains("on") && lignes[i]) afficher();
  }
  fermerPseudo();
});
$("#pseudo-cancel").addEventListener("click", fermerPseudo);

// ---------- Menu et Settings ----------
function majFlou() {
  const p = $("#params").classList.contains("ouvert") || $("#pseudo-modal").classList.contains("ouvert");
  const sous = $("#sub").classList.contains("on") || $("#gal").classList.contains("on");
  $("#menu").classList.toggle("flou2", p || sous);
  $("#menu").classList.toggle("sous", sous);
  $("#jeu").classList.toggle("flou2", p);
}
const zones = document.querySelectorAll(".zone");
function selectionner(a) {
  choix = a;
  zones.forEach(z => z.classList.toggle("choisi", z.dataset.action === a));
  majFlou();
}
function ouvrirParams() { selSet = null; document.querySelectorAll(".sz").forEach(z => z.classList.remove("choisi")); $("#params").classList.add("ouvert"); majFlou(); }
function fermerParams() { $("#params").classList.remove("ouvert"); majFlou(); }

zones.forEach(z => z.addEventListener("click", () => {
  const a = z.dataset.action;
  if (a === "nouvelle") selectionner(a);
  else if (a === "plus") { selectionner(null); ouvrirSub("plus"); }
  else if (a === "params") { selectionner(null); ouvrirParams(); }
  else if (a === "ok") {
    const c = choix;
    selectionner(null);
    if (c === "nouvelle") { lancerMusique(); nouvellePartie(); }
    else msg("Choisis d'abord une option");
  }
}));
document.querySelectorAll(".sz").forEach(z => z.addEventListener("click", () => {
  const a = z.dataset.act;
  if (a === "ok") {
    const s = selSet;
    fermerParams();
    if (s === "menu") location.reload();
    else if (s === "recommencer") { if ($("#jeu").classList.contains("on")) recommencerChap(); else msg("Pas de partie en cours"); }
  } else {
    selSet = a;
    document.querySelectorAll(".sz").forEach(b => b.classList.toggle("choisi", b === z));
  }
}));

// ---------- Plus, Chapitres, Gallery ----------
function montrer(id) {
  $("#sub").classList.toggle("on", id === "#sub");
  $("#gal").classList.toggle("on", id === "#gal");
  majFlou();
}
const fermerSub = () => montrer(null);
let subBack = fermerSub;

function ouvrirSub(mode) {
  let titre, items;
  if (mode === "plus") {
    titre = "PLUS"; subBack = fermerSub;
    items = [
      ["Pseudo : " + PSEUDO, true, () => ouvrirPseudo()],
      ["Last save", true, () => { if (!lireSave()) { msg("Aucune sauvegarde"); return; } lancerMusique(); fermerSub(); chargerSave(); }],
      ["Chapters", true, () => ouvrirSub("chaps")],
      ["Gallery", true, () => ouvrirGal()]
    ];
  } else {
    titre = "CHAPITRES"; subBack = () => ouvrirSub("plus");
    const m = maxChap();
    items = CH_TITRES.slice(0, 7).map((t, k) => [k < m ? (k + 1) + ". " + t : "???", k < m, () => allerChap(k + 1)]);
  }
  $("#subtitre").textContent = titre;
  document.querySelectorAll("#sub .sl").forEach((b, k) => {
    const it = items[k];
    b.style.display = it ? "" : "none";
    if (!it) return;
    b.textContent = it[0]; b.disabled = !it[1]; b.onclick = it[2];
  });
  montrer("#sub");
}
$("#sub-back").addEventListener("click", () => subBack());

function allerChap(n) {
  const sv = progression().snaps[n];
  let st = sv;
  if (!st && n === 1) { reset(); st = { love: LOVE, flags: FLAGS, etat: ETAT, focus: FOCUS }; }
  if (!st) { msg("Point d'arrivée inconnu, rejoue ce chapitre une fois"); return; }
  LOVE = { ...st.love }; FLAGS = { ...st.flags }; ETAT = { ...st.etat }; FOCUS = st.focus;
  const s = lireSave();
  PA.importer(s ? s.pa : { pa: PA_MAX, dernierTick: Date.now() });
  lancerMusique();
  fermerSub();
  demarrerChap(n, 0, true);
}

// Galerie
const GC = [13.05, 32.05, 50.9, 69.8], GR = [24.8, 41.7, 58.8];
let gPage = 0;
for (let k = 0; k < 12; k++) {
  const b = document.createElement("button");
  b.className = "sg"; b.style.left = GC[k % 4] + "%"; b.style.top = GR[(k / 4) | 0] + "%";
  $("#galbox").appendChild(b);
}
function rendreGal() {
  const g = lire(CLE_GAL, []);
  document.querySelectorAll("#gal .sg").forEach((b, k) => {
    const id = g[gPage * 12 + k];
    b.innerHTML = ""; b.disabled = !id; b.onclick = null;
    if (id) {
      const im = document.createElement("img");
      im.alt = "";
      img(urlIll(id)).then(() => { im.src = srcImg(urlIll(id)); });
      b.appendChild(im);
      b.onclick = () => {
        img(urlIll(id)).then(() => {
          $("#vue img").src = srcImg(urlIll(id));
          $("#vue").classList.add("on");
        });
      };
    }
  });
  document.querySelectorAll("#gal .pt").forEach((d, k) => d.classList.toggle("on", k === gPage));
}
function ouvrirGal() { gPage = 0; rendreGal(); montrer("#gal"); }
$("#gprev").addEventListener("click", () => { gPage = Math.max(0, gPage - 1); rendreGal(); });
$("#gnext").addEventListener("click", () => { gPage = Math.min(3, gPage + 1); rendreGal(); });
$("#gal-back").addEventListener("click", () => ouvrirSub("plus"));
$("#vue").addEventListener("click", () => {
  $("#vue").classList.remove("on");
  const f = apresVue; apresVue = null;
  if (f) f();
});

// ---------- Overlays communs & Panneau Love Points ----------
const PAD = [1.6, 3.2];
const POS = { panneauBas: null, pilule: null };
const G = {};
const cq = v => v + "cqw";
const LP_LIGNES = [];

const mediane = a => { a = a.filter(isFinite).sort((x, y) => x - y); const m = a.length >> 1; return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2; };
function monter() {
  const ls = Object.values(LIEUX).filter(L => L && L.panel && L.pill);
  const bas = POS.panneauBas ?? (ls.length ? mediane(ls.map(L => L.panel[1] + L.panel[3])) : 96);
  const pcy = POS.pilule ?? (ls.length ? mediane(ls.map(L => L.pill[1] + L.pill[3] / 2)) : 7);
  const poser = (el, x, y, w, h) => { el.style.left = cq(x); el.style.top = cq(y); el.style.width = cq(w); el.style.height = cq(h); };
  const noeud = (el, o, k, y0) => {
    const t = NOEUD.w * o.s * k;
    el.src = srcImg(urlOv(NOEUD.f));
    el.style.width = el.style.height = cq(t);
    el.style.left = cq(o.cx * k - NOEUD.ox * o.s * k); el.style.top = cq(y0 + o.cy * k - NOEUD.oy * o.s * k);
    el.style.transformOrigin = cq(NOEUD.ox * o.s * k) + " " + cq(NOEUD.oy * o.s * k);
    el.style.transform = "rotate(" + o.rot + "deg)";
  };

  const b = OV.bulle, k = 100 / b.w, hb = bas / RATIO - (b.panneau[1] + b.panneau[3]) * k;
  $("#bulle").src = srcImg(urlOv(b.f));
  poser($("#bulle"), 0, hb, 100, b.h * k);
  poser($("#nom"), b.nom[0] * k, hb + b.nom[1] * k, b.nom[2] * k, b.nom[3] * k);
  const t = $("#texte");
  poser(t, b.texte[0] * k, hb + b.texte[1] * k, b.texte[2] * k, b.texte[3] * k);
  t.style.padding = cq(PAD[0]) + " " + cq(PAD[1]);

  const Lb = LOVEBTN, kw = Lb.larg / Lb.corps[2], bw = Lb.larg, bh = Lb.corps[3] * kw;
  const bx = b.noeud.cx * k - bw / 2, by = b.noeud.bas * k + Lb.ecart;
  $("#love-img").src = srcImg(urlOv(Lb.f));
  poser($("#love-img"), bx - Lb.corps[0] * kw, hb + by - Lb.corps[1] * kw, Lb.w * kw, Lb.h * kw);
  poser($("#btn-love"), bx - 0.8, hb + by - 0.8, bw + 1.6, bh + 1.6);
  const fdroite = Math.max(b.noeud.droite * k + 1, bx + bw + Lb.gap), fbas = (b.texte[1] + b.texte[3]) * k;
  t.style.setProperty("--fw", cq(Math.max(0, fdroite - b.texte[0] * k - PAD[1])));
  t.style.setProperty("--fh", cq(Math.max(0, fbas - b.texte[1] * k - PAD[0])));
  noeud($("#noeud1"), b.noeud, k, hb);
  G.panneauHaut = (hb + b.panneau[1] * k) * RATIO;
  const mapBtn = $("#btn-map");
  if (mapBtn) {
    const bulleTopCqw = hb + b.nom[1] * k;
    mapBtn.style.top = cq(Math.max(12, bulleTopCqw - 15.5));
  }
  const p = OV.pa, kp = 100 / p.w, hp = pcy / RATIO - (p.pilule[1] + p.pilule[3] / 2) * kp;
  $("#pabar").src = srcImg(urlOv(p.f));
  poser($("#pabar"), 0, hp, 100, p.h * kp);
  poser($("#heure"), p.heure[0] * kp, hp + p.inter[1] * kp, p.heure[1] * kp, p.inter[3] * kp);
  poser($("#pa-txt"), p.pa[0] * kp, hp + p.inter[1] * kp, p.pa[1] * kp, p.inter[3] * kp);
  noeud($("#noeud2"), p.noeud, kp, hp);

  const [gx, gy, gw, gh] = p.gear, hit = Math.max(gw, gh) * 1.15 * kp;
  poser($("#btn-set"), gx * kp - hit / 2, hp + gy * kp - hit / 2, hit, hit);

  const sx = 2 * (p.pilule[0] + p.pilule[2] / 2) - gx;
  const K = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--son")) || 1;
  const h = gh * kp * K, w = h * SON.off.corps[2] / SON.off.corps[3], m = 1.2;
  G.son = { x: sx * kp - w / 2, y: hp + gy * kp - h / 2, w, h };
  poser($("#btn-son"), G.son.x - m, G.son.y - m, w + 2 * m, h + 2 * m);
}

function construireLP() {
  const P = PANNEAU, k = P.larg / P.boite[2], lp = $("#lp");
  const ox = 50 - (P.boite[0] + P.boite[2] / 2) * k, oy = 50 / RATIO - (P.boite[1] + P.boite[3] / 2) * k;
  const poser = (el, x, y, w, h) => {
    el.style.left = cq(ox + x * k); el.style.top = cq(oy + y * k); el.style.width = cq(w * k); el.style.height = cq(h * k);
    lp.appendChild(el); return el;
  };
  const el = (tag, cls) => { const e = document.createElement(tag); e.className = cls; return e; };
  poser($("#lp-img"), 0, 0, P.w, P.h);
  const T = P.cercle.d / SELFIE.d;
  LP_PERSOS.forEach((nom, r) => {
    const dy = r * P.pas;
    const im = el("img", "lp-selfie"); im.alt = ""; im.draggable = false;
    im.onerror = () => { im.style.visibility = "hidden"; };
    poser(im, P.cercle.cx - SELFIE.cx * T, P.cercle.cy + dy - SELFIE.cy * T, T, T);
    const n = poser(el("div", "lp-nom"), P.nom[0], P.nom[1] + dy, P.nom[2], P.nom[3]);
    n.style.fontSize = cq(P.nom[3] * 0.78 * k); n.textContent = nom;
    const f = poser(el("div", "lp-fill"), P.jauge[0], P.jauge[1] + dy + 1, P.jauge[2] - 1, P.jauge[3] - 2);
    const hc = el("img", "lp-heart"); hc.alt = ""; hc.draggable = false;
    hc.src = srcImg(urlOv("heart"));
    poser(hc, P.coeur[0], P.coeur[1] + dy, P.coeur[2], P.coeur[3]);
    const sc = poser(el("div", "lp-score"), P.score[0], P.score[1] + dy, P.score[2], P.score[3]);
    LP_LIGNES.push({ nom, im, f, hc, sc, max: (P.jauge[2] - 1) * k, fs: P.score[3] * 0.55 * k });
  });
}
function majLP() {
  LP_LIGNES.forEach(R => {
    const v = LOVE[R.nom];
    R.f.style.width = cq(v === undefined ? 0 : R.max * v / 100);
    R.hc.style.opacity = v > 0 ? 1 : 0;
    R.sc.textContent = v === undefined ? "Ami" : v + "/100";
    R.sc.style.fontSize = cq(v >= 100 ? R.fs * 0.85 : R.fs);
  });
}
async function ouvrirLove() {
  const urls = [urlOv(PANNEAU.f), urlOv("heart"), ...LP_PERSOS.map(urlSelfie)];
  const lent = setTimeout(() => msg("Chargement..."), 400);
  await Promise.all(urls.map(img));
  clearTimeout(lent);
  $("#lp-img").src = srcImg(urls[0]);
  LP_LIGNES.forEach(R => {
    R.im.src = srcImg(urlSelfie(R.nom));
    R.hc.src = srcImg(urlOv("heart"));
  });
  $("#lp").classList.add("on");
  requestAnimationFrame(() => requestAnimationFrame(majLP));
}
function fermerLove() {
  $("#lp").classList.remove("on");
  LP_LIGNES.forEach(R => { R.f.style.width = "0"; R.hc.style.opacity = 0; });
}
$("#btn-love").addEventListener("click", e => { e.stopPropagation(); ouvrirLove(); });
$("#lp").addEventListener("click", e => { e.stopPropagation(); fermerLove(); });

$("#btn-son").addEventListener("click", e => {
  e.stopPropagation();
  sonOn = !sonOn; ecrire(CLE_SON, sonOn);
  if (sonOn) lancerMusique(); else audio.pause();
  majSon();
});

// Résolution des images statiques & démarrage
document.querySelectorAll("img[src]").forEach(el => {
  const raw = el.getAttribute("src");
  if (raw) img(raw).then(() => { el.src = srcImg(raw); });
});
Promise.all([...FICHIERS_OV, SON.on.f, SON.off.f].map(f => img(urlOv(f)))).then(() => {
  const mImg = $("#map-btn-img");
  if (mImg) mImg.src = srcImg(urlOv("map"));
  monter();
  construireLP();
  majSon();
});
img(urlBarre(1)).then(() => cropBg($("#lrot"), 1));

$("#scene").addEventListener("click", avancer);
$("#btn-set").addEventListener("click", e => { e.stopPropagation(); ouvrirParams(); });

PA.onChange = v => { $("#pa-txt").textContent = v; };
PA.demarrer();

const chapTest = new URLSearchParams(location.search).get("chap");
if (chapTest) { reset(); PA.importer({ pa: PA_MAX, dernierTick: Date.now() }); demarrerChap(+chapTest, 0, true); }