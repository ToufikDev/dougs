export const DATA_SET = [
  // ✅ Sacha - CAS VALIDE (15 mouvements, tout colle)
  {
    name: "Sacha",
    balance_points: [
      { date: "2025-01-15T23:59:00Z", balance: 550.00 },
      { date: "2025-01-20T23:59:00Z", balance: 1100.00 },
      { date: "2025-01-25T23:59:00Z", balance: 900.00 },
      { date: "2025-01-31T23:59:00Z", balance: 1450.00 }
    ],
    movements: [
      { provider_name: "Pokeshop Bourg Palette", provider_id: 1, date: "2025-01-15T10:00:00Z", label: "10 Pokéballs", amount: -200.00 },
      { provider_name: "Arène Bourg Palette", provider_id: 2, date: "2025-01-15T18:00:00Z", label: "Badge Roche +750₽", amount: +750.00 },
      { provider_name: "Centre Pokémon", provider_id: 3, date: "2025-01-16T09:00:00Z", label: "Soins Pikachu", amount: -50.00 },
      { provider_name: "Route 1", provider_id: 4, date: "2025-01-16T16:00:00Z", label: "Chenipan capturé +100₽", amount: +100.00 },
      { provider_name: "Dresseur Route 1", provider_id: 5, date: "2025-01-17T15:00:00Z", label: "Duel gagné +200₽", amount: +200.00 },
      { provider_name: "Pokeshop", provider_id: 6, date: "2025-01-18T12:00:00Z", label: "5 Potions", amount: -150.00 },
      { provider_name: "Arène Carmin", provider_id: 7, date: "2025-01-19T17:00:00Z", label: "Défaite Ondine -100₽", amount: -100.00 },
      { provider_name: "Tournoi Junior", provider_id: 8, date: "2025-01-20T13:00:00Z", label: "2e place +400₽", amount: +400.00 },
      { provider_name: "Centre Pokémon", provider_id: 9, date: "2025-01-21T10:00:00Z", label: "Soins Évoli", amount: -75.00 },
      { provider_name: "Route 2", provider_id: 10, date: "2025-01-22T14:00:00Z", label: "Abandon sauvage +50₽", amount: +50.00 },
      { provider_name: "Pokeshop", provider_id: 11, date: "2025-01-23T11:00:00Z", label: "3 Super Balls", amount: -120.00 },
      { provider_name: "Dresseur errant", provider_id: 12, date: "2025-01-24T16:00:00Z", label: "Duel +150₽", amount: +150.00 },
      { provider_name: "Safari Zone", provider_id: 13, date: "2025-01-25T12:00:00Z", label: "Entrée safari", amount: -200.00 },
      { provider_name: "Ligue Junior", provider_id: 14, date: "2025-01-28T20:00:00Z", label: "Qualif +500₽", amount: +500.00 },
      { provider_name: "Pokeshop", provider_id: 15, date: "2025-01-30T09:00:00Z", label: "Hyper Potion x2", amount: -250.00 }
    ]
  },

  // ❌ Ondine - DUPLICATEMOVEMENTS (16 mouvements, 2x même Pokeshop)
  {
    name: "Ondine",
    balance_points: [
      { date: "2025-01-15T23:59:00Z", balance: 1200.00 },
      { date: "2025-01-22T23:59:00Z", balance: 1800.00 },
      { date: "2025-01-28T23:59:00Z", balance: 2200.00 }
    ],
    movements: [
      { provider_name: "Gym Écorcia", provider_id: 1, date: "2025-01-15T09:00:00Z", label: "Cachet leader", amount: +1000.00 },
      { provider_name: "Pokeshop Eau", provider_id: 2, date: "2025-01-15T14:00:00Z", label: "6 Plongedives", amount: -300.00 },
      { provider_name: "Dresseur plage", provider_id: 3, date: "2025-01-16T16:00:00Z", label: "Duel +250₽", amount: +250.00 },
      { provider_name: "Pokeshop", provider_id: 4, date: "2025-01-17T14:30:00Z", label: "Pokeshop -89.50₽", amount: -89.50 },
      { provider_name: "Pokeshop", provider_id: 5, date: "2025-01-17T14:30:00Z", label: "Pokeshop -89.50₽", amount: -89.50 }, // DUPLICATA
      { provider_name: "Aquarium", provider_id: 6, date: "2025-01-18T11:00:00Z", label: "Poisson magique +400₽", amount: +400.00 },
      { provider_name: "Tournoi aqua", provider_id: 7, date: "2025-01-19T15:00:00Z", label: "1er +600₽", amount: +600.00 },
      { provider_name: "Centre Eau", provider_id: 8, date: "2025-01-20T10:00:00Z", label: "Traitement Stari", amount: -100.00 },
      { provider_name: "Marché appâts", provider_id: 9, date: "2025-01-21T13:00:00Z", label: "Appâts Hyper", amount: -200.00 },
      { provider_name: "Défi Sacha", provider_id: 10, date: "2025-01-22T17:00:00Z", label: "Victoire -200₽", amount: -200.00 },
      { provider_name: "Ligue Eau", provider_id: 11, date: "2025-01-24T20:00:00Z", label: "Badge +800₽", amount: +800.00 },
      { provider_name: "Pokeshop", provider_id: 12, date: "2025-01-25T12:00:00Z", label: "5 Hyper Potions", amount: -450.00 },
      { provider_name: "Sponsor", provider_id: 13, date: "2025-01-26T09:00:00Z", label: "Pub TV +500₽", amount: +500.00 },
      { provider_name: "Dresseur fée", provider_id: 14, date: "2025-01-27T14:00:00Z", label: "Défaite -150₽", amount: -150.00 },
      { provider_name: "Centre Pokémon", provider_id: 15, date: "2025-01-28T08:00:00Z", label: "Soins équipe", amount: -75.00 },
      { provider_name: "Tournoi", provider_id: 16, date: "2025-01-29T18:00:00Z", label: "3e place +300₽", amount: +300.00 }
    ]
  },

  // ❌ Pierre - INCONSISTENTDATES (balance AVANT 1er mouvement) + 14 mouvements
  {
    name: "Pierre",
    balance_points: [
      { date: "2025-01-14T23:59:00Z", balance: 800.00 }, // ❌ AVANT 1er mouvement
      { date: "2025-01-21T23:59:00Z", balance: 1500.00 },
      { date: "2025-01-30T23:59:00Z", balance: 1800.00 }
    ],
    movements: [
      { provider_name: "Tournoi", provider_id: 1, date: "2025-01-12T23:59:00Z", label: "1er place +800", amount: +800.00 },
      { provider_name: "Gym Argenta", provider_id: 1, date: "2025-01-15T08:00:00Z", label: "Salaire leader", amount: +700.00 },
      { provider_name: "Carrière", provider_id: 2, date: "2025-01-15T13:00:00Z", label: "Pierre lune x2", amount: -250.00 },
      { provider_name: "Dresseur herbe", provider_id: 3, date: "2025-01-16T11:00:00Z", label: "Victoire Onix +300₽", amount: +300.00 },
      { provider_name: "Centre Roche", provider_id: 4, date: "2025-01-17T10:00:00Z", label: "Pansement Racaillou", amount: -80.00 },
      { provider_name: "Mine Pokémon", provider_id: 5, date: "2025-01-18T15:00:00Z", label: "Fragment évolution", amount: +450.00 },
      { provider_name: "Marché fossiles", provider_id: 6, date: "2025-01-19T14:00:00Z", label: "Fossile Kabuto", amount: -600.00 },
      { provider_name: "Défi Sacha", provider_id: 7, date: "2025-01-20T16:00:00Z", label: "Défaite Pikachu -150₽", amount: -150.00 },
      { provider_name: "Tournoi Roche", provider_id: 8, date: "2025-01-21T18:00:00Z", label: "Champion +900₽", amount: +900.00 },
      { provider_name: "Pokeshop", provider_id: 9, date: "2025-01-22T12:00:00Z", label: "Repousse x10", amount: -200.00 },
      { provider_name: "Dresseur vol", provider_id: 10, date: "2025-01-24T13:00:00Z", label: "Perte Aéropique -250₽", amount: -250.00 },
      { provider_name: "Labo fossiles", provider_id: 11, date: "2025-01-26T10:00:00Z", label: "Réanimation gratuite", amount: 0.00 },
      { provider_name: "Restaurant", provider_id: 12, date: "2025-01-27T19:00:00Z", label: "Dîner 4 pers.", amount: -350.00 },
      { provider_name: "Ligue Roche", provider_id: 13, date: "2025-01-29T20:00:00Z", label: "Qualif +400₽", amount: +400.00 },
      { provider_name: "Pokeshop", provider_id: 14, date: "2025-01-30T11:00:00Z", label: "Roches x5", amount: -150.00 }
    ]
  },

  // ❌ Régis - INCONSISTENTDATES (mouvements APRÈS dernière balance) + 15 mouvements
  {
    name: "Régis",
    balance_points: [
      { date: "2025-01-20T23:59:00Z", balance: 3000.00 },
      { date: "2025-01-25T23:59:00Z", balance: 4500.00 }
      // ❌ Pas de balance après 25/01 mais mouvements jusqu'au 31/01
    ],
    movements: [
      { provider_name: "Héritage Oak", provider_id: 1, date: "2025-01-15T09:00:00Z", label: "Prime +3000₽", amount: +3000.00 },
      { provider_name: "Pokeshop Élite", provider_id: 2, date: "2025-01-15T15:00:00Z", label: "Master Ball", amount: -1200.00 },
      { provider_name: "Arène élite", provider_id: 3, date: "2025-01-16T17:00:00Z", label: "Badge +800₽", amount: +800.00 },
      { provider_name: "Centre recherche", provider_id: 4, date: "2025-01-17T11:00:00Z", label: "Analyse Mew", amount: -900.00 },
      { provider_name: "Tournoi Oak", provider_id: 5, date: "2025-01-18T20:00:00Z", label: "1er +1500₽", amount: +1500.00 },
      { provider_name: "Sponsor TV", provider_id: 6, date: "2025-01-19T14:00:00Z", label: "Interview +700₽", amount: +700.00 },
      { provider_name: "Chasse Mewtwo", provider_id: 7, date: "2025-01-20T22:00:00Z", label: "Équipement", amount: -800.00 },
      { provider_name: "Défi Sacha", provider_id: 8, date: "2025-01-21T16:00:00Z", label: "Victoire +250₽", amount: +250.00 },
      { provider_name: "Labo privé", provider_id: 9, date: "2025-01-22T10:00:00Z", label: "Clone Pokémon", amount: -2000.00 },
      { provider_name: "Ligue Junior", provider_id: 10, date: "2025-01-23T19:00:00Z", label: "Demi +900₽", amount: +900.00 },
      { provider_name: "Casino", provider_id: 11, date: "2025-01-24T23:00:00Z", label: "Jackpot +1200₽", amount: +1200.00 },
      { provider_name: "Traître", provider_id: 12, date: "2025-01-26T18:00:00Z", label: "Amende -500₽", amount: -500.00 },
      { provider_name: "Vente privé", provider_id: 13, date: "2025-01-27T12:00:00Z", label: "Dracaufeu +1500₽", amount: +1500.00 },
      { provider_name: "Hôtel 5*", provider_id: 14, date: "2025-01-28T21:00:00Z", label: "Suite luxe", amount: -700.00 },
      { provider_name: "Fan club", provider_id: 15, date: "2025-01-31T15:00:00Z", label: "Dons +400₽", amount: +400.00 } // ❌ APRÈS dernière balance
    ]
  },
  // ❌ Manon - BALANCEMISMATCH (3200 vs 1850) + 14 mouvements
  {
    name: "Manon",
    balance_points: [
      { date: "2025-01-15T23:59:00Z", balance: 1850.00 }, // ❌ Ne colle PAS avec +3200
      { date: "2025-01-31T23:59:00Z", balance: 2716.05 }
    ],
    movements: [
      { provider_name: "Tournoi Kanto", provider_id: 1, date: "2025-01-15T10:00:00Z", label: "Salaire 3200₽", amount: +3200.00 },
      { provider_name: "Pokeshop", provider_id: 2, date: "2025-01-17T14:00:00Z", label: "Pokeshop", amount: -89.50 },
      { provider_name: "Freelance Pokémon", provider_id: 3, date: "2025-01-22T09:00:00Z", label: "Mission +650.75₽", amount: +650.75 },
      { provider_name: "Pokeshop", provider_id: 4, date: "2025-01-27T11:00:00Z", label: "Orange", amount: -45.20 },
      { provider_name: "Prime dresseur", provider_id: 5, date: "2025-01-29T16:00:00Z", label: "Bonus +200₽", amount: +200.00 },
      { provider_name: "Centre", provider_id: 6, date: "2025-01-16T10:00:00Z", label: "Soins", amount: -50.00 },
      { provider_name: "Dresseur", provider_id: 7, date: "2025-01-18T15:00:00Z", label: "Duel +150₽", amount: +150.00 },
      { provider_name: "Pokeshop", provider_id: 8, date: "2025-01-20T12:00:00Z", label: "Potions x3", amount: -120.00 },
      { provider_name: "Arène", provider_id: 9, date: "2025-01-23T17:00:00Z", label: "Badge +500₽", amount: +500.00 },
      { provider_name: "Route 4", provider_id: 10, date: "2025-01-25T14:00:00Z", label: "Pokémon +80₽", amount: +80.00 },
      { provider_name: "Tournoi", provider_id: 11, date: "2025-01-26T13:00:00Z", label: "2e +300₽", amount: +300.00 },
      { provider_name: "Centre", provider_id: 12, date: "2025-01-28T09:00:00Z", label: "Réanimation", amount: -100.00 },
      { provider_name: "Pokeshop", provider_id: 13, date: "2025-01-30T11:00:00Z", label: "Balls x5", amount: -150.00 },
      { provider_name: "Ligue", provider_id: 14, date: "2025-01-31T19:00:00Z", label: "Qualif +400₽", amount: +400.00 }
    ]
  },

  // ❌ Flora - DOUBLONS ID + BALANCEMISMATCH + 13 mouvements
  {
    name: "Flora",
    balance_points: [
      { date: "2025-01-15T23:59:00Z", balance: 500.00 },
      { date: "2025-01-22T23:59:00Z", balance: 1200.00 } // Ne colle pas parfaitement
    ],
    movements: [
      { provider_name: "Arène Herbe", provider_id: 1, date: "2025-01-15T10:00:00Z", label: "Victoire +800₽", amount: +800.00 },
      { provider_name: "Pokeshop", provider_id: 1, date: "2025-01-17T14:00:00Z", label: "Potions", amount: -100.00 }, // ❌ MÊME ID
      { provider_name: "Dresseur", provider_id: 2, date: "2025-01-18T15:00:00Z", label: "Duel +200₽", amount: +200.00 },
      { provider_name: "Centre", provider_id: 3, date: "2025-01-19T09:00:00Z", label: "Soins Bulbizarre", amount: -60.00 },
      { provider_name: "Route 5", provider_id: 4, date: "2025-01-20T13:00:00Z", label: "Chétignon +120₽", amount: +120.00 },
      { provider_name: "Pokeshop", provider_id: 5, date: "2025-01-21T11:00:00Z", label: "Engrais x3", amount: -180.00 },
      { provider_name: "Tournoi Herbe", provider_id: 6, date: "2025-01-22T16:00:00Z", label: "1er +600₽", amount: +600.00 },
      { provider_name: "Défi Pierre", provider_id: 7, date: "2025-01-23T14:00:00Z", label: "Victoire Onix +250₽", amount: +250.00 },
      { provider_name: "Centre", provider_id: 8, date: "2025-01-24T10:00:00Z", label: "Soins équipe", amount: -90.00 },
      { provider_name: "Marché graines", provider_id: 9, date: "2025-01-25T12:00:00Z", label: "Graines rares", amount: -300.00 },
      { provider_name: "Dresseur feu", provider_id: 10, date: "2025-01-26T17:00:00Z", label: "Défaite -150₽", amount: -150.00 },
      { provider_name: "Ligue Herbe", provider_id: 11, date: "2025-01-28T20:00:00Z", label: "Qualif +400₽", amount: +400.00 },
      { provider_name: "Pokeshop", provider_id: 12, date: "2025-01-30T15:00:00Z", label: "Super Potions", amount: -220.00 }
    ]
  }
];
