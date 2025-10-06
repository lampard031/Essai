// Mock data pour le casino TRIPLE 7 Oka

export const mockData = {
  // Informations générales du casino
  casinoInfo: {
    name: "TRIPLE 7",
    location: "Oka, Québec",
    phone: "(450) 479-1257",
    email: "info@triple7casino.ca", 
    address: "473a Rang Ste Philomène, Oka, QC J0N 1E0",
    googleMapsUrl: "https://maps.app.goo.gl/vyW424Y7rv1wbiaU7",
    website: "https://triple7casino.ca",
    socialMedia: {
      instagram: "https://www.instagram.com/triple7scasino/",
      facebook: "https://www.facebook.com/VegasClubCasino"
    }
  },

  // Navigation du menu
  navigation: [
    { id: 'accueil', label: 'Accueil', href: '#hero' },
    { id: 'gagnants', label: 'Gagnants', href: '#winners' },
    { id: 'services', label: 'Services', href: '#services' },
    { id: 'promotions', label: 'Promotions', href: '#promotions' },
    { id: 'contact', label: 'Contact', href: '#contact' }
  ],

  // Gagnants de la semaine (carrousel)
  weeklyWinners: [
    {
      id: 1,
      name: "Marie L.",
      amount: 8500,
      game: "Machine à sous Triple 7",
      date: "2025-08-15",
      photo: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Jean-Claude R.",
      amount: 12000,
      game: "Poker Texas Hold'em",
      date: "2025-08-14",
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Sylvie M.",
      amount: 5200,
      game: "Blackjack",
      date: "2025-08-13",
      photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face"
    },
    {
      id: 4,
      name: "Robert B.",
      amount: 15500,
      game: "Machine Progressive",
      date: "2025-08-12",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face"
    },
    {
      id: 5,
      name: "Linda D.",
      amount: 7800,
      game: "Roulette Française",
      date: "2025-08-11",
      photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face"
    }
  ],

  // Services du casino
  services: [
    {
      id: 1,
      title: "Machines à Sous",
      description: "Plus de 300 machines à sous modernes avec jackpots progressifs",
      icon: "Gamepad2",
      features: ["Machines progressives", "Nouveautés régulières", "Différents thèmes", "Mise de 0.01$ à 25$"],
      image: "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=400&h=250&fit=crop"
    },
    {
      id: 2,
      title: "Tables de Jeu",
      description: "Poker, Blackjack, Roulette et autres jeux de table classiques",
      icon: "Spade",
      features: ["Poker Texas Hold'em", "Blackjack", "Roulette française", "Baccarat"],
      image: "https://images.unsplash.com/photo-1541490554-bc6767ba0db7?w=400&h=250&fit=crop"
    },
    {
      id: 3,
      title: "Restaurant",
      description: "Menu gastronomique et promotions spéciales toute la semaine",
      icon: "Utensils",
      features: ["Lunch gratuit vendredi", "Homard 22$ jeudi", "AYCE 25$ mardi", "Vin 50% off"],
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=250&fit=crop"
    },
    {
      id: 4,
      title: "Bar & Spectacles",
      description: "Ambiance festive avec spectacles en direct et cocktails signature",
      icon: "Music",
      features: ["Spectacles live", "DJ weekends", "Cocktails signature", "Happy hour"],
      image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400&h=250&fit=crop"
    },
    {
      id: 5,
      title: "Événements Privés",
      description: "Salles privées pour vos célébrations et événements corporatifs",
      icon: "Calendar",
      features: ["Salles privées", "Forfaits groupe", "Événements corporatifs", "Anniversaires"],
      image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=400&h=250&fit=crop"
    },
    {
      id: 6,
      title: "Programme VIP",
      description: "Avantages exclusifs pour nos membres privilégiés",
      icon: "Crown",
      features: ["Points fidélité", "Bonus exclusifs", "Invitations spéciales", "Service personnalisé"],
      image: "https://images.unsplash.com/photo-1549057446-9f5c6ac91a04?w=400&h=250&fit=crop"
    }
  ],

  // Promotions actuelles
  promotions: [
    {
      id: 1,
      title: "Fall into Freeplay",
      subtitle: "20 000$ à gagner",
      description: "Du lundi au vendredi, 4 gagnants tirés chaque jour à 13h, 15h, 17h et 19h. Tous les gagnants reçoivent 100$ en crédits-jeu gratuits.",
      period: "1er septembre au 7 novembre",
      amount: "20 000$",
      type: "freeplay"
    },
    {
      id: 2,
      title: "Winning Wednesday",
      subtitle: "Pour joueurs 50+",
      description: "Chaque mercredi, participez à nos tirages exclusifs et profitez d'avantages spéciaux réservés à nos membres expérimentés.",
      type: "special",
      ageRestriction: "50+"
    },
    {
      id: 3,
      title: "Treasure Chest Sunday",
      subtitle: "25 000$ chaque dimanche",
      description: "Tous les dimanches de 11h à 19h, à toutes les deux heures, un gagnant chanceux sera sélectionné pour jouer au Coffre au Trésor.",
      amount: "25 000$",
      type: "treasure"
    }
  ],

  // Heures d'ouverture
  openingHours: {
    lundi: "10h00 - 3h00",
    mardi: "10h00 - 3h00",
    mercredi: "10h00 - 3h00",
    jeudi: "10h00 - 3h00",
    vendredi: "10h00 - 4h00",
    samedi: "10h00 - 4h00",
    dimanche: "10h00 - 3h00"
  }
};