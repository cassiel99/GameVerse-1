export interface Game {
  id: string;
  title: string;
  steamUrl: string;
  rating: number;
  description: string;
  longDescription: string;
  tags: string[];
  imageUrl: string;
  screenshots: string[];
  features: string[];
  systemRequirements: {
    minimum: string[];
    recommended: string[];
  };
  releaseDate: string;
  developer: string;
  publisher: string;
  price: string;
}

export const GAMES: Game[] = [
  {
    id: "war-thunder",
    title: "War Thunder",
    steamUrl: "https://store.steampowered.com/app/236390/War_Thunder/",
    rating: 8.5,
    description: "Comprehensive free-to-play MMO military game featuring realistic combat across air, land, and sea with over 2,500 vehicles from early 20th century to modern combat units.",
    longDescription: "War Thunder is a comprehensive free-to-play, cross-platform MMO military game featuring realistic combat across air, land, and sea. The game covers military vehicles from the early 20th century to modern combat units, with over 2,500 available vehicles. Players can choose from tanks, planes, helicopters, and warships in historically-inspired combat scenarios spanning from WWI-era vehicles to modern military hardware.",
    tags: ["Free-to-Play", "MMO", "Combat", "Military", "Simulation", "Multiplayer", "Tanks", "Aircraft"],
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/236390/header.jpg",
    screenshots: [
      "/src/assets/screenshots/war-thunder-1.jpg",
      "/src/assets/screenshots/war-thunder-2.jpg",
      "/src/assets/screenshots/war-thunder-3.jpeg",
      "/src/assets/screenshots/war-thunder-4.png"
    ],
    features: [
      "2,500+ vehicles including aircraft, helicopters, ground vehicles, and naval vessels",
      "Historical accuracy with vehicles based on real-world specifications",
      "Combined battles with tanks, aircraft, and ships fighting together",
      "140+ maps representing major historical battle theaters",
      "Cross-platform gameplay between PC, PlayStation, and Xbox",
      "Free-to-play with no subscription fees required"
    ],
    systemRequirements: {
      minimum: [
        "OS: Windows 10",
        "Processor: Dual-Core 2.2 GHz",
        "Memory: 4 GB RAM",
        "Graphics: DirectX 11 compatible",
        "DirectX: Version 11",
        "Storage: 17 GB available space"
      ],
      recommended: [
        "OS: Windows 11",
        "Processor: Intel i5/AMD Ryzen 5 3600+",
        "Memory: 16 GB RAM",
        "Graphics: GTX 1060/RX 570+",
        "DirectX: Version 12",
        "Storage: 95 GB available space"
      ]
    },
    releaseDate: "August 15, 2013",
    developer: "Gaijin Entertainment",
    publisher: "Gaijin Entertainment",
    price: "Free to Play"
  },
  {
    id: "the-messenger",
    title: "The Messenger",
    steamUrl: "https://store.steampowered.com/app/764790/The_Messenger/",
    rating: 9.3,
    description: "Epic 2D action platformer that evolves into a time-traveling Metroidvania adventure. Features dynamic gameplay with stunning 8-bit and 16-bit visuals as you journey through past and future.",
    longDescription: "As a demon army besieges his village, a young ninja ventures through a cursed world, to deliver a scroll paramount to his clan's survival. What begins as a classic action platformer soon unravels into an expansive time-traveling adventure full of thrills, surprises, and humor. The game begins as a linear adventure featuring elements of time travel, with the audio and visuals changing from an 8-bit style to 16-bit to represent the ninja's journey from the past to the future.",
    tags: ["Indie", "Platformer", "Metroidvania", "Pixel Art", "Time Travel", "Ninja", "Adventure", "Retro"],
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/764790/header.jpg",
    screenshots: [
      "/src/assets/screenshots/the-messenger-1.png",
      "/src/assets/screenshots/the-messenger-2.png",
      "/src/assets/screenshots/the-messenger-3.jpg",
      "/src/assets/screenshots/the-messenger-4.jpg"
    ],
    features: [
      "Dynamic, acrobatic gameplay and ultra tight controls",
      "Character upgrades, new abilities, hidden levels, and branching paths",
      "8-bit and 16-bit sprites, animations, and backgrounds",
      "Time travel mechanics changing visual and audio styles",
      "Linear platformer that becomes Metroidvania in second half",
      "Humorous dialogue and engaging story"
    ],
    systemRequirements: {
      minimum: [
        "OS: Windows 7",
        "Processor: Intel Core2 Duo E6320 or equivalent",
        "Memory: 2 GB RAM",
        "Graphics: DirectX 9 compatible",
        "DirectX: Version 9.0c",
        "Storage: 2 GB available space"
      ],
      recommended: [
        "OS: Windows 10",
        "Processor: Intel Core i3 or equivalent",
        "Memory: 4 GB RAM",
        "Graphics: DirectX 11 compatible",
        "DirectX: Version 11",
        "Storage: 2 GB available space"
      ]
    },
    releaseDate: "August 30, 2018",
    developer: "Sabotage Studio",
    publisher: "Devolver Digital",
    price: "$19.99"
  },
  {
    id: "supervive",
    title: "SUPERVIVE",
    steamUrl: "https://store.steampowered.com/app/1283700/SUPERVIVE/",
    rating: 8.8,
    description: "Fast-paced action battle royale with 20+ unique hunters and endless playstyles. Features theorycraft builds, gamebreaking loadouts, and multi-squad teamfights in the sky.",
    longDescription: "THE ACTION BATTLE ROYALE WITH ENDLESS PLAYSTYLES. Slam into all-out, multi-squad teamfights in this lethal, fast-paced brawl in the sky. Unlock gear, theorycraft builds, and bring your gamebreaking loadout into every match. From a studio of veteran devs that have built some of the biggest PvP games in the world and will be evolving SUPERVIVE for years to come.",
    tags: ["Battle Royale", "Action", "Multiplayer", "PvP", "Fast-Paced", "Competitive", "Shooter", "Team-Based"],
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/1283700/header.jpg",
    screenshots: [
      "/client/src/assets/screenshots/supervive-1.jpg",
      "/client/src/assets/screenshots/supervive-2.jpg",
      "/client/src/assets/screenshots/supervive-3.avif",
      "/client/src/assets/screenshots/supervive-4.jpg"
    ],
    features: [
      "20+ storm-chasing Hunters with unique abilities",
      "Playstyle-altering Relics and gamebreaking builds",
      "Multiple game modes: trios BR, arena 4v4, and custom lobbies",
      "No pay-for-power monetization model",
      "Multi-squad teamfights in aerial combat",
      "Custom game lobbies for private tournaments"
    ],
    systemRequirements: {
      minimum: [
        "OS: Windows 10 64-bit",
        "Processor: Intel i5-6500 / AMD Ryzen 5 1600",
        "Memory: 8 GB RAM",
        "Graphics: GTX 1060 / RX 580",
        "DirectX: Version 12",
        "Storage: 15 GB available space"
      ],
      recommended: [
        "OS: Windows 11 64-bit",
        "Processor: Intel i7-8700K / AMD Ryzen 7 2700X",
        "Memory: 16 GB RAM",
        "Graphics: GTX 1070 / RX 6600 XT",
        "DirectX: Version 12",
        "Storage: 15 GB available space (SSD recommended)"
      ]
    },
    releaseDate: "November 20, 2024",
    developer: "Theorycraft Games",
    publisher: "Theorycraft Games",
    price: "Free to Play"
  },
  {
    id: "stronghold-crusader",
    title: "Stronghold Crusader Definitive Edition",
    steamUrl: "https://store.steampowered.com/app/3024040/Stronghold_Crusader_Definitive_Edition/",
    rating: 8.1,
    description: "Classic real-time strategy game featuring medieval castle building and siege warfare set during the Crusades. Enhanced graphics and modern compatibility in the Definitive Edition.",
    longDescription: "Journey to distant Arabian lands renowned for brave warriors and fearsome weaponry in Stronghold Crusader HD. The highly anticipated sequel to the best-selling Stronghold, Crusader throws you into historic battles from the Crusades with fiery siege engines, new units, 4 historical campaigns and over 100 unique skirmish missions.",
    tags: ["Strategy", "RTS", "Medieval", "Classic", "Castle Building", "Siege", "Base Building", "Historical"],
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/3024040/header.jpg",
    screenshots: [
      "/src/assets/screenshots/stronghold-crusader-1.jpg",
      "/src/assets/screenshots/stronghold-crusader-2.jpg",
      "/src/assets/screenshots/stronghold-crusader-3.jpg",
      "/src/assets/screenshots/stronghold-crusader-4.jpg"
    ],
    features: [
      "4 historical campaigns covering 50 missions",
      "Over 100 unique skirmish missions",
      "New units including Horse Archers and Fire Throwers",
      "Enhanced graphics and modern compatibility",
      "Castle building and siege warfare mechanics",
      "Economic management and resource gathering"
    ],
    systemRequirements: {
      minimum: [
        "OS: Windows XP/Vista/7/8/10",
        "Processor: 1.4 GHz Processor",
        "Memory: 512 MB RAM",
        "Graphics: 64 MB DirectX compatible",
        "DirectX: Version 9.0",
        "Storage: 1.5 GB available space"
      ],
      recommended: [
        "OS: Windows 10/11",
        "Processor: 2.0 GHz Processor",
        "Memory: 1 GB RAM",
        "Graphics: 128 MB DirectX compatible",
        "DirectX: Version 11",
        "Storage: 2 GB available space"
      ]
    },
    releaseDate: "July 31, 2002 (Original) / 2024 (Definitive Edition)",
    developer: "Firefly Studios",
    publisher: "Firefly Studios",
    price: "$9.99"
  }
];

export const PLAYER_REVIEWS = [
  {
    id: "1",
    gameId: "war-thunder",
    playerName: "MikeTheTank92",
    playerAvatar: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%232563eb'/%3E%3Ctext x='50' y='60' text-anchor='middle' fill='white' font-size='40' font-family='Arial'%3EM%3C/text%3E%3C/svg%3E",
    rating: 9,
    review: "War Thunder is absolutely incredible! The realism is unmatched - you can feel every hit on your tank. With over 2,500 vehicles, there's always something new to master. The graphics are stunning and the physics feel authentic.",
    hoursPlayed: 1247,
    verified: true
  },
  {
    id: "2",
    gameId: "the-messenger",
    playerName: "PixelNinja2024",
    playerAvatar: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%2316a34a'/%3E%3Ctext x='50' y='60' text-anchor='middle' fill='white' font-size='40' font-family='Arial'%3EP%3C/text%3E%3C/svg%3E",
    rating: 10,
    review: "The Messenger blew my mind! It starts as a classic platformer but transforms into an amazing Metroidvania. The time-travel mechanic changing from 8-bit to 16-bit graphics is pure genius. Tight controls and great humor too!",
    hoursPlayed: 42,
    verified: true
  },
  {
    id: "3",
    gameId: "supervive",
    playerName: "BattleRoyaleFan",
    playerAvatar: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%23dc2626'/%3E%3Ctext x='50' y='60' text-anchor='middle' fill='white' font-size='40' font-family='Arial'%3EB%3C/text%3E%3C/svg%3E",
    rating: 9,
    review: "SUPERVIVE is a fresh take on battle royale! The variety of hunters and build customization is incredible. Fast-paced action that keeps you on your toes. Finally, a BR that feels truly innovative and not pay-to-win!",
    hoursPlayed: 156,
    verified: true
  },
  {
    id: "4",
    gameId: "stronghold-crusader",
    playerName: "CastleBuilder",
    playerAvatar: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%23ca8a04'/%3E%3Ctext x='50' y='60' text-anchor='middle' fill='white' font-size='40' font-family='Arial'%3EC%3C/text%3E%3C/svg%3E",
    rating: 8,
    review: "A timeless strategy classic! The Definitive Edition brings modern polish to this masterpiece. Building castles and managing siege warfare never gets old. Perfect balance of economy and military strategy.",
    hoursPlayed: 89,
    verified: true
  },
  {
    id: "5",
    gameId: "general",
    playerName: "GameReviewer2025",
    playerAvatar: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%239333ea'/%3E%3Ctext x='50' y='60' text-anchor='middle' fill='white' font-size='40' font-family='Arial'%3EG%3C/text%3E%3C/svg%3E",
    rating: 10,
    review: "DomenDomen has become my go-to source for Steam game reviews. Their analysis is thorough and honest. They helped me discover some amazing games I would have missed otherwise. Highly recommend following their reviews!",
    hoursPlayed: null,
    verified: false,
    memberSince: "6 months"
  },
  {
    id: "6",
    gameId: "general",
    playerName: "IndieGameLover",
    playerAvatar: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%23059669'/%3E%3Ctext x='50' y='60' text-anchor='middle' fill='white' font-size='40' font-family='Arial'%3EI%3C/text%3E%3C/svg%3E",
    rating: 9,
    review: "Love the variety of games covered here! From massive multiplayer experiences like War Thunder to indie gems like The Messenger. The reviews are detailed and help me make informed purchasing decisions.",
    hoursPlayed: null,
    verified: false,
    memberSince: "1 year"
  }
];
