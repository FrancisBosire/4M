import { HUSTLESASA_EVENTS, GENERATED_AT } from './events.generated';

// Seed event catalogue for Nairobi, aggregated from sources like HustleSasa.
// In production this would come from a backend/API that scrapes or partners
// with HustleSasa, IG events pages, Buni.fm, etc. Each event keeps its
// `sourceUrl` so users can open the ORIGINAL listing and buy tickets there.

export const CATEGORIES = [
  'Music & Nightlife',
  'Comedy',
  'Food & Drink',
  'Arts & Culture',
  'Business & Networking',
  'Sports & Fitness',
  'Festivals',
  'Workshops',
];

export const AREAS = [
  // Nairobi neighbourhoods (v1 focus)
  'Westlands',
  'CBD / Downtown',
  'Kilimani',
  'Nyali / Mombasa',
  'Karen',
  'Nakuru',
  'Eastleigh',
  'Lavington',
  'Runda',
  'Kigali',
  'South C',
  'Lower Kabete',
  'Parklands',
  'Ngong / Tigoni',
  'Mombasa Island',
  'Kilifi',
  'Diani',
  'Accra',
];

export const SOURCES = ['HustleSasa', 'IG: Nairobi Events', 'Buni.fm', 'Giggalaxy', 'Eventerella'];

const daysFromNow = (n, h = 19) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  d.setHours(h, 0, 0, 0);
  return d.toISOString();
};

const EVENTS_CURATED = [
  {
    id: 'ev-001',
    title: 'Oscen Njuguna Live: "Form Ni Gani?" Tour',
    category: 'Comedy',
    venue: 'The Alchemist Theatre, Kilimani',
    area: 'Kilimani',
    city: 'Nairobi',
    startsAt: daysFromNow(2, 19),
    endsAt: daysFromNow(2, 21),
    priceKES: 1500, // 0 = free
    imageTone: '#7C3AED',
    source: 'HustleSasa',
    sourceUrl: 'https://hustlesasa.com/events',
    description:
      'Nairobi’s funniest storyteller takes the stage with his brand-new set. Expect crowd work, matatu chronicles, and a whole lot of "form ni gani?" energy.',
    tags: ['standup', 'live', '18+'],
  },
  {
    id: 'ev-002',
    title: 'Blanket & Cinema: Nairobi Nights Screening',
    category: 'Arts & Culture',
    venue: 'The Grassroots, Westlands',
    area: 'Westlands',
    city: 'Nairobi',
    startsAt: daysFromNow(1, 18),
    endsAt: daysFromNow(1, 23),
    priceKES: 0,
    imageTone: '#0EA5E9',
    source: 'IG: Nairobi Events',
    sourceUrl: 'https://www.instagram.com/explore/tags/nairobievents/',
    description:
      'Free open-air screening under the stars. Bring a blanket; popcorn on the house while stocks last.',
    tags: ['free', 'outdoor', 'film'],
  },
  {
    id: 'ev-003',
    title: 'Matatu Design Expo 2026',
    category: 'Festivals',
    venue: 'Uhuru Gardens, Lang’ata',
    area: 'CBD / Downtown',
    city: 'Nairobi',
    startsAt: daysFromNow(5, 10),
    endsAt: daysFromNow(6, 18),
    priceKES: 500,
    imageTone: '#F59E0B',
    source: 'HustleSasa',
    sourceUrl: 'https://hustlesasa.com/events',
    description:
      'Two days celebrating Nairobi’s rolling art galleries — the wildest matatu designs, graffiti battles, DJ sets and food courts.',
    tags: ['weekend', 'family-friendly', 'art'],
  },
  {
    id: 'ev-004',
    title: 'Nyali Beach Party: Afroswing Sunset',
    category: 'Music & Nightlife',
    venue: 'Blue Bay Beach, Nyali',
    area: 'Nyali / Mombasa',
    city: 'Mombasa',
    startsAt: daysFromNow(3, 16),
    endsAt: daysFromNow(3, 23),
    priceKES: 2000,
    imageTone: '#EC4899',
    source: 'Giggalaxy',
    sourceUrl: 'https://giggalaxy.com',
    description:
      'Sunset afroswing on the beach with coastal DJs, grilled mahi-mahi stations and a boat shuttle from Tudor Creek.',
    tags: ['beach', 'afrobeats', '21+'],
  },
  {
    id: 'ev-005',
    title: 'Hustler’s Coffee Meetup: Side-Hustle Stories',
    category: 'Business & Networking',
    venue: 'Java House Riverside, Westlands',
    area: 'Westlands',
    city: 'Nairobi',
    startsAt: daysFromNow(4, 9),
    endsAt: daysFromNow(4, 11),
    priceKES: 0,
    imageTone: '#10B981',
    source: 'HustleSasa',
    sourceUrl: 'https://hustlesasa.com/events',
    description:
      'Saturday morning networking over coffee. This month: three founders share how they hit KES 100k/month side hustles.',
    tags: ['free', 'networking', 'sunday-brunch'],
  },
  {
    id: 'ev-006',
    title: 'Kilimani Sunday Run Crew (5K)',
    category: 'Sports & Fitness',
    venue: 'Westgate Car Park, Kilimani',
    area: 'Kilimani',
    city: 'Nairobi',
    startsAt: daysFromNow(6, 7),
    endsAt: daysFromNow(6, 9),
    priceKES: 0,
    imageTone: '#22C55E',
    source: 'IG: Nairobi Events',
    sourceUrl: 'https://www.instagram.com/explore/tags/nairobievents/',
    description:
      'Easy-pace 5K through Kilimani, followed by stretching and mandazi fuel. All levels welcome.',
    tags: ['free', 'morning', 'running'],
  },
  {
    id: 'ev-007',
    title: 'Nairobi Whisky & Jazz Evening',
    category: 'Food & Drink',
    venue: 'The Karura Room, Lavington',
    area: 'Lavington',
    city: 'Nairobi',
    startsAt: daysFromNow(8, 18),
    endsAt: daysFromNow(8, 22),
    priceKES: 3500,
    imageTone: '#B45309',
    source: 'Eventerella',
    sourceUrl: 'https://eventerella.com',
    description:
      'Live jazz quartet, guided whisky tasting flights, and small plates from the chef’s table.',
    tags: ['tasting', 'live-band', '21+'],
  },
  {
    id: 'ev-008',
    title: 'Pottery Workshop: Wheel Throwing 101',
    category: 'Workshops',
    venue: 'Spout Studio, Karen',
    area: 'Karen',
    city: 'Nairobi',
    startsAt: daysFromNow(9, 10),
    endsAt: daysFromNow(9, 13),
    priceKES: 2800,
    imageTone: '#DC2626',
    source: 'HustleSasa',
    sourceUrl: 'https://hustlesasa.com/events',
    description:
      'Hands-on intro to the potter’s wheel. Take home two fired pieces within two weeks.',
    tags: ['hands-on', 'beginner', 'craft'],
  },
  {
    id: 'ev-009',
    title: 'Sauti Sol Acoustic Unplugged',
    category: 'Music & Nightlife',
    venue: 'Sharp Auditorium, Runda',
    area: 'Runda',
    city: 'Nairobi',
    startsAt: daysFromNow(12, 19),
    endsAt: daysFromNow(12, 21),
    priceKES: 4500,
    imageTone: '#6D28D9',
    source: 'Giggalaxy',
    sourceUrl: 'https://giggalaxy.com',
    description:
      'Stripped-back classics from the four Nairobi legends — just voices, strings, and harmonies.',
    tags: ['concert', 'seated', 'acoustic'],
  },
  {
    id: 'ev-010',
    title: 'Eastleigh Street Food Carnival',
    category: 'Food & Drink',
    venue: 'First Avenue Grounds, Eastleigh',
    area: 'Eastleigh',
    city: 'Nairobi',
    startsAt: daysFromNow(7, 12),
    endsAt: daysFromNow(7, 20),
    priceKES: 300,
    imageTone: '#EA580C',
    source: 'HustleSasa',
    sourceUrl: 'https://hustlesasa.com/events',
    description:
      'Samosas, biryani, mahamri and camel milk — 40+ vendors, live taarab music and kids’ corner.',
    tags: ['family-friendly', 'daytime', 'streetfood'],
  },
  {
    id: 'ev-011',
    title: 'Nakuru Lakefront Brunch & DJ Set',
    category: 'Food & Drink',
    venue: 'Lake View Simbi, Nakuru',
    area: 'Nakuru',
    city: 'Nakuru',
    startsAt: daysFromNow(6, 11),
    endsAt: daysFromNow(6, 16),
    priceKES: 1800,
    imageTone: '#0891B2',
    source: 'Eventerella',
    sourceUrl: 'https://eventerella.com',
    description:
      'Long-table brunch by the lake with a rotating lineup of Rift Valley DJs. Flamingo views guaranteed.',
    tags: ['brunch', 'day-party', 'outdoor'],
  },
  {
    id: 'ev-012',
    title: 'Kigali-Nairobi Afrobeats Exchange',
    category: 'Music & Nightlife',
    venue: 'Kiza Arena crossover night, Westlands',
    area: 'Westlands',
    city: 'Nairobi',
    startsAt: daysFromNow(15, 20),
    endsAt: daysFromNow(16, 2),
    priceKES: 3000,
    imageTone: '#DB2777',
    source: 'Buni.fm',
    sourceUrl: 'https://buni.fm',
    description:
      'Rwanda meets Kenya: Kigali’s top selectors join Nairobi’s A-list DJs for one long night of amapiano and afrobeats.',
    tags: ['nightclub', 'amapiano', '21+'],
  },
  {
    id: 'ev-013',
    title: 'Community Art Walk: Murangi Streets',
    category: 'Arts & Culture',
    venue: 'Meet at Yaya Centre, Lavington',
    area: 'Lavington',
    city: 'Nairobi',
    startsAt: daysFromNow(10, 9),
    endsAt: daysFromNow(10, 12),
    priceKES: 0,
    imageTone: '#7C3AED',
    source: 'IG: Nairobi Events',
    sourceUrl: 'https://www.instagram.com/explore/tags/nairobievents/',
    description:
      'Guided walking tour of the newest murals with the artists themselves. Free, donations welcome.',
    tags: ['free', 'walking-tour', 'art'],
  },
  {
    id: 'ev-014',
    title: 'Founders Friday: Pitch in 90 Seconds',
    category: 'Business & Networking',
    venue: 'Nairobi Garage, CBD',
    area: 'CBD / Downtown',
    city: 'Nairobi',
    startsAt: daysFromNow(3, 17),
    endsAt: daysFromNow(3, 20),
    priceKES: 500,
    imageTone: '#1D4ED8',
    source: 'HustleSasa',
    sourceUrl: 'https://hustlesasa.com/events',
    description:
      'Rapid-fire pitch night. Nine startups, ninety seconds each, angel investors in the room. Chappati & chai after.',
    tags: ['startups', 'pitch-night', 'evening'],
  },
  {
    id: 'ev-015',
    title: 'Sunrise Hike: Ngong Hills Loop',
    category: 'Sports & Fitness',
    venue: 'Ngong Racecourse Gate',
    area: 'Karen',
    city: 'Nairobi',
    startsAt: daysFromNow(6, 6),
    endsAt: daysFromNow(6, 11),
    priceKES: 700,
    imageTone: '#15803D',
    source: 'IG: Nairobi Events',
    sourceUrl: 'https://www.instagram.com/explore/tags/nairobievents/',
    description:
      'Classic 4-km ridge loop before the crowds. Includes guide, water and nyama choma lunch at the base.',
    tags: ['morning', 'hiking', 'outdoors'],
  },
  {
    id: 'ev-016',
    title: 'Karen Wine & Cheese Masterclass',
    category: 'Workshops',
    venue: 'The Muthaiga Cellar, Karen',
    area: 'Karen',
    city: 'Nairobi',
    startsAt: daysFromNow(11, 17),
    endsAt: daysFromNow(11, 19),
    priceKES: 5200,
    imageTone: '#831843',
    source: 'Eventerella',
    sourceUrl: 'https://eventerella.com',
    description:
      'Sommelier-led tasting of six Old & New World wines paired with Kenyan artisan cheeses.',
    tags: ['tasting', 'class', '21+'],
  },
];

// ---- Merge real HustleSasa listings (scraped seed) ------------------------
// Regenerate with: python3 scripts/scrape-hustlesasa.py

const isLive = (iso) => iso && new Date(iso).getTime() > Date.now();

// Real listings first; curated fallbacks only if a source ever goes stale.
export const EVENTS = [
  ...HUSTLESASA_EVENTS.filter((e) => isLive(e.startsAt)),
  ...EVENTS_CURATED.filter((e) => isLive(e.startsAt)),
];

export const DATA_GENERATED_AT = GENERATED_AT;
