// ═══════════════════════════════════════════════════════
//  CONFIGURATION HIPTOWN ACCUEIL
//  Modifiez ce fichier pour gérer les entreprises et contacts
// ═══════════════════════════════════════════════════════

const CONFIG = {

  espaceName: "Hiptown",

  // Cases des entreprises clientes : lues dans le portail Hiptown (Firestore, collection « accueil »).
  // Chaque entreprise choisit elle-même d'apparaître, son logo, l'e-mail qui reçoit les visites et
  // son code d'accès, et chaque collaborateur d'apparaître sous sa case (portail > Mon profil).
  // Tous les e-mails (entreprises et case Hiptown) partent par l'outil Apps Script
  // (reservation/Accueil.gs du portail) : aucune adresse n'apparaît dans cette page.
  portail: {
    firestoreUrl: "https://firestore.googleapis.com/v1/projects/erp-hiptown/databases/(default)/documents",
    apiKey:       "AIzaSyAxHXtIFK5xJGIni9pDVdTZ19cryCM7IJw",
    city:         "bordeaux", // ville du portail (identifiant de PORTAIL.cities)
    siteId:       "nabo06",   // NABO06 — Émergence : les entreprises de ce site, et celles ajoutées pour tous les sites
    scriptUrl:    "https://script.google.com/macros/s/AKfycbxQi0MRfoJZ4YVroQfKe3l6mUBKwBZH8fMlMCLQa5YavhnKiZMsn6ULtb4-DHth47GsOw/exec",
  },

  // Case écrite à la main : l'équipe Hiptown, avec ses contacts ci-dessous
  companies: [
    {
      id:       "hiptown",
      name:     "Hiptown",
      featured: true,
      pin:      null,
      logo:     "Logo%20Hiptown%20site.png",
      color:    "#1e1847",
      textColor:"#ffe700",
      initials: "HT",
    },
  ],

  // ── Évènement éphémère : case sous les entreprises + bouton vers un contact de l'équipe ──
  // Pour la retirer après l'évènement : remplacer tout le bloc par « evenement: null, »
  // (ou mettre une date dans « jusquau » : la case disparaît toute seule le lendemain).
  evenement: {
    titre:     "Hiptown X le Wagon",
    sousTitre: "Évènement éphémère",
    quand:     "Le 10/12/2026 à 18h",   // date et heure affichées dans la case ; null = rien
    bouton:    "Je viens pour l'évènement",
    // Logo du partenaire (fichier à côté de index.html, ex. "Logo_le_wagon.png") ; null = nom écrit
    logo:      "Logo_le_wagon.png",
    nom:       "le Wagon",
    // Image du wagon qui roule (ex. le wagon du logo, détouré) ; null = wagon dessiné
    wagon:     "Wagon_le_wagon.png",   // le wagon du logo, en rouge sur fond transparent
    // Mise en page : "a" logos + wagon sur un rail dans la case,
    //                "b" logos + wagon qui traverse tout l'écran de temps en temps,
    //                "c" case coupée en deux couleurs + wagon qui roule en bas de l'écran
    disposition: "c",
    // Séparation avec les entreprises : "encadre" (cadre autour de l'évènement),
    //   "ligne" (trait avec l'intitulé au milieu), "bandeau" (bande d'un bord à l'autre) ; null = aucune
    separation: "encadre",
    intitule:   "Évènement du moment",
    contactId: "come",   // contact de l'équipe ci-dessous (Côme) : Prévenir de mon arrivée ou Appeler
    jusquau:   "2026-12-10",     // ex. "2026-12-12" (dernier jour affiché, heure de Paris) ; null = jusqu'à retrait
  },

  coworkers: [
    {
      id:          "anne-lise",   // identifiant connu d'Apps Script (ACCUEIL_TEAM_CONTACTS dans Accueil.gs)
      name:        "Anne-Lise Médalin",
      role:        "Manageuse de ville",
      initials:    "ALM",
      avatarBg:    "#1e1847",
      avatarColor: "#ffe700",
      phone:       "+33766876174",
      companyId:   "hiptown",
    },
    {
      id:          "come",
      name:        "Côme Chabridon",
      role:        "Assistant manageur",
      initials:    "CC",
      avatarBg:    "#1e1847",
      avatarColor: "#ffe700",
      phone:       "+33759680315",
      companyId:   "hiptown",
    },
  ],


};
