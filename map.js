const MAP_PATHS = {
  pin: "./assets/ui/here.png",
  map: (ch) => `./assets/maps/ch${ch}.webp`,
  place: (placeId) => `./assets/place/${placeId}.webp`,
  selfie: (charId) => `./assets/selfies/${charId}_selfie.png`,
};

// Coordonnées (top, left, width, height en %) calées sur les 7 maps (9:16)
const CHAPTER_MAPS = {
  1: [
    { id: "toit", label: "Toit", top: 21, left: 36, width: 28, height: 14 },
    { id: "classroom", label: "Classe", top: 34, left: 56, width: 32, height: 15 },
    { id: "cdi", label: "CDI", top: 48, left: 26, width: 28, height: 14 },
    { id: "self", label: "Self", top: 53, left: 74, width: 26, height: 14 },
    { id: "cour", label: "Cour", top: 76, left: 74, width: 26, height: 14 },
    { id: "portail", label: "Portail", top: 82, left: 24, width: 24, height: 13 },
  ],
  2: [
    { id: "scene", label: "Scène", top: 31, left: 75, width: 26, height: 14 },
    { id: "stand_akane", label: "Stand Akane", top: 35, left: 32, width: 32, height: 16 },
    { id: "stand_rina", label: "Stand Rina", top: 48, left: 72, width: 30, height: 16 },
    { id: "stand_midori", label: "Stand Midori", top: 57, left: 28, width: 30, height: 16 },
    { id: "stand_haru", label: "Stand Haru", top: 68, left: 73, width: 28, height: 15 },
    { id: "stand_shiori", label: "Stand Shiori", top: 78, left: 27, width: 30, height: 16 },
    { id: "entree_fest", label: "Entrée", top: 90, left: 43, width: 26, height: 12 },
  ],
  3: [
    { id: "maison_hantee", label: "Manoir", top: 30, left: 26, width: 30, height: 16 },
    { id: "grande_roue", label: "Grande Roue", top: 26, left: 73, width: 30, height: 18 },
    { id: "carrousel", label: "Carrousel", top: 44, left: 50, width: 24, height: 13 },
    { id: "stands_snacks", label: "Snacks", top: 56, left: 22, width: 28, height: 18 },
    { id: "grand_huit", label: "Grand Huit", top: 56, left: 66, width: 34, height: 18 },
    { id: "entree_parc", label: "Entrée Parc", top: 78, left: 50, width: 32, height: 14 },
  ],
  4: [
    { id: "colline_observatoire", label: "Observatoire", top: 23, left: 68, width: 28, height: 15 },
    { id: "colline_belvedere", label: "Belvédère", top: 36, left: 32, width: 28, height: 14 },
    { id: "colline_banc_secret", label: "Banc Secret", top: 38, left: 82, width: 22, height: 12 },
    { id: "colline_temple_sanctuaire", label: "Sanctuaire", top: 52, left: 66, width: 28, height: 15 },
    { id: "colline_sentier_foret", label: "Pont Forêt", top: 63, left: 34, width: 24, height: 12 },
    { id: "colline_tunnel_arbres", label: "Cerisiers", top: 74, left: 54, width: 28, height: 13 },
    { id: "colline_entree", label: "Entrée Colline", top: 86, left: 38, width: 28, height: 13 },
  ],
  5: [
    { id: "lycee_cour_matin", label: "Lycée", top: 21, left: 66, width: 32, height: 16 },
    { id: "cafe_centre_ville", label: "Café", top: 41, left: 28, width: 30, height: 15 },
    { id: "lycee_salle_musique", label: "Musique", top: 44, left: 76, width: 28, height: 15 },
    { id: "parc_cerisiers_aprem", label: "Parc", top: 62, left: 42, width: 34, height: 17 },
    { id: "rue_crepuscule", label: "Rue", top: 91, left: 52, width: 30, height: 14 },
  ],
  6: [
    { id: "lycee_gymnase", label: "Gymnase", top: 12, left: 42, width: 28, height: 13 },
    { id: "lycee_toit_soir", label: "Toit", top: 27, left: 60, width: 32, height: 15 },
    { id: "lycee_bibliotheque", label: "Bibliothèque", top: 39, left: 26, width: 28, height: 14 },
    { id: "lycee_cafeteria", label: "Cafétéria", top: 43, left: 76, width: 28, height: 14 },
    { id: "lycee_salle_classe", label: "Bâtiment", top: 58, left: 48, width: 36, height: 16 },
    { id: "lycee_cour_matin", label: "Cour", top: 77, left: 58, width: 30, height: 15 },
  ],
  7: [
    { id: "parc_cerisiers_aprem", label: "Kiosque", top: 33, left: 22, width: 24, height: 13 },
    { id: "observatoire_coucher_soleil", label: "Observatoire", top: 24, left: 74, width: 28, height: 15 },
    { id: "rue_crepuscule", label: "Quartier", top: 53, left: 24, width: 26, height: 14 },
    { id: "arcade_lumieres_soir", label: "Arcade", top: 54, left: 76, width: 28, height: 15 },
    { id: "pont_riviere_nuit", label: "Pont", top: 65, left: 54, width: 26, height: 13 },
    { id: "lycee_cour_matin", label: "Lycée", top: 73, left: 22, width: 26, height: 14 },
    { id: "lycee_gymnase", label: "Gymnase", top: 75, left: 44, width: 22, height: 12 },
  ],
};

// État par défaut (à relier directement à ton state / pa.js / chapterData)
const gameState = {
  chapter: 2,
  currentPlace: "entree_fest",
  pa: 100,
  moveCost: 2,
  questPlace: "stand_akane",
  // Map lieu -> personnage à qui parler dans cette zone (null si personne)
  placeTalkers: {
    stand_akane: "akane",
    stand_rina: "rina",
    stand_midori: "midori",
    stand_haru: "haru",
    stand_shiori: "shiori",
  },
};

function renderMap() {
  const overlay = document.getElementById("map-overlay");
  if (!overlay) return;

  const zones = CHAPTER_MAPS[gameState.chapter] || [];
  const mapSrc = MAP_PATHS.map(gameState.chapter);

  overlay.innerHTML = `
    <div class="map-frame">
      <button type="button" class="map-close-btn" aria-label="Fermer la carte" onclick="closeMap()">✕</button>
      <img class="map-frame__img" src="${mapSrc}" alt="Carte chapitre ${gameState.chapter}">
      ${zones.map((zone) => renderZoneButton(zone)).join("")}
    </div>
  `;
}

function renderZoneButton(zone) {
  const isCurrent = zone.id === gameState.currentPlace;
  const isQuest = zone.id === gameState.questPlace;
  const talker = gameState.placeTalkers[zone.id] || null;
  const canAfford = gameState.pa >= gameState.moveCost;

  const stateClass = isCurrent
    ? "is-current"
    : !canAfford
    ? "is-locked"
    : "";

  const markerHtml = isCurrent
    ? `<span class="map-here-badge" title="Vous êtes ici"></span>`
    : `
      <span class="map-pin-wrap">
        <img class="map-pin-wrap__pin" src="${MAP_PATHS.pin}" alt="">
        ${
          talker
            ? `<img class="map-pin-wrap__selfie" src="${MAP_PATHS.selfie(talker)}" alt="${talker}">`
            : ""
        }
      </span>
    `;

  return `
    <button
      type="button"
      class="map-zone ${stateClass}"
      style="top:${zone.top}%; left:${zone.left}%; width:${zone.width}%; height:${zone.height}%;"
      ${isCurrent ? "disabled" : ""}
      onclick="selectMapZone('${zone.id}')"
    >
      ${isQuest && !isCurrent ? `<span class="map-zone__quest">!</span>` : ""}
      ${markerHtml}
      <span class="map-zone__label">${isCurrent ? "Ici" : zone.label}</span>
    </button>
  `;
}

function openMap() {
  renderMap();
  const overlay = document.getElementById("map-overlay");
  if (overlay) overlay.classList.add("is-open");
}

function closeMap() {
  const overlay = document.getElementById("map-overlay");
  if (overlay) overlay.classList.remove("is-open");
}

function selectMapZone(placeId) {
  if (placeId === gameState.currentPlace) return;
  if (gameState.pa < gameState.moveCost) {
    console.warn("Plus assez de PA pour se déplacer.");
    return;
  }

  gameState.pa -= gameState.moveCost;
  gameState.currentPlace = placeId;

  // Appel vers ton moteur de décor / dialogue existant
  if (typeof window.onPlaceSelected === "function") {
    window.onPlaceSelected(placeId, gameState.pa);
  } else {
    const bgEl = document.getElementById("scene-bg");
    if (bgEl) bgEl.src = MAP_PATHS.place(placeId);
  }

  closeMap();
}
