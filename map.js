function parlerSurZone(zoneId, pin) {
  if (pin && pin.perso) return pin.perso;
  const idx = lignes.findIndex((l, k) => k >= i && l.lieu === zoneId && l.n && l.n !== "{pseudo}");
  if (idx !== -1) return lignes[idx].n;
  const idxAny = lignes.findIndex(l => l.lieu === zoneId && l.n && l.n !== "{pseudo}");
  return idxAny !== -1 ? lignes[idxAny].n : null;
}

function cibleLignePourLieu(zoneId) {
  const after = lignes.findIndex((l, k) => k > i && l.lieu === zoneId);
  if (after !== -1) return after;
  return lignes.findIndex(l => l.lieu === zoneId);
}

function fermerMap() {
  $("#map").classList.remove("on");
  $("#scene").classList.remove("map-open");
}


async function allerLieu(zoneId, pin) {
  if (occupe) return;
  if (zoneId === ETAT.lieu) {
    msg("Tu es déjà ici");
    return;
  }
  if (!PA.depenser()) {
    msg("Plus de PA, attends un peu");
    return;
  }
  fermerMap();
  if (pin && pin.boisson) {
    FLAGS.boisson_haru = true;
    msg("Haru te file une boisson fraîche !");
  }
  ETAT.lieu = zoneId;
  const idx = cibleLignePourLieu(zoneId);
  if (idx !== -1) {
    i = idx;
    await afficher();
  } else {
    const ub = urlLieu(zoneId);
    await img(ub);
    $("#bg").src = srcImg(ub);
  }
  sauver();
}

async function ouvrirMap() {
  if (occupe || lignes[i]?.choix) return;
  const carte = CARTES[chap] || CARTES[1];
  const mapUrl = urlMap(carte.image);
  const hereUrl = urlOv("here");
  const pinsEntries = Object.entries(carte.pins || {});
  const talkers = pinsEntries.map(([zid, p]) => parlerSurZone(zid, p)).filter(Boolean);
  const urls = [mapUrl, hereUrl, ...talkers.map(urlSelfie)];

  const lent = setTimeout(() => msg("Chargement carte..."), 400);
  await Promise.all(urls.map(img));
  clearTimeout(lent);

  $("#map-titre").textContent = carte.titre || ("Chapitre " + chap);
  $("#map-img").src = srcImg(mapUrl);
  $("#map-hint").textContent = FLAGS.boisson_haru
    ? "Tu as une boisson fraîche d'Haru : offre-la à une fille !"
    : "Sélectionne un lieu pour te déplacer";

  const cadre = $("#map-cadre");
  cadre.querySelectorAll(".map-pin").forEach(el => el.remove());

  pinsEntries.forEach(([zid, pin]) => {
    const estIci = zid === ETAT.lieu;
    const talker = estIci ? null : parlerSurZone(zid, pin);

    const bt = document.createElement("button");
    bt.type = "button";
    bt.className = "map-pin" + (estIci ? " ici" : "");
    bt.style.setProperty("--px", pin.x + "%");
    bt.style.setProperty("--py", pin.y + "%");

    const vis = document.createElement("span");
    vis.className = "map-pin-visual";

    const hereIm = document.createElement("img");
    hereIm.className = "map-pin-here";
    hereIm.src = srcImg(hereUrl);
    hereIm.alt = "";
    hereIm.draggable = false;
    vis.appendChild(hereIm);

    if (talker && PERSOS[talker]) {
      const sIm = document.createElement("img");
      sIm.className = "map-pin-selfie";
      sIm.src = srcImg(urlSelfie(talker));
      sIm.alt = talker;
      sIm.draggable = false;
      sIm.onerror = () => { sIm.style.display = "none"; };
      vis.appendChild(sIm);
    }

    const badge = document.createElement("span");
    badge.className = "map-pin-badge";
    badge.textContent = estIci ? (pin.label + " (Ici)") : (talker ? pin.label + " · " + talker : pin.label);

    bt.appendChild(vis);
    bt.appendChild(badge);
    bt.addEventListener("click", e => {
      e.stopPropagation();
      allerLieu(zid, pin);
    });
    cadre.appendChild(bt);
  });
  $("#scene").classList.add("map-open");
  $("#map").classList.add("on");
}

$("#btn-map").addEventListener("click", e => { e.stopPropagation(); ouvrirMap(); });
$("#map-close").addEventListener("click", e => { e.stopPropagation(); fermerMap(); });
$("#map").addEventListener("click", e => { e.stopPropagation(); });