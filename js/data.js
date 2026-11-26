/* ==========================================================================
   Mock Steam Game Catalog Data (Prices in THB)
   ========================================================================== */

const STEAM_GAMES = [
  {
    id: 'cyber-drift-2099',
    title: 'Cyber Drift 2099',
    price: 1790,
    discount: 40,
    dealLabel: 'WEEKEND DEAL',
    dealEnds: 'Offer ends Nov 30 @ 1:00am',
    statusLabel: 'Now Available',
    tags: ['Cyberpunk', 'Open World', 'Action', 'Sci-Fi'],
    genres: ['Action', 'RPG', 'Sci-Fi', 'Open World'],
    platforms: ['win', 'mac'],
    reviewSummary: 'Very Positive',
    reviewCount: '48,920',
    releaseDate: '14 Oct, 2026',
    developer: 'Neon Pulse Studios',
    description:
      'Tear through rain-drenched megacities in a high-octane open-world action RPG. Customize neural implants, tune street machines, and dismantle corporate syndicates across Neo-Kowloon.',
    coverImage: 'assets/images/cyber-drift.jpg',
    screenshots: [
      'assets/images/cyber-drift.jpg',
      'assets/images/shadow-syndicate.jpg',
      'assets/images/starbound-odyssey.jpg',
      'assets/images/iron-vanguard.jpg'
    ],
    categories: ['featured', 'special', 'trending', 'topSeller']
  },
  {
    id: 'ashen-crown',
    title: 'Elden Vale: Ashen Crown',
    price: 1990,
    discount: 0,
    dealLabel: '',
    dealEnds: '',
    statusLabel: 'Top Seller',
    tags: ['Dark Fantasy', 'RPG', 'Souls-like', 'Action'],
    genres: ['Action', 'RPG', 'Open World'],
    platforms: ['win'],
    reviewSummary: 'Overwhelmingly Positive',
    reviewCount: '92,410',
    releaseDate: '22 Sep, 2026',
    developer: 'Ironspire Interactive',
    description:
      'Rise beneath a fractured golden eclipse and reclaim the Ashen Crown. Master deliberate swordplay, uncover forgotten gothic cathedrals, and confront towering demigods alone or in co-op.',
    coverImage: 'assets/images/ashen-crown.jpg',
    screenshots: [
      'assets/images/ashen-crown.jpg',
      'assets/images/hollow-deep.jpg',
      'assets/images/pixel-forge.jpg',
      'assets/images/iron-vanguard.jpg'
    ],
    categories: ['featured', 'trending', 'topSeller']
  },
  {
    id: 'starbound-odyssey',
    title: 'Starbound Odyssey',
    price: 1490,
    discount: 50,
    dealLabel: 'MIDWEEK MADNESS',
    dealEnds: 'Offer ends Nov 28 @ 12:00am',
    statusLabel: 'Now Available',
    tags: ['Space', 'Sci-Fi', 'Exploration', 'Open World'],
    genres: ['Sci-Fi', 'Open World', 'RPG'],
    platforms: ['win', 'mac', 'linux'],
    reviewSummary: 'Very Positive',
    reviewCount: '31,150',
    releaseDate: '08 Aug, 2026',
    developer: 'Celestial Drift Labs',
    description:
      'Chart an uncharted frontier of ringed gas giants, derelict cruisers, and living nebulae. Build your starship crew, trade across orbital stations, and unravel the signal at the galaxy rim.',
    coverImage: 'assets/images/starbound-odyssey.jpg',
    screenshots: [
      'assets/images/starbound-odyssey.jpg',
      'assets/images/cyber-drift.jpg',
      'assets/images/verdant-realms.jpg',
      'assets/images/hollow-deep.jpg'
    ],
    categories: ['featured', 'special', 'topSeller']
  },
  {
    id: 'verdant-realms',
    title: 'Verdant Realms',
    price: 890,
    discount: 25,
    dealLabel: 'WEEKEND DEAL',
    dealEnds: 'Offer ends Nov 30 @ 1:00am',
    statusLabel: 'Now Available',
    tags: ['Co-op', 'Adventure', 'Open World', 'Indie'],
    genres: ['Co-op', 'Open World', 'Indie'],
    platforms: ['win', 'mac', 'linux'],
    reviewSummary: 'Overwhelmingly Positive',
    reviewCount: '64,300',
    releaseDate: '03 Nov, 2026',
    developer: 'Skybridge Collective',
    description:
      'Glide between sunlit floating islands with up to 4 friends. Craft airships, restore ancient stone aqueducts, and discover serene sanctuaries hidden above the clouds.',
    coverImage: 'assets/images/verdant-realms.jpg',
    screenshots: [
      'assets/images/verdant-realms.jpg',
      'assets/images/pixel-forge.jpg',
      'assets/images/starbound-odyssey.jpg',
      'assets/images/ashen-crown.jpg'
    ],
    categories: ['featured', 'special', 'trending', 'topSeller']
  },
  {
    id: 'hollow-deep',
    title: 'Hollow Deep',
    price: 650,
    discount: 60,
    dealLabel: 'DAILY DEAL',
    dealEnds: 'Offer ends in 18:42:10',
    statusLabel: 'Now Available',
    tags: ['Horror', 'Survival', 'Atmospheric', 'Indie'],
    genres: ['Horror', 'Indie', 'Sci-Fi'],
    platforms: ['win', 'linux'],
    reviewSummary: 'Very Positive',
    reviewCount: '19,840',
    releaseDate: '19 Oct, 2025',
    developer: 'Abyssal Frame',
    description:
      'Descend 4,000 meters beneath the Pacific shelf in a failing diving rig. Manage oxygen, decode bioluminescent ruins, and survive whatever listens in the crushing dark.',
    coverImage: 'assets/images/hollow-deep.jpg',
    screenshots: [
      'assets/images/hollow-deep.jpg',
      'assets/images/shadow-syndicate.jpg',
      'assets/images/ashen-crown.jpg',
      'assets/images/starbound-odyssey.jpg'
    ],
    categories: ['special', 'trending']
  },
  {
    id: 'iron-vanguard',
    title: 'Iron Vanguard: Frontline',
    price: 1290,
    discount: 35,
    dealLabel: 'SPECIAL PROMOTION',
    dealEnds: 'Offer ends Dec 2',
    statusLabel: 'Now Available',
    tags: ['Strategy', 'Mechs', 'Tactical', 'Sci-Fi'],
    genres: ['Strategy', 'Sci-Fi', 'Action'],
    platforms: ['win', 'mac'],
    reviewSummary: 'Very Positive',
    reviewCount: '14,290',
    releaseDate: '11 Jul, 2026',
    developer: 'Bastion Works',
    description:
      'Command a battalion of towering armored walkers across frozen mountain passes. Balance heat management, destructible terrain, and supply convoys in turn-based tactical warfare.',
    coverImage: 'assets/images/iron-vanguard.jpg',
    screenshots: [
      'assets/images/iron-vanguard.jpg',
      'assets/images/cyber-drift.jpg',
      'assets/images/ashen-crown.jpg',
      'assets/images/starbound-odyssey.jpg'
    ],
    categories: ['special', 'topSeller']
  },
  {
    id: 'shadow-syndicate',
    title: 'Shadow Syndicate',
    price: 1190,
    discount: 0,
    dealLabel: '',
    dealEnds: '',
    statusLabel: 'Coming Soon',
    tags: ['Stealth', 'Noir', 'Action', 'Story Rich'],
    genres: ['Action', 'Indie'],
    platforms: ['win'],
    reviewSummary: 'Mostly Positive',
    reviewCount: '4,120',
    releaseDate: '12 Dec, 2026',
    developer: 'Velvet Rain Games',
    description:
      'Slip across rain-slicked rooftops in a 1940s-futuristic metropolis. Use gadgets, disguises, and sharp detective intuition to expose a city-wide conspiracy without leaving a trace.',
    coverImage: 'assets/images/shadow-syndicate.jpg',
    screenshots: [
      'assets/images/shadow-syndicate.jpg',
      'assets/images/cyber-drift.jpg',
      'assets/images/hollow-deep.jpg',
      'assets/images/ashen-crown.jpg'
    ],
    categories: ['trending', 'upcoming']
  },
  {
    id: 'pixel-forge',
    title: 'Pixel Forge: Chronicles',
    price: 369,
    discount: 20,
    dealLabel: 'INDIE SPOTLIGHT',
    dealEnds: 'Offer ends Nov 29',
    statusLabel: 'Now Available',
    tags: ['Indie', 'Roguelike', 'RPG', 'Co-op'],
    genres: ['Indie', 'RPG', 'Co-op'],
    platforms: ['win', 'mac', 'linux'],
    reviewSummary: 'Overwhelmingly Positive',
    reviewCount: '27,640',
    releaseDate: '02 Nov, 2026',
    developer: 'Emberlight Studio',
    description:
      'Forge enchanted weapons by the campfire before diving into ever-shifting crystal caverns. Fast, deeply replayable roguelike action with local and online co-op.',
    coverImage: 'assets/images/pixel-forge.jpg',
    screenshots: [
      'assets/images/pixel-forge.jpg',
      'assets/images/verdant-realms.jpg',
      'assets/images/ashen-crown.jpg',
      'assets/images/hollow-deep.jpg'
    ],
    categories: ['special', 'trending', 'topSeller']
  },
  {
    id: 'eclipse-protocol',
    title: 'Eclipse Protocol',
    price: 0,
    discount: 0,
    dealLabel: '',
    dealEnds: '',
    statusLabel: 'Free to Play',
    tags: ['Free to Play', 'Co-op', 'Action', 'Sci-Fi'],
    genres: ['Free to Play', 'Co-op', 'Action', 'Sci-Fi'],
    platforms: ['win', 'linux'],
    reviewSummary: 'Very Positive',
    reviewCount: '112,500',
    releaseDate: '18 May, 2026',
    developer: 'Orbit Nine',
    description:
      'Squad up in fast-paced zero-gravity tactical raids. Earn cosmetics through gameplay, coordinate class synergies, and defend orbital colonies from rogue AI fleets.',
    coverImage: 'assets/images/starbound-odyssey.jpg',
    screenshots: [
      'assets/images/starbound-odyssey.jpg',
      'assets/images/iron-vanguard.jpg',
      'assets/images/cyber-drift.jpg',
      'assets/images/shadow-syndicate.jpg'
    ],
    categories: ['topSeller', 'trending']
  },
  {
    id: 'chronicles-of-aether',
    title: 'Chronicles of Aether',
    price: 1590,
    discount: 0,
    dealLabel: '',
    dealEnds: '',
    statusLabel: 'Coming Jan 2027',
    tags: ['RPG', 'Strategy', 'Open World', 'Fantasy'],
    genres: ['RPG', 'Strategy', 'Open World'],
    platforms: ['win', 'mac'],
    reviewSummary: 'Very Positive',
    reviewCount: 'Pre-Purchase',
    releaseDate: '21 Jan, 2027',
    developer: 'Skybridge Collective',
    description:
      'Lead an expedition across shattered sky kingdoms in an ambitious tactical RPG. Shape political alliances, command airship fleets, and rewrite the fate of Aether.',
    coverImage: 'assets/images/verdant-realms.jpg',
    screenshots: [
      'assets/images/verdant-realms.jpg',
      'assets/images/ashen-crown.jpg',
      'assets/images/pixel-forge.jpg',
      'assets/images/iron-vanguard.jpg'
    ],
    categories: ['upcoming']
  }
];
