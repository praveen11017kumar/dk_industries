// Every string, image path and piece of seed data on the site lives here.
// Swap the copy for your club's, and replace the files in /public/images with
// your own photography: every page reads images through `images` below.

export const images = {
  quarry: '/images/quarry.png',
  marina: '/images/marina.webp',
  regatta: '/images/regatta.webp',
  lime_stone: '/images/lime_stone.png',
  lime_stone_powder: '/images/lime_stone_powder.png',
  quick_lime: '/images/quick_lime.png',
  quick_lime_powder: '/images/quick_lime_powder.png',
  quick_lime_lumps: '/images/quick_lime_lumps.png',
  hydrated_lime: '/images/hydrated_lime.png',
  pcc_lime: '/images/pcc_lime.png',
  logistics: '/images/logistics.png',
  quality_assurance: '/images/quality_assurence.png',
  rock_quarry: '/images/rock_quarry.png',
  agricultural_uses: '/images/agricultural_uses.png',
  steel_industries: '/images/steel_industries.png',
  chemical_industries: '/images/chemical_industries.png',
  paper_industries: '/images/paper_industries.png',
  fuel_gas_industries: '/images/fuel_gas_industries.png',
  road_building_industries: '/images/road_building_industries.png',
  leather_industries: '/images/leather_industries.png',
  lubricant_industries: '/images/lubrecant_industries.png',
  glass_industries: '/images/glass_industries.png',
  paint_industries: '/images/paint_industries.png',
  pharma_industries: '/images/pharma_industries.png',
  construction_industries: '/images/construction_industries.png',
  dairy_industries: '/images/dairy_industries.png',
  water_treatment_industries: '/images/water_treatment.png',
  sugar_industries: '/images/sugar_industries.png',
  gala: '/images/gala.webp',
  deck: '/images/deck.webp',
  sailing: '/images/sailing.webp',
  berth: '/images/berth.webp',
  crew: '/images/crew.webp',
  lounge: '/images/lounge.webp',
} as const
export type ImageKey = keyof typeof images

export const site = {
  name: 'Harbourline Club',
  monogram: 'Hc',
  founded: 1924,
  place: 'Baie des Pins, Riviera',
  address: ['Quai de la Capitainerie 4', '06230 Baie des Pins', 'France'],
  phone: '+33 4 93 00 19 24',
  phoneHref: 'tel:+33493001924',
  email: 'harbour@harbourline.club',
  hours: [
    ['Harbour office', '7:00 – 20:00 daily'],
    ['Clubhouse', '8:00 – 23:30 daily'],
    ['Race office', '9:00 – 18:00, Tue – Sat'],
  ] as const,
  vhf: 'VHF channel 9',
}

export const nav = [
  { label: 'About', to: '/about' },
  { label: 'Membership', to: '/membership' },
  { label: 'Racing', to: '/racing' },
  { label: 'Events', to: '/events' },
  { label: 'Products', to: '/products' },
  { label: 'Application', to: '/application' },
] as const

export const navActions = {
  portal: { label: 'Members portal', to: '/portal' },
}

export const hero = {
  lines: [
    "India's Leading Lime",
    'Manufacturer & Exporter',
  ],
}

export const heroSlides = [
  {
    image: 'marina' as ImageKey,
    eyebrow: 'The marina',
    title: { sans: '320 berths', serif: 'in shelter' },
    body: 'Yachts up to sixty metres inside a stone breakwater, with the harbour launch on call from seven until eleven.',
    cta: 'Marina and berths',
    to: '/marina',
  },
  {
    image: 'regatta' as ImageKey,
    eyebrow: 'Racing',
    title: { sans: 'Forty-two race', serif: 'days a season' },
    body: 'Windward–leeward, coastal and offshore, from the winter series through to the autumn cup.',
    cta: 'The race calendar',
    to: '/racing',
  },
  {
    image: 'rock_quarry' as ImageKey,
    eyebrow: 'The clubhouse',
    title: { sans: 'A century of', serif: 'Sundays' },
    body: 'A dining room, a lounge with a fire, the chart room and a terrace over the water.',
    cta: 'About the club',
    to: '/about',
  },
  {
    image: 'gala' as ImageKey,
    eyebrow: 'Events',
    title: { sans: 'Summer nights', serif: 'on the lawn' },
    body: 'Dinners, regattas, masterclasses and the junior academy, all season long.',
    cta: 'What’s on',
    to: '/events',
  },
]

export const intro = {
  eyebrow: 'Since 1924',
  title: ['A century on the', 'same stretch of water'],
  body: 'Harbourline began as twelve fishermen racing their working boats home on a Sunday. It is now a members’ club of 1,400 sailors, a 320-berth marina and one of the busiest race calendars on the coast, and the Sunday race still runs.',
  stats: [
    { value: '1,400', label: 'Members across 31 countries' },
    { value: '320', label: 'Berths, up to 60 metres' },
    { value: '42', label: 'Race days each season' },
    { value: '100', label: 'Years on the bay' },
  ],
}

export type RaceStatus = 'open' | 'waitlist' | 'closed'
export type Race = {
  slug: string
  name: string
  dates: string
  start: string
  classes: string
  course: string
  distance: string
  status: RaceStatus
  fee: number
  entries: number
  capacity: number
  summary: string
  image: ImageKey
}

export const races: Race[] = [
  {
    slug: 'winter-series',
    name: 'Winter series, race four',
    dates: '6 December 2026',
    start: '2026-12-06',
    classes: 'IRC 1, IRC 2',
    course: 'Windward–leeward inside the bay',
    distance: '14 nm',
    status: 'open',
    fee: 90,
    entries: 31,
    capacity: 48,
    summary: 'Short, tactical racing in the winter breeze, with soup and a results board in the bar afterwards.',
    image: 'sailing',
  },
  {
    slug: 'new-year-pursuit',
    name: 'New Year pursuit',
    dates: '1 January 2027',
    start: '2027-01-01',
    classes: 'All classes',
    course: 'Round the Île Verte and back',
    distance: '18 nm',
    status: 'waitlist',
    fee: 60,
    entries: 60,
    capacity: 60,
    summary: 'Staggered starts by handicap so everyone finishes together. Fancy dress is encouraged and judged.',
    image: 'crew',
  },
  {
    slug: 'spring-regatta',
    name: 'Spring regatta',
    dates: '14 – 16 May 2027',
    start: '2027-05-14',
    classes: 'Maxi, Mini maxi, IRC 1, Classic',
    course: 'Coastal and offshore, three days',
    distance: '96 nm',
    status: 'open',
    fee: 680,
    entries: 54,
    capacity: 80,
    summary: 'The club’s flagship event: three days of coastal racing, a long offshore leg past the lighthouse and the prize-giving on the quay.',
    image: 'regatta',
  },
  {
    slug: 'classic-week',
    name: 'Classic yacht week',
    dates: '18 – 21 June 2027',
    start: '2027-06-18',
    classes: 'Classic, Spirit of tradition',
    course: 'Coastal, four days',
    distance: '72 nm',
    status: 'open',
    fee: 420,
    entries: 22,
    capacity: 40,
    summary: 'Wooden hulls, gaff rigs and a parade of sail through the old harbour on the final evening.',
    image: 'deck',
  },
  {
    slug: 'lighthouse-night-race',
    name: 'Lighthouse night race',
    dates: '24 July 2027',
    start: '2027-07-24',
    classes: 'IRC 1, IRC 2, Double-handed',
    course: 'Overnight to Cap Lumière and back',
    distance: '58 nm',
    status: 'waitlist',
    fee: 240,
    entries: 45,
    capacity: 45,
    summary: 'Start at sunset, round the lighthouse at midnight, breakfast on the quay at dawn.',
    image: 'sailing',
  },
  {
    slug: 'autumn-cup',
    name: 'Autumn cup',
    dates: '18 September 2027',
    start: '2027-09-18',
    classes: 'All classes',
    course: 'Coastal, one day',
    distance: '26 nm',
    status: 'closed',
    fee: 150,
    entries: 0,
    capacity: 70,
    summary: 'The season closer. Entries open on 1 March 2027.',
    image: 'regatta',
  },
]

export const raceClasses = ['Maxi (24 m and over)', 'Mini maxi (18 – 24 m)', 'IRC 1', 'IRC 2', 'Classic', 'Spirit of tradition', 'Double-handed'] as const

export const results = {
  title: 'Spring regatta 2026, overall',
  rows: [
    { pos: 1, yacht: 'Albatross III', sail: 'FRA 1924', cls: 'Mini maxi', skipper: 'C. Moreau', points: 6 },
    { pos: 2, yacht: 'Meridian', sail: 'ITA 772', cls: 'Maxi', skipper: 'L. Ferrante', points: 9 },
    { pos: 3, yacht: 'Sea Lavender', sail: 'GBR 4410', cls: 'IRC 1', skipper: 'H. Ashdown', points: 13 },
    { pos: 4, yacht: 'Pinewind', sail: 'FRA 318', cls: 'Classic', skipper: 'J. Lacroix', points: 17 },
    { pos: 5, yacht: 'Halcyon', sail: 'MON 52', cls: 'IRC 1', skipper: 'A. Rinaldi', points: 21 },
    { pos: 6, yacht: 'North Star', sail: 'NED 9001', cls: 'Mini maxi', skipper: 'P. de Vries', points: 24 },
  ],
}

export const racingInfo = [
  { title: 'Notice of race', body: 'Published eight weeks before each event, with classes, courses and the entry deadline.' },
  { title: 'Handicaps', body: 'IRC certificates for the current year are required. Classics race under the club’s own rule.' },
  { title: 'Safety', body: 'Every yacht carries a VHF on channel 72 and checks in with the committee boat before the warning signal.' },
  { title: 'Crew register', body: 'Members without a boat can join the register and be matched with a skipper looking for hands.' },
]

export type Tier = {
  id: 'crew' | 'owner' | 'family'
  name: string
  price: number
  entrance: number
  summary: string
  perks: string[]
  featured?: boolean
}

export const tiers: Tier[] = [
  {
    id: 'crew',
    name: 'Crew',
    price: 1200,
    entrance: 800,
    summary: 'For sailors without a yacht who want to race, learn and use the clubhouse.',
    perks: ['Clubhouse, terrace and lounge', 'Place on the crew register', 'Member rates at the sailing school', 'Two guest passes a month'],
  },
  {
    id: 'owner',
    name: 'Owner',
    price: 4800,
    entrance: 3500,
    summary: 'For owners who race or cruise from the bay and want a home berth.',
    perks: ['Everything in Crew', 'Priority on the berth list', 'Member race entry fees', 'Harbour launch on call, 7:00 – 23:00', 'Six guest passes a month'],
    featured: true,
  },
  {
    id: 'family',
    name: 'Family',
    price: 6200,
    entrance: 4200,
    summary: 'For two adults and up to three children under 21, with or without a yacht.',
    perks: ['Everything in Owner', 'Junior academy for every child', 'Family days and summer camp', 'Ten guest passes a month'],
  },
]

export const membershipFaq = [
  { q: 'Do I need to own a yacht?', a: 'No. About a third of our members race as crew or sail the club’s own fleet. Crew membership is designed for them.' },
  { q: 'Is there a waiting list for berths?', a: 'For yachts over 24 metres, usually one to two seasons. Owner members move up the list ahead of visitors.' },
  { q: 'Can I pay in instalments?', a: 'Yes. Annual fees can be paid quarterly by direct debit. The entrance fee is paid once, on election.' },
]

export type ClubEvent = {
  slug: string
  title: string
  date: string
  time: string
  place: string
  category: 'Social' | 'Racing' | 'Learning' | 'Family'
  image: ImageKey
  price: number
  capacity: number
  booked: number
  summary: string
  body: string[]
}

export const events: ClubEvent[] = [
  {
    slug: 'winter-members-dinner',
    title: 'Winter members’ dinner',
    date: '2026-11-28',
    time: '19:30',
    place: 'Clubhouse dining room',
    category: 'Social',
    image: 'lounge',
    price: 85,
    capacity: 120,
    booked: 96,
    summary: 'Four courses by the club kitchen and the commodore’s review of the year.',
    body: [
      'The winter dinner is the club’s oldest tradition. Members and their guests sit at long tables in the dining room, the fire is lit, and the commodore looks back over the season.',
      'Dress is black tie or club blazer. The kitchen will cater for any dietary need if you tell us when you book.',
    ],
  },
  {
    slug: 'season-prize-giving',
    title: 'Season prize-giving',
    date: '2026-12-12',
    time: '18:00',
    place: 'The quay and terrace',
    category: 'Racing',
    image: 'crew',
    price: 0,
    capacity: 300,
    booked: 188,
    summary: 'Trophies for every class of the 2026 season, then drinks on the terrace.',
    body: [
      'Every crew that raced this season is invited. Trophies are presented on the quay in front of the race office, weather permitting, and in the lounge if not.',
      'The bar opens at 17:30. Bring your whole crew, including the ones who only came for the night race.',
    ],
  },
  {
    slug: 'new-members-evening',
    title: 'New members’ evening',
    date: '2027-01-22',
    time: '18:30',
    place: 'The lounge',
    category: 'Social',
    image: 'rock_quarry',
    price: 0,
    capacity: 60,
    booked: 21,
    summary: 'Meet the committee, the race officers and the members who joined this year.',
    body: [
      'For anyone thinking of joining, and anyone who joined in the last twelve months. The membership secretary will introduce you around.',
      'Prospective members are welcome to bring a guest.',
    ],
  },
  {
    slug: 'celestial-navigation',
    title: 'Celestial navigation masterclass',
    date: '2027-02-06',
    time: '10:00',
    place: 'Chart room',
    category: 'Learning',
    image: 'deck',
    price: 140,
    capacity: 16,
    booked: 16,
    summary: 'A day with a sextant, the almanac and a pot of coffee. Ends with a sun sight on the breakwater.',
    body: [
      'A practical introduction to finding your position without electronics, taught by the club’s senior navigator.',
      'Sextants are provided. Lunch is included. Suitable for anyone with a coastal skipper qualification or equivalent.',
    ],
  },
  {
    slug: 'junior-academy-open-day',
    title: 'Junior academy open day',
    date: '2027-03-13',
    time: '09:30',
    place: 'Dinghy park',
    category: 'Family',
    image: 'sailing',
    price: 0,
    capacity: 80,
    booked: 34,
    summary: 'Free taster sessions in the club’s dinghies for children aged 7 to 16.',
    body: [
      'Instructors take children out in pairs for forty-minute sessions. Buoyancy aids and wetsuits are provided.',
      'Parents can watch from the terrace, where breakfast is served until 11:00.',
    ],
  },
  {
    slug: 'summer-gala',
    title: 'Summer gala',
    date: '2027-07-03',
    time: '20:00',
    place: 'Terrace and lawn',
    category: 'Social',
    image: 'gala',
    price: 220,
    capacity: 240,
    booked: 102,
    summary: 'Dinner under the lights, a band on the lawn and fireworks over the bay at midnight.',
    body: [
      'The biggest night of the club’s summer. Dinner is served at long tables on the terrace, followed by dancing on the lawn until late.',
      'Tickets include dinner, wine and the launch service back to your yacht.',
    ],
  },
]

export type ProductSpecification = {
  label: string
  cells: { value: string; colSpan?: number }[]
}

export type ProductSpecificationsData = {
  columns: string[]
  rows: ProductSpecification[]
}

export type ArticleSlug =
  | 'lime-stone'
  | 'lime-stone-powder'
  | 'quick-lime'
  | 'quick-lime-lumps'
  | 'quick-lime-powder'
  | 'hydrated-lime'
  | 'precipitated-calcium-carbonate-pcc'

export const productSpecifications: Partial<Record<ArticleSlug, ProductSpecificationsData>> = {
  'lime-stone': {
    columns: ['Specifications', 'JLI LS 92'],
    rows: [
      { label: 'CaCO3 %', cells: [{ value: '92 – 95%' }] },
      { label: 'MgCO3 %', cells: [{ value: '2.50% (max.)' }] },
      { label: 'SiO2 %', cells: [{ value: '1.50% (max.)' }] },
      { label: 'Fe2O3 %', cells: [{ value: '0.20% (max.)' }] },
      { label: 'Others', cells: [{ value: '0.6' }] },
      { label: 'Size', cells: [{ value: '0–6 mm / 6–25 mm / 25–50 mm' }] },
      { label: 'Packing', cells: [{ value: 'PP Bags with Liner' }] },
    ]
  },
  'lime-stone-powder': {
    columns: ['Parameter', 'Specification'],
    rows: [
      { label: 'Calcium Carbonate (CaCO3)', cells: [{ value: '≥ 95%' }] },
      { label: 'Magnesium Oxide Mg O', cells: [{ value: '≤ 1.0%' }] },
      { label: 'Silica (SiO2)', cells: [{ value: '≤ 2.0%' }] },
      { label: 'Iron Oxide (Fe2O3)', cells: [{ value: '≤ 0.5%' }] },
      { label: 'Alumina (Al2O3)', cells: [{ value: '≤ 0.2%' }] },
      { label: 'Moisture Content', cells: [{ value: '≤ 0.5%' }] },
      { label: 'Bulk Density', cells: [{ value: '0.9 - 1.2 g/cm3' }] },
      { label: 'Mesh Size', cells: [{ value: '100-500 Mesh' }] },
      { label: 'pH (10% Soluion)', cells: [{ value: '8.0-9.5' }] },
      { label: 'Brightness', cells: [{ value: '≥ 90%' }] },
    ],
  },
  'quick-lime-lumps': {
    columns: ['Specifications', 'JLI QL Lumps 90'],
    rows: [
      { label: 'CaO %', cells: [{ value: '90% Min' }] },
      { label: 'MgO %', cells: [{ value: '1.0% (max)' }] },
      { label: 'Metal Oxides as Fe2O3 & Al2O3%', cells: [{ value: '0.15% (max.)' }] },
      { label: 'Acid Insoluble %', cells: [{ value: '1.0% (max.)' }] },
      { label: 'L.O.I (Loss on Ignition)%', cells: [{ value: '3.0% (max.)' }] },
      { label: 'Reactivity (4N HCl)', cells: [{ value: '400 ml' }] },
      { label: 'Brightness %', cells: [{ value: '>80' }] },
      { label: 'Moisture %', cells: [{ value: '0.50% Max' }] },
      { label: 'Sizes', cells: [{ value: '0 – 3 mm / 0 – 10mm / 10 – 50mm' }] },
      { label: 'Packing', cells: [{ value: '-40/50 Kg HDPE Bags | -1 mt used Jumbo Bags' }] },
    ],
  },
  'quick-lime-powder': {
    columns: ['Time (Minutes)', 'Temperature'],
    rows: [
      { label: '0 to 2 Minutes', cells: [{ value: '20° C Initial' }] },
      { label: '3 to 5 Minutes', cells: [{ value: '36° C Minimum' }] },
      { label: '5 to 10 Minutes', cells: [{ value: '44° C Minimum' }] },
      { label: '10 to 15 Minutes', cells: [{ value: '51° C Minimum' }] },
      { label: '15 to 20 Minutes', cells: [{ value: '55° C Minimum' }] },
      { label: '20 to 25 Minutes', cells: [{ value: '58° C Minimum' }] },
      { label: '25 to 30 Minutes', cells: [{ value: '60° C Minimum' }] },
      { label: 'Packing', cells: [{ value: 'HDPE Jumbo Bags' }] },
    ],
  },
  'hydrated-lime': {
    columns: ['Specifications', 'JLI 94', 'JLI 92', 'JLI 90', 'JLI 85', 'JLI 80', 'JLI 75', 'JLI 70', 'JLI 65'],
    rows: [
      { label: 'Ca(OH)2 %', cells: ['94% ± 1%', '92% ± 1%', '90% ± 1%', '85% ± 1%', '80% ± 1%', '75% ± 1%', '70% ± 1%', '65% ± 1%'].map((value) => ({ value })) },
      { label: 'CaO %', cells: ['71% ± 0.7%', '69.5% ± 0.7%', '68% ± 0.7%', '64% ± 0.7%', '60% ± 0.7%', '56% ± 0.7%', '52% ± 0.7%', '49% ± 0.7%'].map((value) => ({ value })) },
      { label: 'Fe %', cells: ['0.025% Max', '0.030% Max', '0.035% Max', '0.040% Max', '0.050% Max', '0.055% Max', '0.060% Max', '0.060% Max'].map((value) => ({ value })) },
      { label: 'MgO %', cells: ['0.6% Max', '0.8% Max', '1% Max', '1% Max', '1.25% Max', '1.5% Max', '2% Max', '2% Max'].map((value) => ({ value })) },
      { label: 'Acid Insolubles %', cells: ['0.2% max', '0.6% max', '1% max', '1.5% max', '3% max', '4% max', '4.5% max', '6% max'].map((value) => ({ value })) },
      { label: 'Moisture %', cells: ['0.5% Max', '0.5% Max', '0.5% Max', '0.80% Max', '1% Max', '1.5% Max', '1.5% Max', '2.5% Max'].map((value) => ({ value })) },
      { label: 'Mesh (BSS)', cells: ['300', '250', '200', '150', '150', '150', '150', '150'].map((value) => ({ value })) },
      {
        label: 'PACKING',
        cells: [
          { value: 'Laminated PP/HDPE Bag & Jumbo Bag', colSpan: 4 },
          { value: 'PP/HDPE & Jumbo Bag', colSpan: 4 },
        ],
      },
    ],
  },
  'precipitated-calcium-carbonate-pcc': {
    columns: ['Specifications', 'JLI LS 92'],
    rows: [
      { label: 'Color', cells: [{ value: 'White' }] },
      { label: 'Brightness (%)', cells: [{ value: '95.0' }] },
      { label: 'Bulk Density (g/mL)', cells: [{ value: '0.50-0.55' }] },
      { label: 'Moisture (%)', cells: [{ value: '0.50-0.60' }] },
      { label: 'pH', cells: [{ value: '9.50-10.0' }] },
      { label: 'Fineness on 300 mesh', cells: [{ value: '99.99% Passing' }] },
      { label: 'Specific Gravity', cells: [{ value: '2.72' }] },
      { label: 'Assay as CaCO3 (%)', cells: [{ value: '97.0 Min' }] },
      { label: 'MgO(%)', cells: [{ value: '1.50 Max' }] },
      { label: 'Particle Size Distribution', cells: [{ value: '3.0-4.0 μ, 10.0-12.0 μ' }] },
      { label: 'D50', cells: [{ value: '3.0-4.0 μ, 10.0-12.0 μ' }] },
      { label: 'D97', cells: [{ value: '3.0-4.0 μ, 10.0-12.0 μ' }] },
    ],
  },
}

export type Article = {
  slug?: ArticleSlug
  title: string
  subtitle?: string
  category: 'Lime Stone' | 'Quick Lime' | 'Hydrated Lime' | 'Precipitated calcium Carbonate(PCC)'
  image: ImageKey
  excerpt: string
  body: string[]
}

export const articles: Article[] = [
  {
    slug: 'lime-stone',
    title: 'Lime Stone',
    subtitle: 'Crushed Lime Stone | Calcium Carbonate',
    category: 'Lime Stone',
    image: 'lime_stone',
    excerpt: 'Durable, easily carved calcite sedimentary rock that resists exposure well and is widely available for blocks and detailed stonework.',
    body: [
      'Limestone is a sedimentary rock composed largely of the mineral calcite. It is less resistant than most igneous rocks, but more resistant than most other sedimentary rocks. Limestone is readily available and relatively easy to cut into blocks or more elaborate carving. It is also long-lasting and stands up well to exposure.',
      ],
  },
  {
    slug: 'lime-stone-powder',
    title: 'Lime Stone Powder',
    category: 'Lime Stone',
    image: 'lime_stone_powder',
    excerpt: 'Fine powder made by crushing and grinding calcium carbonate (CaCO₃) limestone for versatile industrial and commercial use.',
    body: [
      'Limestone Powder is a fine, white powder derived from the crushing and grinding of limestone, a sedimentary rock composed primarily of calcium carbonate (CaCO₃). This versatile material is widely used in various industries due to its chemical properties and abundance.',
    ],
  },
  {
    slug: 'quick-lime',
    title: 'Quick Lime ',
    subtitle: 'Calcined Lime | Unslacked Lime | Burnt Lime',
    category: 'Quick Lime',
    image: 'quick_lime',
    excerpt: 'Versatile material used in iron and steel, paper and pulp, mining, and water/flue gas treatment, supplied in various fractions of reactive shaft furnace-burnt and hard-burnt rotary kiln lime.',
    body: [
      'Quicklime has a wide range of uses, including in the production of iron and steel, paper and pulp production, treatment of water and flue gases and in the mining industry. For the iron and steel industry, we also supply different fractions of both reactive shaft furnace-burnt and hard-burnt rotary kiln lime.',
    ],
  },
  {
    slug: 'quick-lime-lumps',
    title: 'Quick Lime Lumps',
    subtitle: 'Calcined Lime | Unslacked Lime | Burnt Lime | Calcium Oxide',
    category: 'Quick Lime',
    image: 'quick_lime_lumps',
    excerpt: 'A widely used white, caustic, alkaline crystalline solid—specifically referring to the single compound calcium oxide, rather than the broader category of calcium-containing lime materials.',
    body: [
      'Calcium oxide (CaO), commonly known as quicklime or burnt lime, is a widely used chemical compound. It is a white, caustic, alkaline, crystalline solid at room temperature. The broadly used term “lime” connotes calcium-containing inorganic materials, in which carbonates, oxides and hydroxides of calcium, silicon, magnesium, aluminium, and iron predominate. By contrast, quicklime specifically applies to the single chemical compound calcium oxide.',
    ],
  },
  {
    slug: 'quick-lime-powder',
    title: 'Quick Lime Powder',
    subtitle: 'Calcined Lime | Unslacked Lime | Burnt Lime | Calcium Oxide',
    category: 'Quick Lime',
    image: 'quick_lime_powder',
    excerpt: 'A widely used white, caustic, alkaline crystalline solid—specifically referring to the single compound calcium oxide, rather than the broader category of calcium-containing lime materials.',
    body: [
      'Calcium oxide (CaO), commonly known as quicklime or burnt lime, is a widely used chemical compound. It is a white, caustic, alkaline, crystalline solid at room temperature. The broadly used term “lime” connotes calcium-containing inorganic materials, in which carbonates, oxides and hydroxides of calcium, silicon, magnesium, aluminium, and iron predominate. By contrast, quicklime specifically applies to the single chemical compound calcium oxide.',
    ],
  },
  {
    slug: 'hydrated-lime',
    title: 'Hydrated Lime',
    subtitle: 'Slaked Lime | Calcium Hydroxide',
    category: 'Hydrated Lime',
    image: 'hydrated_lime',
    excerpt: 'A dry, colorless crystalline powder produced by slaking quicklime with water, widely used in mortars, plasters, cements, paints, rubber, petrochemicals, and leather tanning.',
    body: [
      'Hydrated lime (calcium hydroxide) is a dry, colorless crystalline powder manufactured by treating calcium oxide (quicklime) with water, in a process called “slaking.” Also known as slack lime, builders lime or pickling lime, hydrated lime is used in the production of mortars, plasters, cements, paints, hard rubber products, petrochemicals, and in the tanning of leather.',
    ],
  },
  {
    slug: 'precipitated-calcium-carbonate-pcc',
    title: 'Precipitated Calcium Carbonate (PCC)',
    category: 'Precipitated calcium Carbonate(PCC)',
    image: 'pcc_lime',
    excerpt: 'Pure white, ultra-fine crystalline powder with uniform particle size and high dispersibility, made by calcining high-purity limestone, slaking, carbonating, filtering, and drying.',
    body: [
      'Precipitated Calcium Carbonate (PCC) is white ultra fine crystalline powder having consistent Particle Size Distribution and Excellent dispersibility.',
      'Process: High Purity lime stone is calcined in Lime Kiln to produce quick lime which is slaked and further carbonated to produce PCC slurry. This slurry is filtered and dried to produce pure white PCC Powder.',
    ],
  },
]

export const clubLife = [
  { title: 'The clubhouse', body: 'A dining room, a lounge with a fire, the chart room and a terrace over the water.', image: 'rock_quarry' as ImageKey, to: '/about' },
  { title: 'The marina', body: '320 berths up to 60 metres, a harbour launch on call and a yard for winter work.', image: 'marina' as ImageKey, to: '/marina' },
  { title: 'Sailing school', body: 'Courses from first lessons to offshore skipper, and a junior academy every summer.', image: 'sailing' as ImageKey, to: '/events' },
]

export const about = {
  title: { sans: 'A club built', serif: 'around the water' },
  lead: 'Harbourline is a members’ club, a marina and a race calendar on one small bay. It is run by its members, through an elected committee, as it has been since 1924.',
  timeline: [
    { year: '1924', text: 'Twelve fishermen race their boats home on a Sunday. The winner buys the wine.' },
    { year: '1931', text: 'The clubhouse is built on the old customs quay from stone cut in the hills.' },
    { year: '1968', text: 'The first spring regatta. Nine yachts start; four finish.' },
    { year: '1994', text: 'The marina opens with 180 berths and a harbour launch.' },
    { year: '2019', text: 'The junior academy opens, with twelve dinghies and a summer camp.' },
    { year: '2026', text: 'Pontoon D adds forty berths ahead of the centenary season.' },
  ],
  committee: [
    { role: 'Commodore', name: 'Hélène Marchetti' },
    { role: 'Vice commodore', name: 'Thomas Aubrey' },
    { role: 'Rear commodore, racing', name: 'Giulia Santoro' },
    { role: 'Membership secretary', name: 'Marc Delorme' },
    { role: 'Harbour master', name: 'Yannick Roux' },
    { role: 'Principal race officer', name: 'Sarah Whitlow' },
  ],
  facilities: [
    { title: 'Dining room', body: 'Lunch and dinner every day. Fish from the morning boats.' },
    { title: 'The lounge', body: 'Armchairs, newspapers, a fire in winter and the club’s half-hull models.' },
    { title: 'Chart room', body: 'Charts of the whole coast, a weather desk and space for briefings.' },
    { title: 'Changing rooms', body: 'Showers, lockers and a drying room for wet kit.' },
    { title: 'Boatyard', body: 'A 75-tonne travel lift, hard standing and trusted local trades.' },
    { title: 'Dinghy park', body: 'Twenty club dinghies and a slipway for members’ own.' },
  ],
}

export const marina = {
  title: { sans: 'Berths for yachts', serif: 'up to sixty metres' },
  lead: 'A sheltered harbour inside a stone breakwater, two minutes from open water. Visitors are welcome year round.',
  rates: [
    { size: 'Up to 12 m', night: 64, month: 1150 },
    { size: '12 – 18 m', night: 118, month: 2100 },
    { size: '18 – 24 m', night: 210, month: 3900 },
    { size: '24 – 40 m', night: 480, month: 9200 },
    { size: '40 – 60 m', night: 1150, month: 22000 },
  ],
  amenities: ['Shore power to 400 A', 'Fuel dock, 7:00 – 19:00', 'Fibre and Wi-Fi on every pontoon', 'Harbour launch on call', 'Provisioning and laundry', '24-hour security'],
  approach: 'Enter between the green and red lights at the breakwater. Call the harbour office on VHF channel 9 before you arrive; the launch will meet you at the fuel dock.',
  berthTypes: ['Visitor (nightly)', 'Seasonal (monthly)', 'Annual'] as const,
}

export const contact = {
  title: { sans: 'Write to the', serif: 'harbour office' },
  lead: 'We answer every message within one working day. For berthing tonight, please call.',
  topics: ['Membership', 'Racing', 'Berthing', 'Events and private dining', 'Press', 'Something else'] as const,
  desks: [
    { title: 'Membership', email: 'members@harbourline.club' },
    { title: 'Race office', email: 'racing@harbourline.club' },
    { title: 'Harbour office', email: 'harbour@harbourline.club' },
  ],
  faq: [
    {
      q: 'How quickly will I hear back?',
      a: 'Every message is answered within one working day. Membership enquiries and berth requests that need the committee can take longer, and we will tell you when they do.',
    },
    {
      q: 'Who should I call about a berth tonight?',
      a: 'The harbour office, on +33 4 93 00 19 24 or VHF channel 9. It is staffed from 7:00 to 20:00 daily; outside those hours the night watch answers on the same channel.',
    },
    {
      q: 'Can I visit the club?',
      a: 'Yes. The membership secretary runs a tour most Friday afternoons, and prospective members are welcome at the new members’ evening. Write to members@harbourline.club and we will send the next dates.',
    },
    {
      q: 'Where do I park when I visit?',
      a: 'Members and guests park on the quay in front of the clubhouse, using the barrier code on your card or the visitor code from the office. There is overflow parking by the boatyard in summer.',
    },
    {
      q: 'Can I book the clubhouse for a private dinner?',
      a: 'The chart room and the terrace can be booked by members for private dinners and receptions outside race days. Choose “Events and private dining” in the form and tell us the date and number of guests.',
    },
  ],
}

export const portal = {
  title: { sans: 'Members', serif: 'portal' },
  lead: 'Your race entries, bookings and berth requests in one place.',
  demoHint: 'This demo signs in any email with a member number like HC-1924.',
}

export const footer = {
  name: 'KALYANI INDUSTRIES',
  proprietor: 'D. Jaya Prakash',
  blurb: 'Mfrs : Quality Burnt Lime & Hydrated Lime',
  address: [
    '# 12-128, Devi Nilayam',
    'Opp : SVKP Temple, J.P. Road',
    'Piduguralla - 522 413, Guntur Dt. A.P.',
  ],
  phone: '9441500123',
  phoneHref: 'tel:+919441500123',
  email: 'kalyaniinds@gmail.com',
  business: [
    { title: "Director's Desk", slug: 'directors-desk', subtitle: 'D. Jaya Prakash — Director', image: 'rock_quarry' as ImageKey, imageAlt: 'Limestone quarry landscape', body: ['Kalyani Industries established in 2012 by Mr. Amandeep Singh. Kalyani Industries has grown from a modest beginning into a leading manufacturer of limestone, Quick Lime, and Hydrated Lime. Based in Jodhpur, Rajasthan, our dedicated team across field, office, and factory operations ensures the consistent shipment of multiple loads of these minerals each month.', 'We are committed to delivering high-quality lime products at competitive prices. Our company culture fosters a professional and collaborative work environment, where employees are valued as integral members of the team. We believe in recognizing and rewarding exceptional performance through competitive compensation, incentives, and opportunities for growth.', 'Over the past decade, Kalyani Industries has encountered various challenges. However, through perseverance and innovation, we have transformed these obstacles into opportunities for improvement. Our ability to adapt and learn from these experiences has been instrumental in our continued success.'] },
    { title: 'Logistics', slug: 'logistics', subtitle: 'Reliable Handling and Dispatch', image: 'logistics' as ImageKey, imageAlt: 'Lime products being loaded onto trucks for delivery', body: ["Kalyani Industries offers comprehensive logistic services. We utilize our in-house fleet of trucks to ensure swift, timely, and efficient deliveries. To meet diverse customer needs, we've established partnerships with leading logistics providers. This combined approach guarantees seamless, reliable service and delivery solutions tailored to your specific requirements.", 'Experience the benefits of our in-house logistics expertise and extensive network. Enjoy increased control, faster delivery times, and enhanced supply chain visibility.', 'Let us handle your logistics, so you can focus on your core business.'] },
    { title: 'Quality Assurance', slug: 'quality-assurance', subtitle: 'Consistency at every stage', image: 'quality_assurance' as ImageKey, imageAlt: 'A laboratory technician testing a liquid sample', body: 'We are more than just a manufacturer; we are the architects of purity. At Kalyani Industries, our commitment to unparalleled quality is unwavering. Our mission is to not merely meet, but to exceed the expectations of our customers, transforming their vision into reality. With every product, we aim to set a new benchmark for hydrated and quick lime, not just in India, but across the globe. Our lime is not just a material; it is a testament to our dedication to perfection.' },
  ],
  columns: [
    {
      title: 'Imp. Links',
      links: [
        { label: 'Home', to: '/' },
        { label: 'About Us', to: '/about' },
        { label: 'Application', to: '/application' },
        { label: 'Connect with us', to: '/contact' },
        { label: 'Gallery', to: '/gallery' },
      ],
    },
    {
      title: 'Our Product Range',
      links: [
        { label: 'Our Products', to: '/products' },
        { label: 'Lime Stone', to: '/products/lime-stone' },
        { label: 'Lime Stone Powder', to: '/products/lime-stone-powder' },
        { label: 'Quick Lime', to: '/products/quick-lime' },
        { label: 'Quick Lime Lumps', to: '/products/quick-lime-lumps' },
        { label: 'Quick Lime Powder', to: '/products/quick-lime-powder' },
        { label: 'Hydrated Lime', to: '/products/hydrated-lime' },
        { label: 'Precipitated calcium carbonate (PCC)', to: '/products/precipitated-calcium-carbonate-pcc' },
      ],
    },
  ],
  newsletter: { title: 'The club letter', body: 'Race notices, results and the events calendar, once a month.' },
  legal: '© 2026 KALYANI INDUSTRIES. All rights reserved.',
}

export const applications = [
  {
    title: 'Steel Industry',
    image: 'steel_industries' as ImageKey,
    imageAlt: 'Steel manufacturing equipment',
    body: 'Quicklime is essential to steelmaking, supporting automotive, construction, and other industries. As a flux, it helps remove impurities and supports downstream metallurgy and refractory applications.',
  },
  {
    title: 'Chemical Industry',
    image: 'chemical_industries' as ImageKey,
    imageAlt: 'Chemical industry production equipment',
    body: 'Lime is a foundation of many chemical processes. Its compounds serve as inputs across a wide range of products, including fine chemicals.',
  },
  {
    title: 'Paper Industry',
    image: 'paper_industries' as ImageKey,
    imageAlt: 'Paper production machinery',
    body: 'Quicklime and hydrated lime support pulp and paper production. Used in the process, lime helps optimize paper quality and opacity.',
  },
  {
    title: 'Flue Gas Industry',
    image: 'fuel_gas_industries' as ImageKey,
    imageAlt: 'Industrial equipment processing flue gas emissions',
    body: 'Hydrated lime is crucial for cleaning up fuel-gas emissions from coal-fired power plants, incinerators, and industries. It purifies flue gases before release, helping safeguard air quality and public health.',
  },
  {
    title: 'Agricultural Uses',
    image: 'agricultural_uses' as ImageKey,
    imageAlt: 'A sample of hydrated lime powder',
    body: 'Hydrated lime is a versatile soil amendment. It raises soil pH to improve crop growth and helps enhance soil structure by preventing crusting. Lime is also used in agricultural practices such as composting and fertilizer management.',
  },
  {
    title: 'Water Treatment Plants',
    image: 'water_treatment_industries' as ImageKey,
    imageAlt: 'A laboratory technician testing a liquid sample',
    body: 'In urban and industrial wastewater treatment plants, hydrated lime and quicklime are widely used to correct pH balance. They neutralize acids, remove metals and phosphates, and aid sludge treatment. Lime can also help clean up hydrocarbon-contaminated soils.',
  },
  {
    title: 'Road Building Industry',
    image: 'road_building_industries' as ImageKey,
    imageAlt: 'Road construction in progress',
    body: 'Lime helps improve the stability of in-situ soils and aggregates used in road construction. Incorporating hydrated lime can create a more impermeable base and reduce rainwater infiltration.',
  },
  {
    title: 'Leather Industry',
    image: 'leather_industries' as ImageKey,
    imageAlt: 'Rolled leather hides',
    body: 'Lime has been used in leather making for centuries. It helps remove hair and plump hides in preparation for tanning, supporting the cleaning process.',
  },
  {
    title: 'Lubricant Industry',
    image: 'lubricant_industries' as ImageKey,
    imageAlt: 'Lubricant manufacturing equipment',
    body: 'Hydrated lime is used in plastic extrusion, petroleum refining, and lubricating grease manufacturing. It supports lubrication, process efficiency, and product quality in these applications.',
  },
  {
    title: 'Glass Industry',
    image: 'glass_industries' as ImageKey,
    imageAlt: 'Glass manufacturing line',
    body: 'Limestone and quicklime are important fluxing agents in glassmaking. They lower melting points and improve glass workability, while helping deliver color consistency where accuracy matters.',
  },
  {
    title: 'Sugar Industry',
    image: 'sugar_industries' as ImageKey,
    imageAlt: 'A sample of hydrated lime powder',
    body: 'Hydrated lime and quicklime are used in sugar production from sugarcane and sugar beets. They help purify the sugar solution by removing impurities and regulating pH.',
  },
  {
    title: 'Paint & Pigment Industry',
    image: 'paint_industries' as ImageKey,
    imageAlt: 'Paint and pigment production equipment',
    body: 'Precipitated calcium carbonate, a common paint pigment, is produced from lime. This versatile compound also serves as a filler in cement paints and other applications.',
  },
  {
    title: 'Pharmaceuticals Industry',
    image: 'pharma_industries' as ImageKey,
    imageAlt: 'Pharmaceutical manufacturing line',
    body: 'Lime is used in producing many calcium-based pharmaceuticals. Its properties support the creation of a wide range of medicines that rely on calcium for their therapeutic effects.',
  },
  {
    title: 'Construction Industry',
    image: 'construction_industries' as ImageKey,
    imageAlt: 'Construction site with cranes and workers',
    body: "Lime is one of the oldest building materials, alongside stone and mud. It's used in mortar and plaster, where it binds materials together. Lime reacts with air to form calcium carbonate and release water. Hydraulic lime hardens underwater, and quicklime powder is used to produce AAC blocks.",
  },
  {
    title: 'Dairy Industry',
    image: 'dairy_industries' as ImageKey,
    imageAlt: 'Dairy product manufacturing line',
    body: 'Lime is used to neutralize cream acidity before pasteurization. In fermented skimmed milk, it forms calcium lactate, a compound with medicinal uses and a precursor to lactic acid.',
  },
]

export const cta = {
  title: { sans: 'Your berth', serif: 'is waiting' },
  body: 'Talk with the club about membership, racing and life on the bay.',
  primary: { label: 'Contact the club', to: '/contact' },
  secondary: { label: 'Visit the marina', to: '/marina' },
}

// Documentation for /styleguide. Keep in step with the @theme block in styles.css.
export const styleguide = {
  colours: [
    { group: 'Brand', items: [['abyss', '#310008'], ['navy', '#67000f'], ['sea', '#9d0013'], ['sea-2', '#b51c31'], ['swell', '#d13b4d']] },
    { group: 'On the sea', items: [['foam', '#ffffff'], ['mist', '#ebdde0'], ['haze', '#d3b7bc']] },
    { group: 'Shore', items: [['sand', '#f5f1e9'], ['sand-2', '#ebe4d6'], ['shell', '#ffffff'], ['line', '#ddd5c5'], ['line-strong', '#c3b8a3']] },
    { group: 'Ink', items: [['ink', '#26171a'], ['ink-2', '#49363a'], ['muted', '#66575a'], ['faint', '#897c7e']] },
    { group: 'Brass and status', items: [['brass', '#c9a46a'], ['brass-ink', '#7a5a2b'], ['success', '#2f6b4f'], ['danger', '#a33a2e'], ['danger-light', '#ffb4a6']] },
  ] as const,
  type: [
    { name: 'Hero display', cls: 'text-[clamp(2.9rem,0.9rem+5.9vw,6rem)] leading-[1.02] font-medium tracking-[-0.018em]', note: 'Inter Tight 500, 46 – 96 px' },
    { name: 'Page title', cls: 'text-[clamp(2.6rem,1.4rem+3.6vw,4.6rem)] leading-[1.02] font-medium tracking-[-0.035em]', note: 'Inter Tight 500, 42 – 74 px' },
    { name: 'Section title', cls: 'text-title font-medium tracking-[-0.035em]', note: 'Inter Tight 500, 35 – 58 px' },
    { name: 'Card title', cls: 'text-[24px] font-medium tracking-[-0.025em]', note: 'Inter Tight 500, 24 px' },
    { name: 'Lead', cls: 'text-[18px] leading-relaxed', note: 'Inter Tight 400, 18 px' },
    { name: 'Body', cls: 'text-[15px] leading-relaxed', note: 'Inter Tight 400, 15 px' },
    { name: 'Small', cls: 'text-[13px]', note: 'Inter Tight 400, 13 px' },
  ],
  spacing: [4, 8, 12, 16, 24, 32, 48, 64, 96, 128],
  radii: [
    ['xs', 4],
    ['controls', 8],
    ['fields', 10],
    ['cards', 18],
    ['panels', 22],
  ] as const,
  shadows: [
    ['card', 'shadow-card'],
    ['button', 'shadow-button'],
    ['float', 'shadow-float'],
  ] as const,
  motion: [
    { name: 'fade-up', token: '--animate-fade-up', cls: 'animate-fade-up', note: '800 ms, ease-out-soft. Page titles.' },
    { name: 'sail-in', token: '--animate-sail-in', cls: 'animate-sail-in', note: '1.6 s. Enters from the side.' },
    { name: 'bob', token: '--animate-bob', cls: 'animate-bob', note: '7 s loop. Gentle motion.' },
  ],
}
