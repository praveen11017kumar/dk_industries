// Every string, image path and piece of seed data on the site lives here.
// Swap the copy for your club's, and replace the files in /public/images with
// your own photography: every page reads images through `images` below.

export const images = {
  sea: '/images/sea.webp',
  yacht: '/images/yacht.webp',
  marina: '/images/marina.webp',
  regatta: '/images/regatta.webp',
  clubhouse: '/images/clubhouse.webp',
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
  { label: 'About club', to: '/about' },
  { label: 'Membership', to: '/membership' },
  { label: 'Racing', to: '/racing' },
  { label: 'Events', to: '/events' },
  { label: 'News', to: '/news' },
] as const

export const navActions = {
  portal: { label: 'Members portal', to: '/portal' },
  join: { label: 'Become a member', to: '/membership/apply' },
}

export const hero = {
  lines: [
    { sans: 'Spring', serif: 'regatta.' },
    { sans: 'Three-day race' },
    { sans: 'for', serif: 'classic yachts' },
    { sans: 'and fast crews' },
  ],
  location: 'Baie des Pins, Riviera',
  dates: '14 – 16, May',
  cta: { label: 'Enter the race', to: '/racing/enter?race=spring-regatta' },
  srHeadline: 'Spring regatta. A three-day race for classic yachts and fast crews.',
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
    image: 'clubhouse' as ImageKey,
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

export const membershipSteps = [
  { title: 'Apply', body: 'Tell us about yourself and your sailing. It takes about ten minutes.' },
  { title: 'Proposer and seconder', body: 'Two members support your application. We can introduce you if you know no one yet.' },
  { title: 'Meet the committee', body: 'A short, friendly conversation over coffee in the lounge, usually within a month.' },
  { title: 'Welcome aboard', body: 'Your burgee, member number and a first evening at the new members’ dinner.' },
]

export const membershipFaq = [
  { q: 'Do I need to own a yacht?', a: 'No. About a third of our members race as crew or sail the club’s own fleet. Crew membership is designed for them.' },
  { q: 'How long does an application take?', a: 'Most applications are decided within six weeks. The committee meets on the first Tuesday of each month.' },
  { q: 'What if I don’t know any members?', a: 'Tick the box on the application form. The membership secretary will invite you to a new members’ evening and introduce you.' },
  { q: 'Is there a waiting list for berths?', a: 'For yachts over 24 metres, usually one to two seasons. Owner members move up the list ahead of visitors.' },
  { q: 'Can I pay in instalments?', a: 'Yes. Annual fees can be paid quarterly by direct debit. The entrance fee is paid once, on election.' },
]

export const experienceLevels = ['New to sailing', 'Day sailor', 'Coastal skipper', 'Offshore and racing', 'Professional'] as const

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
    image: 'clubhouse',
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

export type Article = {
  slug: string
  title: string
  date: string
  category: 'Racing' | 'Club' | 'Marina' | 'Juniors'
  image: ImageKey
  readMins: number
  excerpt: string
  body: string[]
}

export const articles: Article[] = [
  {
    slug: 'albatross-takes-spring-regatta',
    title: 'Albatross III takes the spring regatta on the final leg',
    date: '2026-10-30',
    category: 'Racing',
    image: 'regatta',
    readMins: 4,
    excerpt: 'Three points behind going into the offshore race, the mini maxi found a private breeze under the cliffs.',
    body: [
      'Going into the final day, Albatross III sat three points behind Meridian with a long offshore leg to come. The forecast promised a dying easterly and a lottery at the lighthouse.',
      'Her navigator chose the inshore route under the cliffs, where the breeze bends around the headland. By the turning mark she had a two-mile lead and never gave it back.',
      'The prize-giving on the quay ran until the last launch left at midnight. Full results are on the racing page.',
    ],
  },
  {
    slug: 'new-pontoon-d-opens',
    title: 'Pontoon D opens with forty new berths',
    date: '2026-10-14',
    category: 'Marina',
    image: 'berth',
    readMins: 3,
    excerpt: 'Forty berths for yachts from 12 to 24 metres, with shore power, water and fibre on every finger.',
    body: [
      'The new pontoon on the eastern side of the harbour opened this month after two winters of work. It adds forty berths for yachts from 12 to 24 metres.',
      'Every berth has 63-amp shore power, metered water and a fibre connection. Owners on the berth list have been contacted in order.',
    ],
  },
  {
    slug: 'centenary-season-announced',
    title: 'Our centenary season, announced',
    date: '2026-09-22',
    category: 'Club',
    image: 'clubhouse',
    readMins: 5,
    excerpt: 'A hundred years after the first Sunday race, the club plans a season to match.',
    body: [
      'The committee has published the calendar for the centenary season, which runs from the New Year pursuit to the autumn cup.',
      'Highlights include a reunion of every yacht that has won the spring regatta, a book of the club’s history and a gala on the lawn in July.',
    ],
  },
  {
    slug: 'junior-academy-record-year',
    title: 'Junior academy has its busiest year',
    date: '2026-09-02',
    category: 'Juniors',
    image: 'sailing',
    readMins: 3,
    excerpt: 'One hundred and twelve children learned to sail at the club this summer, and six went on to race.',
    body: [
      'The summer camp ran for nine weeks this year, with a waiting list from the first week of July.',
      'Six juniors raced in the autumn cup as crew on members’ yachts, the most the club has ever entered.',
    ],
  },
  {
    slug: 'night-race-report',
    title: 'Lighthouse night race: a calm, then a gale',
    date: '2026-07-26',
    category: 'Racing',
    image: 'crew',
    readMins: 4,
    excerpt: 'Two hours becalmed off the cape, then thirty knots for the run home.',
    body: [
      'The fleet started in a pleasant sunset breeze and parked off Cap Lumière for two hours as it died completely.',
      'At three in the morning a squall line arrived from the west. The run home was fast, wet and, according to most crews, the best sailing of the year.',
    ],
  },
  {
    slug: 'terrace-reopens',
    title: 'The terrace reopens after its winter refit',
    date: '2026-04-18',
    category: 'Club',
    image: 'gala',
    readMins: 2,
    excerpt: 'New awnings, new lanterns and the same view over the harbour.',
    body: [
      'The terrace has new teak decking, canvas awnings and brass lanterns made by a workshop in the old town.',
      'Breakfast is served from 8:00 and the bar stays open until 23:30 through the season.',
    ],
  },
]

export const clubLife = [
  { title: 'The clubhouse', body: 'A dining room, a lounge with a fire, the chart room and a terrace over the water.', image: 'clubhouse' as ImageKey, to: '/about' },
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
      a: 'Every message is answered within one working day. Applications and berth requests that need the committee can take longer, and we will tell you when they do.',
    },
    {
      q: 'Who should I call about a berth tonight?',
      a: 'The harbour office, on +33 4 93 00 19 24 or VHF channel 9. It is staffed from 7:00 to 20:00 daily; outside those hours the night watch answers on the same channel.',
    },
    {
      q: 'Can I visit the club before applying?',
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
  blurb: 'A members’ club, marina and race calendar on the Baie des Pins since 1924.',
  columns: [
    {
      title: 'Club',
      links: [
        { label: 'About club', to: '/about' },
        { label: 'Membership', to: '/membership' },
        { label: 'Apply', to: '/membership/apply' },
        { label: 'Members portal', to: '/portal' },
      ],
    },
    {
      title: 'On the water',
      links: [
        { label: 'Racing', to: '/racing' },
        { label: 'Enter a race', to: '/racing/enter' },
        { label: 'Marina and berths', to: '/marina' },
      ],
    },
    {
      title: 'Ashore',
      links: [
        { label: 'Events', to: '/events' },
        { label: 'News', to: '/news' },
        { label: 'Contact', to: '/contact' },
        { label: 'Style guide', to: '/styleguide' },
      ],
    },
  ],
  newsletter: { title: 'The club letter', body: 'Race notices, results and the events calendar, once a month.' },
  legal: '© 2026 Harbourline Club. A demonstration site.',
}

export const cta = {
  title: { sans: 'Your berth', serif: 'is waiting' },
  body: 'Apply for membership this winter and race with us in the centenary season.',
  primary: { label: 'Become a member', to: '/membership/apply' },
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
    { name: 'sail-in', token: '--animate-sail-in', cls: 'animate-sail-in', note: '1.6 s. The hero yacht arriving.' },
    { name: 'bob', token: '--animate-bob', cls: 'animate-bob', note: '7 s loop. The yacht at rest.' },
    { name: 'course', token: '--animate-course', cls: 'animate-course', note: '2.4 s. The dashed course drawing.' },
  ],
}
