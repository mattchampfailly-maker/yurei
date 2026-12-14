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
    }
  },

  lieux: {
    // Chapitres 1, 5, 6, 7 — Lycée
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

    // Chapitre 2 — Festival
    cour_festival_1: { nom: "Cour du festival (Après-midi)", img: "place/cour_festival_1.webp" },
    cour_festival_2: { nom: "Cour du festival (Crépuscule)", img: "place/cour_festival_2.webp" },
    cour_festival_3: { nom: "Cour du festival (Nuit)", img: "place/cour_festival_3.webp" },
    stand_rina: { nom: "Stand de crêpes & tombola", img: "place/stand_rina.webp" },
    stand_akane: { nom: "Stand quiz & accueil", img: "place/stand_akane.webp" },
    stand_midori: { nom: "Stand photo & reportage", img: "place/stand_midori.webp" },
    stand_shiori: { nom: "Coin lecture & thés", img: "place/stand_shiori.webp" },
    stand_haru: { nom: "Stand buvette", img: "place/stand_haru.webp" },
    stand_boisson: { nom: "Stand buvette", img: "place/stand_haru.webp" },

    // Chapitre 3 — Parc d'attractions
    parc_entree: { nom: "Entrée du parc d'attractions", img: "place/parc_entree.webp" },
    parc_allee: { nom: "Allée centrale du parc", img: "place/parc_allee.webp" },
    parc_grand_huit: { nom: "Montagnes russes", img: "place/parc_grand_huit.webp" },
    parc_maison_hantee: { nom: "Manoir des Esprits", img: "place/parc_maison_hantee.webp" },
    parc_grande_roue: { nom: "Grande Roue", img: "place/parc_grande_roue.webp" },

    // Chapitre 4 — Colline de l'observatoire
    colline_entree: { nom: "Pied de la colline", img: "place/colline_entree.webp" },
    colline_tunnel_arbres: { nom: "Voûte des cerisiers", img: "place/colline_tunnel_arbres.webp" },
    colline_sentier_foret: { nom: "Sentier forestier", img: "place/colline_sentier_foret.webp" },
    colline_temple_sanctuaire: { nom: "Sanctuaire ancien", img: "place/colline_temple_sanctuaire.webp" },
    colline_belvedere: { nom: "Belvédère de la vallée", img: "place/colline_belvedere.webp" },
    colline_banc_secret: { nom: "Banc sous le cerisier", img: "place/colline_banc_secret.webp" },
    colline_prairie: { nom: "Clairière de la pleine lune", img: "place/colline_prairie.webp" },
    colline_observatoire: { nom: "Coupole de l'observatoire", img: "place/colline_observatoire.webp" },
    colline_etoiles: { nom: "Promontoire des étoiles", img: "place/colline_etoiles.webp" },

    // Chapitres 6 & 7 — Ville & Finale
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
    route_enqueteur: { nom: "Détective de l'Ombre", desc: "Tu traques chaque indice sur Yurei et les secrets du lycée." },
    route_pilier: { nom: "Pilier du Groupe", desc: "Tu soudes la bande et privilégies la confiance et les liens." },
    route_double: { nom: "Agent Double", desc: "Tu gardes tes cartes cachées et joues sur plusieurs tableaux." },
    route_solitaire: { nom: "Loup Solitaire", desc: "Tu observes dans l'ombre, en décalage avec le reste du groupe." },
    route_chaos: { nom: "Meneur de Crise", desc: "Tu navigues au cœur des scandales et des retournements." }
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