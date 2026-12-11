// Assets are served from ramp.design's own public CDN paths (same files the
// original site loads), so the clone renders pixel-identical media.
const CDN = 'https://ramp.design';

export const APPLY_URL =
  'https://jobs.ashbyhq.com/ramp?departmentId=9563e79e-148f-4f16-9766-4db85aded8b2';

/* ---------------------------------- hero ---------------------------------- */

const cardBase = `${CDN}/explorations/card-foundry/homepage-cards`;
// The designersBuild roster, in loop order (some faces only ship one side,
// so the verified file is used for both faces there).
export const HERO_CARDS = [
  { name: 'Rikin Patel', tone: 'dark', front: `${cardBase}/rikin-patel/surface-front.webp`, back: `${cardBase}/rikin-patel/surface-back.webp` },
  { name: 'Jason Li', tone: 'dark', bg: '#ffffff', front: `${cardBase}/jason-li/surface-back.webp`, back: `${cardBase}/jason-li/surface-back.webp` },
  { name: 'Liam Bolton', tone: 'dark', bg: '#ffffff', invert: true, front: `${cardBase}/liam-bolton/drawing-front.webp`, back: `${cardBase}/liam-bolton/drawing-front.webp` },
  { name: 'Kate Porter', tone: 'dark', bg: '#ffffff', front: `${cardBase}/kate-porter/drawing-back.webp`, back: `${cardBase}/kate-porter/drawing-back.webp` },
  { name: 'Joyce Jiang', tone: 'dark', front: `${cardBase}/joyce-jiang/surface-front.webp`, back: `${cardBase}/joyce-jiang/surface-back.webp` },
  { name: 'Azeem Segraves', tone: 'light', bg: '#1c1b19', front: `${cardBase}/azeem-segraves/surface-front-v2.webp`, back: `${cardBase}/azeem-segraves/surface-back-v2.webp` },
  { name: 'Celine Keomany', tone: 'light', bg: '#cf3527', contain: true, front: `${cardBase}/celine-keomany/surface-back.webp`, back: `${cardBase}/celine-keomany/surface-back.webp` },
  { name: 'Emily Pratt', tone: 'light', front: `${cardBase}/emily-pratt/surface-front.webp`, back: `${cardBase}/emily-pratt/surface-back.webp` },
  { name: 'Chris Rypkema', tone: 'dark', front: `${cardBase}/chris-ramp-card/surface-front.webp`, back: `${cardBase}/chris-ramp-card/surface-back.webp` },
  { name: 'Victor W', tone: 'dark', front: `${cardBase}/victor-w/skateboard/surface-front.webp`, back: `${cardBase}/victor-w/skateboard/surface-back.webp` },
  { name: 'Tiffany Zheng', tone: 'light', front: `${cardBase}/tiffany-zheng/resin-surface-tint.webp`, back: `${cardBase}/tiffany-zheng/resin-inclusions-back.webp` },
  { name: 'YZ', tone: 'dark', front: `${cardBase}/y-z/surface-front.webp`, back: `${cardBase}/y-z/surface-back.webp` },
  { name: 'Diego Zaks', tone: 'light', front: `${cardBase}/diego-zaks-infinity/polaroid-back.webp`, back: `${cardBase}/diego-zaks-infinity/polaroid-back.webp` },
  { name: 'Paul Jun', tone: 'dark', front: `${cardBase}/paul-jun/surface-front.webp`, back: `${cardBase}/paul-jun/surface-front.webp` },
  { name: 'Eleanor Ngai', tone: 'light', front: `${cardBase}/eleanor-ngai/surface-front.webp`, back: `${cardBase}/eleanor-ngai/surface-front.webp` },
  { name: 'Elizabeth Lin', tone: 'light', front: `${cardBase}/elizabeth-lin-v7/surface-front.webp`, back: `${cardBase}/elizabeth-lin-v7/surface-back.webp` },
  { name: 'Serena Li', tone: 'light', front: `${cardBase}/serena-li/surface-front.webp`, back: `${cardBase}/serena-li/surface-back.webp` },
];

/* ------------------------------- case studies ------------------------------ */

export const CASE_STUDIES = [
  {
    id: 'azeem-mic-wave', title: 'Azeem Mic Wave',
    src: `${CDN}/showcase/azeem-mic-wave.mp4`, poster: `${CDN}/showcase/posters/azeem-mic-wave.webp`,
    name: 'Azeem Segraves',
  },
  {
    id: 'penny', title: 'Penny',
    src: `${CDN}/showcase/penny.webm`, poster: `${CDN}/showcase/posters/penny.webp`,
    name: 'Bradley Ziffer', link: 'https://x.com/bradleyziffer/status/2064454501738627481',
  },
  {
    id: 'charts-glow-up', title: 'Charts Glow Up',
    src: `${CDN}/showcase/charts-glow-up.webm`, poster: `${CDN}/showcase/posters/charts-glow-up.webp`,
    name: 'Jon Howell',
  },
  {
    id: 'solar-system-teaser', title: 'CaseStudy SolarSystem Teaser',
    src: `${CDN}/showcase/CaseStudy_SolarSystem_Teaser.mp4`, poster: `${CDN}/showcase/posters/CaseStudy_SolarSystem_Teaser.webp`,
    name: 'Nicholas Ano, Kyla Arsadjaja, Jack Beveridge, Claire Chen, Alex Chimienti, Roan Collom, David Fetherston, Jon Howell, Emerline Ji, Paul Jun, Cristina Keane, Fons Mans, John Mock, Eleanor Ngai, Aodan Reddy, J.D. Reeves, Silas Reeves, Azeem Segraves, Diego Segura, Mark Weaver, Diego Zaks, Bradley Ziffer',
    link: 'https://x.com/PaulJun_/status/2090855329168871660',
  },
  {
    id: 'mobile', title: 'Mobile',
    src: `${CDN}/showcase/mobile.mp4`, poster: `${CDN}/showcase/posters/mobile.webp`,
    name: 'Rikin Patel',
  },
  {
    id: 'designing-onramp-2026', title: 'Designing OnRamp 2026',
    src: `${CDN}/blog/designing-onramp-2026/video/hero-less-honk.mp4`, poster: `${CDN}/blog/designing-onramp-2026/hero-less-honk.jpg`,
    name: 'Emily Pratt, Kevin Tomas, Shivani Soni, Karly Snajczuk, Natalie Hawkins, Jack Beveridge, Aodan Reddy, Deb Lyon, Chris Rypkema, Kyla Arsadjaja, Alaijah Hampton, Drew Minns, Brian Hicks, Tim Vance, Francesca Tenenbaum',
    link: 'https://ramp.design/blog/designing-onramp-2026',
  },
  {
    id: 'ramp-emerging-talent-demo', title: 'Ramp Emerging Talent Demo',
    src: `${CDN}/showcase/ramp-emerging-talent-demo.webm`, poster: `${CDN}/showcase/posters/ramp-emerging-talent-demo.webp`,
    name: 'Rikin Patel',
  },
  {
    id: 'stack-demo', title: 'Stack Demo',
    src: `${CDN}/showcase/stack-demo.webm`, poster: `${CDN}/showcase/posters/stack-demo.webp`,
    name: 'Amanda Alvich, Knowlton Anderson, Nicholas Ano, Jack Beveridge, Roan Collom, Gavin Cumine, Harry Dry, Tim Fellowes, David Fetherston, Eric Glyman, Jon Howell, John Ingle, Emerline Ji, Mary Jiang, Paul Jun, Zach Lieberman, Yuxin Luo, Fons Mans, John Mock, Graeme Mounsey, Eleanor Ngai, Stephen Ong, Victor Pires, Aodan Reddy, J.D. Reeves, Josiah Rubio, Azeem Segraves, Diego Segura, Anneliese Sloves, Francesca Tenenbaum, Mark Weaver, Chris Witmer, Dan Yang, Diego Zaks, Bradley Ziffer',
    link: 'https://x.com/tryramp/status/2063267919216463964',
  },
  {
    id: 'swag-sizzle', title: 'Copy Of Ramp Swag Sizzle Final',
    src: `${CDN}/showcase/Copy%20of%20Ramp%20Swag%20Sizzle-Final.webm`, poster: `${CDN}/showcase/posters/Copy%20of%20Ramp%20Swag%20Sizzle-Final.webp`,
    name: 'Romeo Alexander, Knowlton Anderson, Nicholas Ano, John Ingle, Aodan Reddy, Dahee Seminara, Anneliese Sloves, Karly Snajczuk, Shivani Soni, Meera Sundaramurthy, Xinhe Zhao',
  },
  {
    id: 'lovefinance', title: 'Lovefinance',
    src: `${CDN}/showcase/lovefinance.mp4`, poster: `${CDN}/showcase/posters/lovefinance.webp`,
    name: 'Nathan Allebach, Jack Beveridge, Sheena Demby, Tim Fellowes, Rida Hamidou, John Ingle, Terry Kerr, Kamil Leśniak, Nolan Lunsford, Cian Moore, Eleanor Ngai, Oliver O’Callaghan, Stephen Ong',
    link: 'https://ramp.com/lovefinance',
  },
  {
    id: 'agents-website-2', title: 'Agents Website 2',
    src: `${CDN}/showcase/agents-website-2.webm`, poster: `${CDN}/showcase/posters/agents-website-2.webp`,
    name: 'Pontus Abrahamsson & Viktor Hofte',
  },
  {
    id: 'tv', title: 'Tv',
    src: `${CDN}/showcase/tv.mp4`, poster: `${CDN}/showcase/posters/tv.webp`,
    name: 'Bao To',
  },
];

const byId = Object.fromEntries(CASE_STUDIES.map((c) => [c.id, c]));
export const cs = (id) => byId[id];

/* -------------------------------- life photos ------------------------------ */

// Photos are requested through ramp.design's image optimizer at display size
// (the original site does the same), keeping the globe light.
const G = `${CDN}/_next/image?url=%2Fgroup%2F_best-pics`;
const W = '.webp&w=640&q=75';
const img = (p) => `${G}${p}${W}`;
export const LIFE_PHOTOS = [
  { src: img('/events/demo-night-001'), caption: 'Demo Night at South Park Commons focused on internal design tools', ar: '1600 / 1060' },
  { src: img('/events/demo-night-005'), caption: 'Amber presenting at Demo Night', ar: '1600 / 1066' },
  { src: img('/events/dive-club-001'), caption: 'Dive Club Live hosted at Ramp HQ', ar: '1600 / 1067' },
  { src: img('/events/dive-club-004'), caption: 'Dive Club Live hosted at Ramp HQ', ar: '1600 / 1067' },
  { src: img('/events/dive-club-005'), caption: 'Dive Club Live hosted at Ramp HQ', ar: '1600 / 1067' },
  { src: img('/events/dive-club-006'), caption: 'Bradley sharing his custom game at Dive Club Live', ar: '1600 / 1067' },
  { src: img('/events/brand-futures-001'), caption: 'Paul Jun presenting at Brand Futures hosted at Ramp HQ', ar: '1600 / 1200' },
  { src: img('/events/IMG_8883'), caption: 'Bao showing off his cat exploration at Brand Futures', ar: '1200 / 1600' },
  { src: img('/field-trips/cooper-hewitt-001'), caption: 'Cooper Hewitt Museum field trip', ar: '1060 / 1600' },
  { src: img('/field-trips/cooper-hewitt-002'), caption: 'Cooper Hewitt Museum field trip', ar: '1600 / 1060' },
  { src: img('/field-trips/cooper-hewitt-003'), caption: 'Cooper Hewitt Museum field trip', ar: '1600 / 1060' },
  { src: img('/field-trips/cooper-hewitt-004'), caption: 'Cooper Hewitt Museum field trip', ar: '1060 / 1600' },
  { src: img('/field-trips/cooper-hewitt-005'), caption: 'Cooper Hewitt Museum field trip', ar: '1600 / 1060' },
  { src: img('/field-trips/config-002'), caption: 'Config 2026 in San Francisco', ar: '1200 / 1600' },
  { src: img('/field-trips/montana-001'), caption: 'Montana offsite', ar: '1600 / 1070' },
  { src: img('/field-trips/montana-002'), caption: 'Montana offsite', ar: '1600 / 1070' },
  { src: img('/field-trips/montana-003'), caption: 'Montana offsite', ar: '1600 / 1070' },
  { src: img('/field-trips/montana-004'), caption: 'Montana offsite', ar: '1600 / 1070' },
  { src: img('/field-trips/random-006'), caption: 'Supporting Zain at his race!', ar: '1200 / 1600' },
  { src: img('/learning/kelli-1'), caption: 'A workshop with Kelli Anderson on paper magic', ar: '1600 / 1200' },
  { src: img('/learning/kelli-2'), caption: 'A workshop with Kelli Anderson on paper magic', ar: '1600 / 1200' },
];

/* ------------------------------- how we build ------------------------------ */

const HWB = `${CDN}/landing/how-we-build/previews`;
export const POSTS = [
  { title: 'This is design at the most AI‑installed company', meta: 'Diego Zaks · Tommy Geoco', src: `${HWB}/tommy-diego.webm`, poster: `${HWB}/tommy-diego.jpg` },
  { title: 'How Anthropic, Every, & Ramp design with AI', meta: 'Bradley Ziffer · Dive Club', src: `${HWB}/designing-with-ai.webm`, poster: `${HWB}/designing-with-ai.jpg` },
  { title: 'The Michelin star brand vending machine', meta: 'Paul Jun · Dive Club', src: `${HWB}/dive-club-paul-jun.webm`, poster: `${HWB}/dive-club-paul-jun.jpg` },
  { title: 'Building with Cursor', meta: 'Catherine Wang · Elizabeth Lin', src: `${HWB}/catherine-elizabeth-cursor.webm`, poster: `${HWB}/catherine-elizabeth-cursor.jpg` },
  { title: 'Designing the fastest‑growing startup ever', meta: 'Diego Zaks · Dive Club', src: `${HWB}/dive-club-diego.webm`, poster: `${HWB}/dive-club-diego.jpg` },
  { title: 'Near‑instant research coaching is now possible—and it works', meta: 'Michelle Bejian Lotia · The ResearchOps Review', src: `${HWB}/michelle-research-coach.webm`, poster: `${HWB}/michelle-research-coach.jpg` },
  { title: 'The design layer you never notice', meta: 'Jon Howell · Months in Motion', src: `${HWB}/jon-howell-months-in-motion.webm`, poster: `${HWB}/jon-howell-months-in-motion.jpg` },
  { title: 'Ramp’s AI design process', meta: 'George Bugg · Sneak Peek', src: `${HWB}/george-ai-process.webm`, poster: `${HWB}/george-ai-process.jpg` },
  { title: 'The secret to building products people fall in love with', meta: 'Jon Howell · Column Five', src: `${HWB}/jon-howell-products.webm`, poster: `${HWB}/jon-howell-products.jpg` },
  { title: 'How to use Cursor for interactive prototypes, sound design, and data visualization', meta: 'Elizabeth Lin · How I AI', src: `${HWB}/cursor-prototypes.webm`, poster: `${HWB}/cursor-prototypes.jpg` },
  { title: 'Disappearing interfaces and the culture of velocity', meta: 'Diego Zaks · Off Topic', src: `${HWB}/diego-disappearing-interfaces.webm`, poster: `${HWB}/diego-disappearing-interfaces.jpg` },
  { title: 'Brand building for the AI era', meta: 'Paul Jun · AirOps Next', src: `${HWB}/paul-jun-brand-building.webm`, poster: `${HWB}/paul-jun-brand-building.jpg` },
];
