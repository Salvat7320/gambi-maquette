/*
  AGENDA DE GAMBI
  ----------------
  Pour ajouter une date : copier un bloc { ... }, le coller dans la liste et changer les valeurs.
  Les dates passées disparaissent toutes seules du site.

  date    : "AAAA-MM-JJTHH:MM" (heure du début)
  type    : "Tout public", "Festival" ou "Scolaire"
  statut  : "dispo", "dernieres" ou "complet"
  billets : lien vers la billetterie ("" = pas encore de lien)

  ⚠️ MAQUETTE : les dates ci-dessous sont fictives (simulation).
*/
window.EVENEMENTS = [
  {
    date: "2026-12-12T15:00",
    titre: "Gambi fête Noël chez les dinosaures",
    lieu: "La Ruche",
    ville: "Charleroi",
    type: "Tout public",
    prix: "Dès 12 €",
    statut: "dernieres",
    billets: ""
  },
  {
    date: "2026-12-20T14:30",
    titre: "Gambi — Le spectacle",
    lieu: "Centre culturel",
    ville: "Mons",
    type: "Tout public",
    prix: "Dès 12 €",
    statut: "dispo",
    billets: ""
  },
  {
    date: "2027-01-16T16:00",
    titre: "Gambi — Le spectacle",
    lieu: "Salle des fêtes",
    ville: "Namur",
    type: "Tout public",
    prix: "Dès 12 €",
    statut: "dispo",
    billets: ""
  },
  {
    date: "2027-01-28T10:00",
    titre: "Séance scolaire : la conférence du professeur Gambi",
    lieu: "Théâtre communal",
    ville: "Tournai",
    type: "Scolaire",
    prix: "Sur réservation",
    statut: "complet",
    billets: ""
  },
  {
    date: "2027-02-14T15:00",
    titre: "Gambi — Spécial vacances de Carnaval",
    lieu: "Centre culturel",
    ville: "La Louvière",
    type: "Tout public",
    prix: "Dès 12 €",
    statut: "dispo",
    billets: ""
  },
  {
    date: "2027-03-06T19:30",
    titre: "Festival du rire",
    lieu: "Grande scène",
    ville: "Liège",
    type: "Festival",
    prix: "Pass festival",
    statut: "dispo",
    billets: ""
  },
  {
    date: "2027-03-27T15:00",
    titre: "Gambi — Le spectacle",
    lieu: "Espace culturel",
    ville: "Bruxelles",
    type: "Tout public",
    prix: "Dès 14 €",
    statut: "dispo",
    billets: ""
  },
  {
    date: "2027-04-17T14:00",
    titre: "Gambi au festival jeune public",
    lieu: "Chapiteau",
    ville: "Ath",
    type: "Festival",
    prix: "Dès 10 €",
    statut: "dispo",
    billets: ""
  }
];
