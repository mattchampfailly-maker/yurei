const RATIO = 852 / 1846;

const BAR_BBOX = [
  [0.0326, 0.2380, 0.9349, 0.5239],
  [0.0624, 0.1883, 0.8751, 0.4038],
  [0.0571, 0.2215, 0.8858, 0.4620]
];

const LIEUX = {
  toit:      { pill: [25.59, 2.98, 48.83, 2.98], tab: [12.91, 75.73, 34.39, 2.71], panel: [6.57, 78.93, 86.85, 9.59], gear: [90.38, 4.5] },
  classroom: { pill: [26.73, 4.72, 46.54, 2.82], tab: [14.07, 75.87, 33.06, 3.2],  panel: [5.63, 79.34, 88.75, 9.6],  gear: [91.08, 6.14] },
  cdi:       { pill: [27.23, 4.93, 45.54, 2.93], tab: [13.62, 77.14, 32.98, 3.09], panel: [6.69, 80.55, 86.38, 8.83], gear: [89.91, 6.34] },
  stop:      { pill: [26.88, 4.55, 44.95, 2.93], tab: [12.56, 76.44, 34.04, 2.82], panel: [6.57, 79.69, 86.5, 8.61],  gear: [89.79, 6.07] },
  room:      { pill: [26.06, 4.6, 47.89, 3.09],  tab: [13.73, 77.25, 32.98, 3.09], panel: [6.69, 80.44, 86.62, 8.34], gear: [89.32, 5.96] },
  coffee:    { pill: [24.88, 4.6, 48.59, 3.09],  tab: [15.38, 77.79, 31.92, 2.71], panel: [6.69, 80.72, 86.62, 8.34], gear: [90.26, 6.07] },
  self:      { pill: [25.94, 4.6, 48.12, 2.98],  tab: [14.2, 77.63, 32.51, 2.87],  panel: [6.57, 80.77, 86.85, 8.13], gear: [89.91, 6.18] },
  portail:   { pill: [27.58, 4.93, 44.84, 2.82], tab: [12.21, 72.26, 35.45, 2.82], panel: [6.22, 75.46, 87.56, 9.75], gear: [90.96, 6.28] },
  cour:      { pill: [27.35, 3.9, 45.31, 2.93],  tab: [11.97, 74.11, 35.8, 2.6],   panel: [6.22, 77.3, 87.56, 9.48],  gear: [91.08, 5.31] },
  couloir:   { pill: [26.41, 5.15, 47.18, 2.98], tab: [13.03, 75.62, 34.51, 2.87], panel: [6.22, 79.04, 87.56, 9.43], gear: [90.96, 6.66] }
};
const QUETES = {
  sac_shiori:     { image: "objet_1",  nom: "Sac noir de Shiori",      lieux: ["cour", "self", "toit", "classroom", "portail"], pa: 10, flag: "sac_shiori_trouve",     message: "Tu as retrouvé le sac de Shiori ! (+10 PA)" },
  fiches_akane:   { image: "objet_2",  nom: "Classeur d'Akane",        lieux: ["cour", "self", "cdi", "classroom"],             pa: 10, flag: "fiches_akane_trouvees", message: "Tu as retrouvé le classeur d'Akane ! (+10 PA)" },
  camera_midori:  { image: "objet_3",  nom: "Appareil de Midori",      lieux: ["stand_crepes", "stand_quiz", "stand_boisson", "coin_calme"], pa: 10, flag: "camera_midori_trouvee", message: "Tu as retrouvé l'appareil de Midori ! (+10 PA)" },
  bento_haru:     { image: "objet_4",  nom: "Bento d'Haru",            lieux: ["cour", "self", "classroom"],                    pa: 10, flag: "bento_haru_trouve",     message: "Tu as retrouvé le bento d'Haru ! (+10 PA)" },
  cle_ancienne:   { image: "objet_5",  nom: "Clé ancienne",            lieux: ["toit", "cdi", "couloir"],                       pa: 10, flag: "cle_trouvee",           message: "Tu as trouvé une vieille clé dorée ! (+10 PA)" },
  cassette_audio: { image: "objet_6",  nom: "Cassette « RUMEURS »",    lieux: ["salle_musique", "cdi", "couloir"],              pa: 10, flag: "cassette_trouvee",      message: "Tu as trouvé une cassette marquée RUMEURS ! (+10 PA)" },
  plan_festival:  { image: "objet_7",  nom: "Plan annoté du festival", lieux: ["stand_crepes", "stand_quiz", "stand_photo", "coin_calme"], pa: 10, flag: "plan_trouve", message: "Tu as trouvé un plan annoté du festival ! (+10 PA)" },
  lettres_ruban:  { image: "objet_8",  nom: "Liasse de lettres",       lieux: ["cdi", "classroom", "toit"],                     pa: 10, flag: "lettres_trouvees",      message: "Tu as trouvé une liasse de lettres nouées ! (+10 PA)" },
  carnet_noir:    { image: "objet_9",  nom: "Vieux carnet noir",       lieux: ["cdi", "toit", "couloir"],                       pa: 10, flag: "carnet_noir_trouve",    message: "Tu as trouvé un vieux carnet en cuir ! (+10 PA)" },
  partition_ren:  { image: "objet_10", nom: "Partition de Ren",        lieux: ["salle_musique", "parc_cerisier", "coffee"],     pa: 10, flag: "partition_trouvee",     message: "Tu as retrouvé la partition de Ren ! (+10 PA)" },
  montre_gousset: { image: "objet_11", nom: "Montre à gousset",        lieux: ["observatoire", "belvedere_vallee", "sanctuaire_torii"], pa: 10, flag: "montre_trouvee", message: "Tu as trouvé une montre à gousset arrêtée ! (+10 PA)" },
  omamori_rouge:  { image: "objet_12", nom: "Omamori rouge",           lieux: ["sanctuaire_torii", "sentier_lanterne", "passerelle_bois"], pa: 10, flag: "omamori_trouve", message: "Tu as trouvé un talisman rouge ! (+10 PA)" },
  lampe_torche:   { image: "objet_13", nom: "Lampe torche",            lieux: ["entree_parc", "maison_hantee", "sentier_lanterne"], pa: 10, flag: "lampe_trouvee",      message: "Tu as trouvé une lampe torche ! (+10 PA)" },
  badge_yuna:     { image: "objet_14", nom: "Badge d'élève",           lieux: ["couloir", "cdi", "classroom"],                  pa: 10, flag: "badge_yuna_trouve",     message: "Tu as trouvé un badge étudiant oublié ! (+10 PA)" },
  polaroid_obs:   { image: "objet_15", nom: "Polaroid de l'Observatoire", lieux: ["observatoire", "banc_cerisier", "parc_lanterne"], pa: 10, flag: "polaroid_trouve", message: "Tu as trouvé un vieux Polaroid de l'Observatoire ! (+10 PA)" },
  collier_lune:   { image: "objet_16", nom: "Collier lune et étoile",  lieux: ["observatoire", "pont_riviere", "parc_lanterne"], pa: 10, flag: "collier_trouve",       message: "Tu as trouvé un collier lune et étoile ! (+10 PA)" }
};
const CARTES = {
  1: {
    image: "maps/ch1.webp",
    titre: "Campus du Lycée",
    pins: {
      portail:   { x: 43, y: 86, label: "Portail" },
      cour:      { x: 64, y: 71, label: "Cour" },
      classroom: { x: 46, y: 52, label: "Salle de classe" },
      cdi:       { x: 25, y: 31, label: "CDI" },
      self:      { x: 76, y: 33, label: "Self" },
      toit:      { x: 61, y: 15, label: "Toit" }
    }
  },
  2: {
    image: "maps/ch2.webp",
    titre: "Festival Culturel — Stands",
    pins: {
      stand_crepes:  { x: 26, y: 31, label: "Stand Crêpes & Tombola", perso: "Rina" },
      stand_quiz:    { x: 75, y: 45, label: "Stand Quiz & Accueil", perso: "Akane" },
      stand_photo:   { x: 24, y: 58, label: "Coin Photo & Reportage", perso: "Midori" },
      stand_boisson: { x: 76, y: 71, label: "Stand Boissons", perso: "Haru", boisson: true },
      coin_calme:    { x: 26, y: 84, label: "Coin Lecture & Thé", perso: "Shiori" }
    }
  },
  3: {
    image: "maps/ch3.webp",
    titre: "Parc d'Attractions",
    pins: {
      entree_parc:   { x: 46, y: 86, label: "Entrée du Parc" },
      stands_snacks: { x: 24, y: 63, label: "Allée Snacks & Jeux" },
      grand_huit:    { x: 71, y: 58, label: "Grand Huit" },
      maison_hantee: { x: 25, y: 28, label: "Maison Hantée" },
      grande_roue:   { x: 75, y: 24, label: "Grande Roue" }
    }
  },
  4: {
    image: "maps/ch4.webp",
    titre: "Colline de l'Observatoire — Nuit",
    pins: {
      sentier_lanterne: { x: 46, y: 84, label: "Sentier aux Lanternes" },
      passerelle_bois:  { x: 32, y: 68, label: "Passerelle aux Lucioles" },
      sanctuaire_torii: { x: 69, y: 54, label: "Sanctuaire Torii" },
      belvedere_vallee: { x: 26, y: 36, label: "Belvédère" },
      banc_cerisier:    { x: 82, y: 35, label: "Cerisier Pleureur" },
      observatoire:     { x: 67, y: 17, label: "Observatoire" }
    }
  },
  5: {
    image: "maps/ch5.webp",
    titre: "Lycée — Rumeurs & Secrets",
    pins: {
      cour:      { x: 78, y: 84, label: "Cour" },
      couloir:   { x: 43, y: 70, label: "Casiers & Couloir", perso: "Yuna" },
      cdi:       { x: 23, y: 47, label: "CDI" },
      self:      { x: 78, y: 51, label: "Self" },
      classroom: { x: 58, y: 31, label: "Salle de classe" },
      toit:      { x: 34, y: 15, label: "Toit" }
    }
  },
  6: {
    image: "maps/ch6.webp",
    titre: "Quartier & Parc aux Cerisiers",
    pins: {
      cour:          { x: 63, y: 16, label: "Cour du Lycée" },
      coffee:        { x: 24, y: 39, label: "Café Pastel" },
      salle_musique: { x: 79, y: 42, label: "Salle de Musique", perso: "Ren" },
      parc_cerisier: { x: 46, y: 67, label: "Parc aux Cerisiers" },
      rue_soir:      { x: 78, y: 88, label: "Rue Résidentielle" }
    }
  },
  7: {
    image: "maps/ch7.webp",
    titre: "Grand Final — Crépuscule",
    pins: {
      cour:          { x: 25, y: 82, label: "Cour & Gymnase", perso: "Ren" },
      pont_riviere:  { x: 56, y: 65, label: "Pont sur la Rivière" },
      quartier_soir: { x: 77, y: 52, label: "Rue Commerçante" },
      parc_lanterne: { x: 18, y: 35, label: "Belvédère aux Lanternes" },
      observatoire:  { x: 77, y: 22, label: "Observatoire", perso: "Yuna" }
    }
  }
};

const PERSOS = {
  "Haru":   { dossier: "Haru",   pre: "hugo_",  pad: true,  selfie: true,  e: { content:[2,4,10,16], neutre:[1,5], colere:[7,9,14], peur:[8], honteux:[6,13,15], surprise:[3], triste:[11,12] } },
  "Midori": { dossier: "Midori", pre: "maeva_", pad: true,  selfie: true,  e: { content:[2,4,10,16], neutre:[1,5], colere:[7,9,14], peur:[8], honteux:[6,13,15], surprise:[3], triste:[11,12] } },
  "Shiori": { dossier: "Shiori", pre: "ines-",  pad: false, selfie: true,  e: { content:[2,4,10,16], neutre:[1,5], colere:[7,9,14], peur:[8], honteux:[6,13,15], surprise:[3], triste:[11,12] } },
  "Akane":  { dossier: "Akane",  pre: "jade_",  pad: true,  selfie: true,  e: { content:[2,4,10,16], neutre:[1,5], colere:[7,9,14], peur:[8], honteux:[6,13,15], surprise:[3], triste:[11,12] } },
  "Rina":   { dossier: "Rina",   pre: "lea-",   pad: false, selfie: true,  e: { content:[2,4,10,16], neutre:[1,5], colere:[7,9,14], peur:[8], honteux:[6,13,15], surprise:[3], triste:[11,12] } },
  "Ren":    { dossier: "Ren",    pre: "ren_",   pad: true,  selfie: false, e: { content:[2,4,10,16], neutre:[1,5], colere:[7,9,14], peur:[8], honteux:[6,13,15], surprise:[3], triste:[11,12] } },
  "Yuna":   { dossier: "Yuna",   pre: "yuna_",  pad: true,  selfie: false, e: { content:[2,4,10,16], neutre:[1,5], colere:[7,9,14], peur:[8], honteux:[6,13,15], surprise:[3], triste:[11,12], psycho:[17] } }
};

const CH_TITRES = [
  "Cours",
  "Festival",
  "Parc d'attraction",
  "Pleine lune",
  "Rumeurs & Secrets",
  "Quartier & Cerisiers",
  "Grand Final"
];

const OV = {
  bulle: { f: "bullenoeud", w: 2688, h: 1524,
    panneau: [112, 592, 2464, 564],
    texte:   [151, 632, 2386, 485],
    nom:     [328, 417, 879, 164],
    noeud:   { cx: 380.14, cy: 624.37, s: 0.18440, rot: -4.244, droite: 494, bas: 724 } },
  pa: { f: "panoeud", w: 3700, h: 1024,
    pilule: [928, 199, 1841, 344],
    inter:  [962, 234, 1773, 274],
    gear:   [3289, 382.5, 358, 366],
    heure:  [1200, 380],
    pa:     [2190, 540],
    noeud:  { cx: 1043.04, cy: 528.97, s: 0.23081, rot: -2.476 } }
};

const NOEUD = { f: "noeud", w: 2048, ox: 1024.5, oy: 1023.5 };

const SON = {
  on:  { f: "soundon",  w: 1330, h: 1183, corps: [153, 205, 632, 768] },
  off: { f: "soundoff", w: 1329, h: 1183, corps: [186, 119, 807, 944] }
};

const LOVEBTN = { f: "love", w: 2048, h: 2048, corps: [347, 742, 1354, 563], larg: 13, ecart: 1, gap: 1.2 };
const FICHIERS_OV = [OV.bulle.f, OV.pa.f, NOEUD.f, LOVEBTN.f, "heart", "map", "here"];

const PANNEAU = { f: "lovepoint", w: 1728, h: 2304,
  boite:  [340, 485, 1074, 1333],
  larg:   92,
  pas:    208.5,
  cercle: { cx: 506, cy: 814.5, d: 184 },
  nom:    [600, 742, 230, 38],
  jauge:  [682, 824, 575, 27],
  coeur:  [648, 811, 56, 52],
  score:  [1160, 867, 102, 44] };

const SELFIE = { cx: 0.4995, cy: 0.4998, d: 0.9014 };
const LP_PERSOS = ["Rina", "Shiori", "Midori", "Akane", "Haru"];