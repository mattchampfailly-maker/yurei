const RATIO = 852 / 1846;

const BAR_BBOX = [
  [0.0326, 0.2380, 0.9349, 0.5239],
  [0.0624, 0.1883, 0.8751, 0.4038],
  [0.0571, 0.2215, 0.8858, 0.4620]
];

const LIEUX = {
  lycee_toit_soir:     { pill: [25.59, 2.98, 48.83, 2.98], tab: [12.91, 75.73, 34.39, 2.71], panel: [6.57, 78.93, 86.85, 9.59], gear: [90.38, 4.5] },
  lycee_salle_classe:  { pill: [26.73, 4.72, 46.54, 2.82], tab: [14.07, 75.87, 33.06, 3.2],  panel: [5.63, 79.34, 88.75, 9.6],  gear: [91.08, 6.14] },
  lycee_bibliotheque:  { pill: [27.23, 4.93, 45.54, 2.93], tab: [13.62, 77.14, 32.98, 3.09], panel: [6.69, 80.55, 86.38, 8.83], gear: [89.91, 6.34] },
  stop:                { pill: [26.88, 4.55, 44.95, 2.93], tab: [12.56, 76.44, 34.04, 2.82], panel: [6.57, 79.69, 86.5, 8.61],  gear: [89.79, 6.07] },
  room:                { pill: [26.06, 4.6, 47.89, 3.09],  tab: [13.73, 77.25, 32.98, 3.09], panel: [6.69, 80.44, 86.62, 8.34], gear: [89.32, 5.96] },
  coffee:              { pill: [24.88, 4.6, 48.59, 3.09],  tab: [15.38, 77.79, 31.92, 2.71], panel: [6.69, 80.72, 86.62, 8.34], gear: [90.26, 6.07] },
  lycee_cafeteria:     { pill: [25.94, 4.6, 48.12, 2.98],  tab: [14.2, 77.63, 32.51, 2.87],  panel: [6.57, 80.77, 86.85, 8.13], gear: [89.91, 6.18] },
  lycee_portail_soir:  { pill: [27.58, 4.93, 44.84, 2.82], tab: [12.21, 72.26, 35.45, 2.82], panel: [6.22, 75.46, 87.56, 9.75], gear: [90.96, 6.28] },
  lycee_cour_matin:    { pill: [27.35, 3.9, 45.31, 2.93],  tab: [11.97, 74.11, 35.8, 2.6],   panel: [6.22, 77.3, 87.56, 9.48],  gear: [91.08, 5.31] },
  lycee_couloir:       { pill: [26.41, 5.15, 47.18, 2.98], tab: [13.03, 75.62, 34.51, 2.87], panel: [6.22, 79.04, 87.56, 9.43], gear: [90.96, 6.66] },
  lycee_gymnase:       { pill: [26.41, 5.15, 47.18, 2.98], tab: [13.03, 75.62, 34.51, 2.87], panel: [6.22, 79.04, 87.56, 9.43], gear: [90.96, 6.66] },
  lycee_salle_musique: { pill: [26.06, 4.6, 47.89, 3.09],  tab: [13.73, 77.25, 32.98, 3.09], panel: [6.69, 80.44, 86.62, 8.34], gear: [89.32, 5.96] }
};

const CARTES = {
  1: {
    image: "maps/ch1.webp",
    titre: "Campus du Lycée",
    pins: {
      lycee_portail_soir: { x: 43, y: 86, label: "Portail" },
      lycee_cour_matin:   { x: 64, y: 71, label: "Cour" },
      lycee_salle_classe: { x: 46, y: 52, label: "Salle de classe" },
      lycee_bibliotheque: { x: 25, y: 31, label: "Bibliothèque" },
      lycee_cafeteria:    { x: 76, y: 33, label: "Cafétéria" },
      lycee_toit_soir:    { x: 61, y: 15, label: "Toit" }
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
      lycee_cour_matin:   { x: 78, y: 84, label: "Cour" },
      lycee_couloir:      { x: 43, y: 70, label: "Casiers & Couloir", perso: "Yuna" },
      lycee_bibliotheque: { x: 23, y: 47, label: "Bibliothèque" },
      lycee_cafeteria:    { x: 78, y: 51, label: "Cafétéria" },
      lycee_salle_classe: { x: 58, y: 31, label: "Salle de classe" },
      lycee_toit_soir:    { x: 34, y: 15, label: "Toit" }
    }
  },
  6: {
    image: "maps/ch6.webp",
    titre: "Quartier & Parc aux Cerisiers",
    pins: {
      lycee_cour_matin:    { x: 63, y: 16, label: "Cour du Lycée" },
      coffee:              { x: 24, y: 39, label: "Café Pastel" },
      lycee_salle_musique: { x: 79, y: 42, label: "Salle de Musique", perso: "Ren" },
      parc_cerisier:       { x: 46, y: 67, label: "Parc aux Cerisiers" },
      rue_soir:            { x: 78, y: 88, label: "Rue Résidentielle" }
    }
  },
  7: {
    image: "maps/ch7.webp",
    titre: "Grand Final — Crépuscule",
    pins: {
      lycee_gymnase: { x: 25, y: 82, label: "Gymnase", perso: "Ren" },
      pont_riviere:  { x: 56, y: 65, label: "Pont sur la Rivière" },
      quartier_soir: { x: 77, y: 52, label: "Rue Commerçante" },
      parc_lanterne: { x: 18, y: 35, label: "Belvédère aux Lanternes" },
      observatoire:  { x: 77, y: 22, label: "Observatoire", perso: "Yuna" }
    }
  }
};

// Flags qui déclenchent l'affichage "Chemin choisi" lorsqu'ils sont activés
const FLAGS_CHEMIN = [
  "camp_rina", "camp_akane", "camp_uni",
  "piste_yurei_1", "piste_yurei_2", "piste_yurei_3",
  "carnet_lu", "carnet_rendu", "carnet_laisse",
  "film_acc", "film_ref", "secret_banc",
  "f_sabotage_festival", "f_sauvetage_festival", "f_video_fuite",
  "sac_shiori_trouve", "fiches_akane_trouvees",
  "camera_midori_trouvee", "bento_haru_trouve",
  "cle_trouvee", "cassette_trouvee", "plan_trouve",
  "lettres_trouvees", "carnet_noir_trouve", "partition_trouvee",
  "montre_trouvee", "omamori_trouve", "lampe_trouvee",
  "badge_yuna_trouve", "polaroid_trouve", "collier_trouve"
];

// Objets de quête flottants (image dans place/overlay/objet_N.webp)
const QUETES = {
  sac_shiori:     { image: "objet_1",  lieux: ["lycee_cour_matin", "lycee_cafeteria", "lycee_toit_soir", "lycee_salle_classe", "lycee_portail_soir"], flag: "sac_shiori_trouve", love: { Shiori: 5 }, chemin: true },
  fiches_akane:   { image: "objet_2",  lieux: ["lycee_cour_matin", "lycee_cafeteria", "lycee_bibliotheque", "lycee_salle_classe"], love: { Akane: 5 }, chemin: true },
  camera_midori:  { image: "objet_3",  lieux: ["stand_crepes", "stand_quiz", "stand_boisson", "coin_calme"], love: { Midori: 5 }, chemin: true },
  bento_haru:     { image: "objet_4",  lieux: ["lycee_cour_matin", "lycee_cafeteria", "lycee_salle_classe"], love: { Haru: 5 }, chemin: true },
  cle_ancienne:   { image: "objet_5",  lieux: ["lycee_toit_soir", "lycee_bibliotheque", "lycee_couloir"], flag: ["cle_trouvee", "piste_yurei_1"], chemin: true },
  cassette_audio: { image: "objet_6",  lieux: ["lycee_salle_musique", "lycee_bibliotheque", "lycee_couloir"], flag: ["cassette_trouvee", "piste_yurei_2"], chemin: true },
  plan_festival:  { image: "objet_7",  lieux: ["stand_crepes", "stand_quiz", "stand_photo", "coin_calme"], flag: "plan_trouve", chemin: true },
  lettres_ruban:  { image: "objet_8",  lieux: ["lycee_bibliotheque", "lycee_salle_classe", "lycee_toit_soir"], flag: ["lettres_trouvees", "piste_yurei_1"], chemin: true },
  carnet_noir:    { image: "objet_9",  lieux: ["lycee_bibliotheque", "lycee_toit_soir", "lycee_couloir"], flag: ["carnet_noir_trouve", "piste_yurei_1"], chemin: true },
  partition_ren:  { image: "objet_10", lieux: ["lycee_salle_musique", "parc_cerisier", "coffee"], flag: "partition_trouvee", chemin: true },
  montre_gousset: { image: "objet_11", lieux: ["observatoire", "belvedere_vallee", "sanctuaire_torii"], flag: ["montre_trouvee", "piste_yurei_2"], chemin: true },
  omamori_rouge:  { image: "objet_12", lieux: ["sanctuaire_torii", "sentier_lanterne", "passerelle_bois"], flag: ["omamori_trouve", "piste_yurei_2"], chemin: true },
  lampe_torche:   { image: "objet_13", lieux: ["entree_parc", "maison_hantee", "sentier_lanterne"], flag: "lampe_trouvee", chemin: true },
  badge_yuna:     { image: "objet_14", lieux: ["lycee_couloir", "lycee_bibliotheque", "lycee_salle_classe"], flag: ["badge_yuna_trouve", "piste_yurei_2"], chemin: true },
  polaroid_obs:   { image: "objet_15", lieux: ["observatoire", "banc_cerisier", "parc_lanterne"], flag: ["polaroid_trouve", "piste_yurei_3"], chemin: true },
  collier_lune:   { image: "objet_16", lieux: ["observatoire", "pont_riviere", "parc_lanterne"], flag: ["collier_trouve", "piste_yurei_3"], chemin: true }
};

const PERSOS = {
  "Haru":        { dossier: "Haru",   pre: "haru_",   pad: true, selfie: true,  e: { content:[2,4,10,16], neutre:[1,5], colere:[7,9,14], peur:[8], honteux:[6,13,15], surprise:[3], triste:[11,12] } },
  "Midori":      { dossier: "Midori", pre: "midori_", pad: true, selfie: true,  e: { content:[2,4,10,16], neutre:[1,5], colere:[7,9,14], peur:[8], honteux:[6,13,15], surprise:[3], triste:[11,12] } },
  "Shiori":      { dossier: "Shiori", pre: "shiori_", pad: true, selfie: true,  e: { content:[2,4,10,16], neutre:[1,5], colere:[7,9,14], peur:[8], honteux:[6,13,15], surprise:[3], triste:[11,12] } },
  "Akane":       { dossier: "Akane",  pre: "akane_",  pad: true, selfie: true,  e: { content:[2,4,10,16], neutre:[1,5], colere:[7,9,14], peur:[8], honteux:[6,13,15], surprise:[3], triste:[11,12] } },
  "Rina":        { dossier: "Rina",   pre: "rina_",   pad: true, selfie: true,  e: { content:[2,4,10,16], neutre:[1,5], colere:[7,9,14], peur:[8], honteux:[6,13,15], surprise:[3], triste:[11,12] } },
  "Ren":         { dossier: "Ren",    pre: "ren_",    pad: true, selfie: false, e: { content:[2,4,10,16], neutre:[1,5], colere:[7,9,14], peur:[8], honteux:[6,13,15], surprise:[3], triste:[11,12] } },
  "Yuna":        { dossier: "Yuna",   pre: "yuna_",   pad: true, selfie: false, e: { content:[2,4,10,16], neutre:[1,5], colere:[7,9,14], peur:[8], honteux:[6,13,15], surprise:[3], triste:[11,12], psycho:[17] } },
  "Aoi (Yurei)": { dossier: "Shiori", pre: "shiori_", pad: true, selfie: false, e: { content:[2,4,10,16], neutre:[1,5], triste:[11,12] } }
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

// ---------------------------------------------------------------
// CONFIG : données de l'histoire (version récente).
// Non utilisé par index.html pour l'instant, conservé tel quel.
// ---------------------------------------------------------------
const CONFIG = {
  titre: "Rumeurs & Pleine Lune",
  version: "1.0",
  chapitres: 7,

  persos: {
    Rina: {
      nom: "Rina",
      couleur: "#ff6b9d",
      role: "Élève pétillante et passionnée de scène",
      sprites: {
        neutre: "persos/rina_neutre.webp",
        content: "persos/rina_content.webp",
        triste: "persos/rina_triste.webp",
        surprise: "persos/rina_surprise.webp",
        honteux: "persos/rina_honteux.webp",
        colere: "persos/rina_colere.webp",
        peur: "persos/rina_peur.webp"
      }
    },
    Shiori: {
      nom: "Shiori",
      couleur: "#9b87f5",
      role: "Rat de bibliothèque réservée et observatrice",
      sprites: {
        neutre: "persos/shiori_neutre.webp",
        content: "persos/shiori_content.webp",
        triste: "persos/shiori_triste.webp",
        surprise: "persos/shiori_surprise.webp",
        honteux: "persos/shiori_honteux.webp",
        colere: "persos/shiori_colere.webp",
        peur: "persos/shiori_peur.webp"
      }
    },
    Midori: {
      nom: "Midori",
      couleur: "#34d399",
      role: "Réalisatrice en herbe et chasseuse de scoops",
      sprites: {
        neutre: "persos/midori_neutre.webp",
        content: "persos/midori_content.webp",
        triste: "persos/midori_triste.webp",
        surprise: "persos/midori_surprise.webp",
        honteux: "persos/midori_honteux.webp",
        colere: "persos/midori_colere.webp",
        peur: "persos/midori_peur.webp"
      }
    },
    Akane: {
      nom: "Akane",
      couleur: "#60a5fa",
      role: "Déléguée méthodique et exigeante",
      sprites: {
        neutre: "persos/akane_neutre.webp",
        content: "persos/akane_content.webp",
        triste: "persos/akane_triste.webp",
        surprise: "persos/akane_surprise.webp",
        honteux: "persos/akane_honteux.webp",
        colere: "persos/akane_colere.webp",
        peur: "persos/akane_peur.webp"
      }
    },
    Haru: {
      nom: "Haru",
      couleur: "#fbbf24",
      role: "Pote fidèle et moteur de la bande",
      sprites: {
        neutre: "persos/haru_neutre.webp",
        content: "persos/haru_content.webp",
        triste: "persos/haru_triste.webp",
        surprise: "persos/haru_surprise.webp",
        honteux: "persos/haru_honteux.webp",
        colere: "persos/haru_colere.webp",
        peur: "persos/haru_peur.webp"
      }
    },
    Yuna: {
      nom: "Yuna",
      couleur: "#f472b6",
      role: "Nouvelle élève venue de Tokyo, stratège et joueuse",
      sprites: {
        neutre: "persos/yuna_neutre.webp",
        content: "persos/yuna_content.webp",
        triste: "persos/yuna_triste.webp",
        surprise: "persos/yuna_surprise.webp",
        honteux: "persos/yuna_honteux.webp",
        colere: "persos/yuna_colere.webp"
      }
    },
    Ren: {
      nom: "Ren",
      couleur: "#94a3b8",
      role: "Frère de Yuna, charismatique et posé",
      sprites: {
        neutre: "persos/ren_neutre.webp",
        content: "persos/ren_content.webp",
        triste: "persos/ren_triste.webp",
        surprise: "persos/ren_surprise.webp",
        honteux: "persos/ren_honteux.webp",
        colere: "persos/ren_colere.webp"
      }
    },
    "Aoi (Yurei)": {
      nom: "Aoi (Yurei)",
      couleur: "#e879f9",
      role: "L'esprit du palier de l'escalier Est",
      sprites: {
        neutre: "persos/shiori_neutre.webp",
        content: "persos/shiori_content.webp",
        triste: "persos/shiori_triste.webp"
      }
    }
  },

  lieux: {
    // Chapitres 1, 5, 6, 7 : Lycée
    lycee_cour_matin: { nom: "Cour du lycée (Matin)", img: "place/lycee_cour_matin.webp" },
    lycee_salle_classe: { nom: "Salle de classe 2-B", img: "place/lycee_salle_classe.webp" },
    lycee_bibliotheque: { nom: "Bibliothèque", img: "place/lycee_bibliotheque.webp" },
    lycee_cafeteria: { nom: "Cafétéria", img: "place/lycee_cafeteria.webp" },
    lycee_couloir: { nom: "Couloir principal", img: "place/lycee_couloir.webp" },
    rumeurs: { nom: "Palier de l'escalier", img: "place/rumeurs.webp" },
    lycee_salle_musique: { nom: "Salle de musique", img: "place/lycee_salle_musique.webp" },
    lycee_gymnase: { nom: "Gymnase", img: "place/lycee_gymnase.webp" },
    lycee_toit_soir: { nom: "Toit du lycée", img: "place/lycee_toit_soir.webp" },
    lycee_portail_soir: { nom: "Portail du lycée (Soir)", img: "place/lycee_portail_soir.webp" },

    // Chapitre 2 : Festival
    cour_festival_1: { nom: "Cour du festival (Après-midi)", img: "place/cour_festival_1.webp" },
    cour_festival_2: { nom: "Cour du festival (Crépuscule)", img: "place/cour_festival_2.webp" },
    cour_festival_3: { nom: "Cour du festival (Nuit)", img: "place/cour_festival_3.webp" },
    stand_rina: { nom: "Stand de crêpes & tombola", img: "place/stand_rina.webp" },
    stand_akane: { nom: "Stand quiz & accueil", img: "place/stand_akane.webp" },
    stand_midori: { nom: "Stand photo & reportage", img: "place/stand_midori.webp" },
    stand_shiori: { nom: "Coin lecture & thés", img: "place/stand_shiori.webp" },
    stand_haru: { nom: "Stand buvette", img: "place/stand_haru.webp" },
    stand_boisson: { nom: "Stand buvette", img: "place/stand_haru.webp" },

    // Chapitre 3 : Parc d'attractions
    parc_entree: { nom: "Entrée du parc d'attractions", img: "place/parc_entree.webp" },
    parc_allee: { nom: "Allée centrale du parc", img: "place/parc_allee.webp" },
    parc_grand_huit: { nom: "Montagnes russes", img: "place/parc_grand_huit.webp" },
    parc_maison_hantee: { nom: "Manoir des Esprits", img: "place/parc_maison_hantee.webp" },
    parc_grande_roue: { nom: "Grande Roue", img: "place/parc_grande_roue.webp" },

    // Chapitre 4 : Colline de l'observatoire
    colline_entree: { nom: "Pied de la colline", img: "place/colline_entree.webp" },
    colline_tunnel_arbres: { nom: "Voûte des cerisiers", img: "place/colline_tunnel_arbres.webp" },
    colline_sentier_foret: { nom: "Sentier forestier", img: "place/colline_sentier_foret.webp" },
    colline_temple_sanctuaire: { nom: "Sanctuaire ancien", img: "place/colline_temple_sanctuaire.webp" },
    colline_belvedere: { nom: "Belvédère de la vallée", img: "place/colline_belvedere.webp" },
    colline_banc_secret: { nom: "Banc sous le cerisier", img: "place/colline_banc_secret.webp" },
    colline_prairie: { nom: "Clairière de la pleine lune", img: "place/colline_prairie.webp" },
    colline_observatoire: { nom: "Coupole de l'observatoire", img: "place/colline_observatoire.webp" },
    colline_etoiles: { nom: "Promontoire des étoiles", img: "place/colline_etoiles.webp" },

    // Chapitres 6 & 7 : Ville & Finale
    cafe_centre_ville: { nom: "Café pastel du centre-ville", img: "place/cafe_centre_ville.webp" },
    parc_cerisiers_aprem: { nom: "Parc aux cerisiers", img: "place/parc_cerisiers_aprem.webp" },
    rue_crepuscule: { nom: "Rue au crépuscule", img: "place/rue_crepuscule.webp" },
    observatoire_coucher_soleil: { nom: "Terrasse de l'observatoire", img: "place/observatoire_coucher_soleil.webp" },
    arcade_lumieres_soir: { nom: "Galerie marchande illuminée", img: "place/arcade_lumieres_soir.webp" },
    pont_riviere_nuit: { nom: "Pont de la rivière (Nuit)", img: "place/pont_riviere_nuit.webp" }
  },

  quetes: {
    sac_shiori: {
      nom: "Carnet d'archives de Shiori",
      desc: "Un petit carnet glissé entre deux recueils anciens de la bibliothèque, contenant des notes sur la légende de Yurei.",
      flag: "sac_shiori_trouve"
    },
    fiches_akane: {
      nom: "Fiches du registre des clés",
      desc: "Relevé précis des salles et des clés manquantes tenu par Akane.",
      flag: "fiches_akane_trouvees"
    },
    cle_ancienne: {
      nom: "Vieille clé en laiton",
      desc: "Une clé absente de l'inventaire officiel, ouvrant une salle condamnée près du palier.",
      flag: "cle_ancienne_trouvee"
    },
    lettres_ruban: {
      nom: "Ruban rouge & billet plié",
      desc: "Un ruban rouge retrouvé près de la fenêtre du palier de l'escalier avec une date inscrite.",
      flag: "lettres_ruban_trouvees"
    },
    plan_festival: {
      nom: "Planning détaillé du festival",
      desc: "Le conducteur horaire des stands et de la tombola annoté par Akane.",
      flag: "plan_festival_trouve"
    },
    camera_midori: {
      nom: "Caméra de Midori",
      desc: "L'appareil photo de Midori contenant des rushs compromettants pris pendant le festival.",
      flag: "camera_midori_trouvee"
    },
    omamori_rouge: {
      nom: "Talisman rouge (Omamori)",
      desc: "Un porte-bonheur ancien découvert au bord de la cour, lié aux rumeurs du lycée.",
      flag: "omamori_rouge_trouve"
    }
  },

  routes: {
    route_enqueteur: {
      nom: "Détective de l'Ombre",
      desc: "Tu traques chaque indice sur Yurei et les secrets du lycée.",
      fichierFins: "chapters/fins_enqueteur.json",
      fins: ["fin_01","fin_02","fin_03","fin_04","fin_05","fin_06","fin_07","fin_08","fin_09","fin_10","fin_11","fin_12","fin_13"]
    },
    route_pilier: {
      nom: "Pilier du Groupe",
      desc: "Tu soudes la bande et privilégies la confiance et les liens.",
      fichierFins: "chapters/fins_pilier.json",
      fins: ["fin_14","fin_15","fin_16","fin_17","fin_18","fin_19","fin_20","fin_21","fin_22","fin_23","fin_24","fin_25","fin_26"]
    },
    route_double: {
      nom: "Agent Double",
      desc: "Tu gardes tes cartes cachées et joues sur plusieurs tableaux.",
      fichierFins: "chapters/fins_double.json",
      fins: ["fin_27","fin_28","fin_29","fin_30","fin_31","fin_32","fin_33","fin_34","fin_35","fin_36","fin_37","fin_38","fin_39"]
    },
    route_solitaire: {
      nom: "Loup Solitaire",
      desc: "Tu observes dans l'ombre, en décalage avec le reste du groupe.",
      fichierFins: "chapters/fins_solitaire.json",
      fins: ["fin_40","fin_41","fin_42","fin_43","fin_44","fin_45","fin_46","fin_47","fin_48","fin_49","fin_50","fin_51","fin_52"]
    },
    route_chaos: {
      nom: "Meneur de Crise",
      desc: "Tu navigues au cœur des scandales et des retournements.",
      fichierFins: "chapters/fins_chaos.json",
      fins: ["fin_53","fin_54","fin_55","fin_56","fin_57","fin_58","fin_59","fin_60","fin_61","fin_62","fin_63","fin_64","fin_65"]
    }
  },

  fins: {
    fin_01: { num: 1, route: "route_enqueteur", titre: "L'Enquêteur & Le Cœur Ouvert", secret: false },
    fin_02: { num: 2, route: "route_enqueteur", titre: "Le Secret des Étoiles", secret: false },
    fin_03: { num: 3, route: "route_enqueteur", titre: "Les Archivistes de la 2-B", secret: false },
    fin_04: { num: 4, route: "route_enqueteur", titre: "La Vérité Divisée", secret: false },
    fin_05: { num: 5, route: "route_enqueteur", titre: "L'Innocent Sacrifié", secret: false },
    fin_06: { num: 6, route: "route_enqueteur", titre: "L'Alliance Tokyo-2B", secret: false },
    fin_07: { num: 7, route: "route_enqueteur", titre: "Le Maître des Dossiers", secret: false },
    fin_08: { num: 8, route: "route_enqueteur", titre: "Le Duel des Stratèges", secret: false },
    fin_09: { num: 9, route: "route_enqueteur", titre: "La Réhabilitation d'Aoi", secret: false },
    fin_10: { num: 10, route: "route_enqueteur", titre: "Le Gardien du Silence", secret: false },
    fin_11: { num: 11, route: "route_enqueteur", titre: "L'Héritier du Ruban Rouge", secret: false },
    fin_12: { num: 12, route: "route_enqueteur", titre: "Le Dernier Indice", secret: false },
    fin_13: { num: 13, route: "route_enqueteur", titre: "L'Écho de Yurei", secret: true },

    fin_14: { num: 14, route: "route_pilier", titre: "La Bande & L'Amour au Grand Jour", secret: false },
    fin_15: { num: 15, route: "route_pilier", titre: "Le Refuge Sous les Cerisiers", secret: false },
    fin_16: { num: 16, route: "route_pilier", titre: "Le Serment de la 2-B", secret: false },
    fin_17: { num: 17, route: "route_pilier", titre: "Le Pont Entre Deux Camps", secret: false },
    fin_18: { num: 18, route: "route_pilier", titre: "Le Bouclier de la Classe", secret: false },
    fin_19: { num: 19, route: "route_pilier", titre: "Sept autour de la Table", secret: false },
    fin_20: { num: 20, route: "route_pilier", titre: "Le Pacte Protecteur", secret: false },
    fin_21: { num: 21, route: "route_pilier", titre: "Match Retour avec Ren", secret: false },
    fin_22: { num: 22, route: "route_pilier", titre: "La Mélodie d'Aoi", secret: false },
    fin_23: { num: 23, route: "route_pilier", titre: "Une Légende Bienveillante", secret: false },
    fin_24: { num: 24, route: "route_pilier", titre: "La Sentinelle du Toit", secret: false },
    fin_25: { num: 25, route: "route_pilier", titre: "Le Souvenir Retrouvé", secret: false },
    fin_26: { num: 26, route: "route_pilier", titre: "La Bénédiction de la Pleine Lune", secret: true },

    fin_27: { num: 27, route: "route_double", titre: "L'Amour au-dessus de l'Échiquier", secret: false },
    fin_28: { num: 28, route: "route_double", titre: "Complices dans l'Ombre", secret: false },
    fin_29: { num: 29, route: "route_double", titre: "Le Pacte des Conspirateurs", secret: false },
    fin_30: { num: 30, route: "route_double", titre: "L'Arbitre des Deux Clans", secret: false },
    fin_31: { num: 31, route: "route_double", titre: "Le Faux Coupable", secret: false },
    fin_32: { num: 32, route: "route_double", titre: "La Trêve de Tokyo", secret: false },
    fin_33: { num: 33, route: "route_double", titre: "Les Rois de l'Échiquier", secret: false },
    fin_34: { num: 34, route: "route_double", titre: "Guerre Froide avec Ren", secret: false },
    fin_35: { num: 35, route: "route_double", titre: "La Vérité Monnayée", secret: false },
    fin_36: { num: 36, route: "route_double", titre: "L'Ombre Qui Chuchote", secret: false },
    fin_37: { num: 37, route: "route_double", titre: "Le Masque de Yurei", secret: false },
    fin_38: { num: 38, route: "route_double", titre: "Le Double Fond", secret: false },
    fin_39: { num: 39, route: "route_double", titre: "Le Pacte avec le Fantôme", secret: true },

    fin_40: { num: 40, route: "route_solitaire", titre: "Seul Contre Tous, Sauf Toi", secret: false },
    fin_41: { num: 41, route: "route_solitaire", titre: "Le Sanctuaire Caché", secret: false },
    fin_42: { num: 42, route: "route_solitaire", titre: "Libre Comme le Vent", secret: false },
    fin_43: { num: 43, route: "route_solitaire", titre: "L'Observateur Neutre", secret: false },
    fin_44: { num: 44, route: "route_solitaire", titre: "Le Départ Silencieux", secret: false },
    fin_45: { num: 45, route: "route_solitaire", titre: "La Paix Sans Chaînes", secret: false },
    fin_46: { num: 46, route: "route_solitaire", titre: "L'Accord de Non-Ingérence", secret: false },
    fin_47: { num: 47, route: "route_solitaire", titre: "Respect Entre Solitaires", secret: false },
    fin_48: { num: 48, route: "route_solitaire", titre: "La Justice Sans Gloire", secret: false },
    fin_49: { num: 49, route: "route_solitaire", titre: "Le Passant Silencieux", secret: false },
    fin_50: { num: 50, route: "route_solitaire", titre: "Le Veilleur Solitaire", secret: false },
    fin_51: { num: 51, route: "route_solitaire", titre: "La Paix Retrouvée", secret: false },
    fin_52: { num: 52, route: "route_solitaire", titre: "Dialogue sous les Étoiles", secret: true },

    fin_53: { num: 53, route: "route_chaos", titre: "Le Chaos & La Passion", secret: false },
    fin_54: { num: 54, route: "route_chaos", titre: "Complices du Scandale", secret: false },
    fin_55: { num: 55, route: "route_chaos", titre: "Les Rois de la Fête", secret: false },
    fin_56: { num: 56, route: "route_chaos", titre: "La Cour en Ébullition", secret: false },
    fin_57: { num: 57, route: "route_chaos", titre: "L'Enfant Terrible", secret: false },
    fin_58: { num: 58, route: "route_chaos", titre: "La Réconciliation Explosive", secret: false },
    fin_59: { num: 59, route: "route_chaos", titre: "L'Usine à Rumeurs", secret: false },
    fin_60: { num: 60, route: "route_chaos", titre: "Le Choc des Titans", secret: false },
    fin_61: { num: 61, route: "route_chaos", titre: "Le Coup de Théâtre", secret: false },
    fin_62: { num: 62, route: "route_chaos", titre: "Le Mythe Amplifié", secret: false },
    fin_63: { num: 63, route: "route_chaos", titre: "Le Fantôme Farceur", secret: false },
    fin_64: { num: 64, route: "route_chaos", titre: "Jusqu'au Bout de la Nuit", secret: false },
    fin_65: { num: 65, route: "route_chaos", titre: "Le Sourire de Yurei", secret: true }
  },

  musiques: {
    // Pistes directes
    boby: "audio/boby.m4a",
    boby2: "audio/boby2.m4a",
    boby3: "audio/boby3.m4a",
    boby4: "audio/boby4.m4a",
    boby5: "audio/boby5.m4a",

    // Alias d'ambiances utilisés dans les chapitres (m)
    matin: "audio/boby.m4a",
    midi: "audio/boby.m4a",
    aprem: "audio/boby2.m4a",
    festival: "audio/boby2.m4a",
    parc: "audio/boby3.m4a",
    soir: "audio/boby4.m4a",
    nuit: "audio/boby4.m4a",
    mystere: "audio/boby5.m4a",
    tension: "audio/boby5.m4a"
  }
};
