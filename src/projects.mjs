// All site copy and image selections live here. Edit this file, then run `node src/build.mjs`.
// Image names refer to files in assets/img/<project>/<name>.webp (a -sm.webp twin is used on small screens).

export const site = {
  name: 'Hamed Shojaei',
  role: 'Brand designer',
  domain: 'https://hamedshojaei.com',
  email: 'shoojaei@gmail.com',
  instagram: 'https://www.instagram.com/hamedshojaie/',
  instagramHandle: '@hamedshojaie',
  year: 2026,
};

// Gallery block types:
//   full   { t:'full', img }                       one image across the page
//   wide   { t:'wide', img }                       one image inside the text column width
//   pair   { t:'pair', imgs:[a,b], ratio? }        two side by side (ratio crops both, e.g. '4/5')
//   trio   { t:'trio', imgs:[a,b,c], ratio? }
//   quad   { t:'quad', imgs:[a,b,c,d], ratio? }
//   video  { t:'video', src, ratio? , narrow? }   muted loop, plays when on screen
//   vpair  { t:'vpair', srcs:[a,b] }               two videos side by side
//   tall   { t:'tall', img }                       a long portrait image, centred and narrower
//   text   { t:'text', label, h, p }               a short chapter of the story

export const projects = [
  {
    slug: 'bodayga',
    name: 'BODAYGA',
    kind: 'Cannabis B2B marketplace identity',
    featured: true,
    heroVideo: 'loop-bodayga', heroRatio: '16/10',
    line: 'Designed for community, commerce and collaboration.',
    sector: 'B2B commerce, cannabis',
    scope: ['Brand strategy', 'Visual identity', 'App store visuals', 'Campaign', 'Events', 'Merchandise'],
    cover: 'neon-glass-shapes-on-black',
    hero: 'asset-14',
    intro:
      'The chairman of the board started with one request: BODAYGA should not look sober. It was entering a new market against other B2B platforms for cannabis dispensaries, and a sober brand would have looked like one more of them.',
    story: [
      { label: 'The idea', h: 'A busy <em>corner shop</em>.', p: 'BODAYGA is designed like a bodega, the small local shop that sells a bit of everything. It feels friendly and familiar, and you can find anything there. The main audience lives in the southern US states, and they made the link between “bodega” and “BODAYGA” straight away.' },
      { label: 'The system', h: 'A <em>world</em>, not a logo.', p: 'Competitors were polite and fairly formal, so BODAYGA dropped the politeness. Instead of a single mark, it got a world of colour and products, which lets the team produce every digital and print piece quickly.' },
    ],
    gallery: [
      { t: 'pair', imgs: ['holding-hand-phone', 'asset-22'], ratio: '1/1' },
      { t: 'quad', imgs: ['app-store-2868-1320-b-app-store-01', 'app-store-2868-1320-b-app-store-02', 'app-store-2868-1320-b-app-store-04', 'app-store-2868-1320-b-app-store-06'], ratio: '660/1434' },
      { t: 'full', img: 'asset-15' },
      { t: 'text', i: 1 },
      { t: 'trio', imgs: ['lighter-bofayga-postpro-copy', 'tote-bag-bofaga-copy', 'night-flash-t-shirt-mockup-copy'], ratio: '1/1' },
      { t: 'pair', imgs: ['jpg-asset-10', 'jpg-asset-9'], ratio: '4/5' },
      { t: 'full', img: 'asset-18' },
      { t: 'trio', imgs: ['assets-01', 'assets-03', 'assets-6'], ratio: '2211/819' },
      { t: 'pair', imgs: ['glowing-glass-icon-arrangement', 'wristbands-bodayga-copy'], ratio: '1/1' },
      { t: 'video', src: 'bodayga-motion', ratio: '1/1', narrow: true },
      { t: 'wide', img: 'asset-20' },
      { t: 'pair', imgs: ['jpg-asset-4', 'jpg-asset-7'], ratio: '16/11' },
    ],
  },
  {
    slug: 'maks',
    name: 'MAKS',
    kind: 'Power tool identity & packaging',
    featured: true,
    page: 'tools', // built by maksBody() in src/maks.mjs instead of the gallery
    heroVideo: 'loop-maks', heroRatio: '16/10',
    line: 'Packing 130 products with one grid.',
    sector: 'Power tools',
    scope: ['Visual identity', 'Packaging system', 'Grid tool', 'Soft wave tool'],
    cover: 'blower-carried',
    hero: 'blower-carried',
    intro:
      'MAKS sells power tools in Iran. More than five factories make its boxes, each with its own dieline and its own mistakes. I turned the packaging rules into a tool that checks them.',
    story: [],
    gallery: [],
  },
  {
    slug: 'ramzinex',
    name: 'Ramzinex',
    kind: 'Crypto exchange identity',
    featured: true,
    heroVideo: 'loop-ramzinex', heroRatio: '16/10',
    line: 'Gate to the future.',
    sector: 'Fintech, crypto exchange',
    scope: ['Research', 'Brand strategy', 'Visual identity', 'Campaign', 'Signage & wayfinding', 'Merchandise'],
    cover: 'use-the-provided-reference-image-as-the',
    hero: 'png-the-gate-as-crypto-exchange-identity',
    intro:
      'Crypto traders will switch exchanges overnight for a lower fee, but what they really want to know is whether their money is safe. Ramzinex’s founders studied at Sharif University, so the brand was built on academic trust.',
    story: [
      { label: 'The research', h: 'Ask the <em>market</em> first.', p: 'A brand perception survey came before any sketch. Traders were the biggest group and used the platform every day; miners barely appeared. So traders became the core audience, and the brand was written for them.' },
      { label: 'The idea', h: 'One <em>angle</em>, everywhere.', p: 'The logo’s corner comes from the angle of the Sharif University gate. A gate stands for knowledge, and it also marks a guarded entrance, the point where someone decides who gets in. For a platform selling safety, both readings mattered. A 5-degree tilt taken from that angle sets every frame, from the app to the office walls.' },
      { label: 'The strategic report', h: 'Read the <em>company</em> before the brand.', p: [
        'Before any design work, Mavaray wrote a strategic report on Ramzinex (May 2023) describing the brand as it stood from the inside. It was the first step of the Immersion phase: structured in-depth interviews with founders and senior managers, a DISC behavioural assessment and a CliftonStrengths talent assessment. Its premise is that a brand is made inside a company as much as outside it, so the gaps between what managers think, what the organisation actually does and what customers perceive have to be measured before they can be closed. At this stage the report describes; it prescribes nothing yet.',
        'Each unit was scored out of ten, and the company averaged 5.3. Technical (6.6) and operations (6.2) were strongest, with experienced leads, clear plans and fast, round-the-clock response. Support (6.1) shared knowledge well but lost staff quickly and was slow on live chat. Human resources (5.5) hired well and trained people, yet watched staff closely and had no employer brand or performance reviews. Public relations (5.25) reacted fast but had few media ties and little product knowledge. Product (4.7) worked hard without a lead or roadmap, and marketing (3.5), with no manager or plan, scored lowest.',
        'Some problems ran through every team: no written communication between supervisors, information that did not move between teams, no job descriptions, limits of authority or KPIs, and no mission, vision or values for the company as a whole. Marketing and product had little real say in decisions, and remote work had left part of the operations team distant from the company’s culture.',
        'The senior managers’ DISC results came out as code 6424, led by Dominance, which made up 85 percent of the results. That brings quick decisions, a focus on results, appetite for risk, accountability and candour. It also brings hard communication, weak soft skills, a need for control, reluctance to delegate, plans without clear aims and no successors in key roles. The report names the cost: wasted capital, missed opportunities, lost talent and potential left undeveloped.',
        'It ends with a roadmap in three phases. As-Is opens with a kickoff session and covers interviews, both assessments, a McKinsey 7S review and customer and market research. Meant-To-Be moves through SWOT and PESTEL to brand essence, mission, vision and values, then conceptual and strategic identity. Becoming turns that into brand personality, visual identity, guidelines and detailed design. The identity shown on this page is where that path led.',
      ] },
    ],
    gallery: [
      { t: 'full', img: 'png-asset-8-4x' },
      { t: 'pair', imgs: ['gemini-generated-image-edd93jedd93jedd9', 'glass'], ratio: '3/2' },
      { t: 'wide', img: 'png-a' },
      { t: 'text', i: 1 },
      { t: 'trio', imgs: ['asset-9', 'free-new-delhi-metro-poster-mockup-copy', 'outdoor-wayfinding-sign-mockup-copy'], ratio: '4/5' },
      { t: 'full', img: 'png-asset-13-4x' },
      { t: 'pair', imgs: ['asset-11', 'app-icon-copy'], ratio: '3/2' },
      { t: 'full', img: 'png-asset-25-4x' },
      { t: 'pair', imgs: ['gemini-generated-image-ftntqiftntqiftnt', 'gemini-generated-image-kzoh1vkzoh1vkzoh'], ratio: '16/10' },
      { t: 'trio', imgs: ['ramzinex-business-card-05-02-copy', 'iphone-pro-mockup-void-series-02-copy', 'ipad-pro-mockup-null-series-01-copy'], ratio: '1/1' },
      { t: 'pair', imgs: ['asset-8', 'torn-sticke-on-macbook'], ratio: '1/1' },
      { t: 'wide', img: 'asset-27' },
      { t: 'text', i: 2 },
    ],
  },
  {
    slug: 'letro',
    name: 'Letro',
    kind: 'App identity & web',
    heroVideo: 'loop-letro', heroRatio: '16/10',
    line: 'Sent isn’t proof.',
    sector: 'Digital product',
    scope: ['Visual identity', 'App icon', 'Website design'],
    cover: 'i-mac-copy',
    coverPos: '50% 50%',
    hero: 'i-mac-copy',
    intro:
      'Letro is a digital product with a sharp promise: sent isn’t proof. The identity gives it a stacked, folded mark in red and orange, built to stay legible at app-icon size and to lead a dark, direct website.',
    story: [],
    gallery: [
      { t: 'wide', img: 'artboard-1' },
      { t: 'full', img: 'ios-app-icon-mockup-iphone-16-pro-mockups-copy' },
      { t: 'wide', img: 'i-mac-copy' },
    ],
  },
  {
    slug: 'kaj-mehr',
    name: 'KAJ Mehr',
    kind: 'Travel brand identity',
    featured: true,
    line: 'Unmask the unknown.',
    sector: 'Travel & culture',
    scope: ['Brand idea', 'Visual identity', 'Campaign', 'Motion', 'Merchandise'],
    cover: 'cover-unmask',
    coverPos: '72% 50%',
    heroVideo: 'kaj-presentation', heroRatio: '16/9',
    intro:
      'Every culture has its masks, and every trip lets you try one on. KAJ Mehr is a travel brand built on that idea: the mark is a simple mask, and the campaign asks travellers to unmask the unknown and come home as the storyteller.',
    story: [
      { label: 'The campaign', h: 'Be the <em>storyteller</em>.', p: 'Each destination is introduced through its own mask, from Thailand and Japan to Venice and Sierra Leone. The lines stay short and the faces stay large, so the posters read across a street and the films hold on a phone.' },
    ],
    gallery: [
      { t: 'video', src: 'kaj-logo', ratio: '4/3', narrow: true },
      { t: 'tall', img: 'artboard-1-1' },
      { t: 'text', i: 0 },
      { t: 'pair', imgs: ['digital-screen-mockup-copy', 'free-suitcase-mockup-copy'], ratio: '3/2' },
      { t: 'trio', imgs: ['flag-v1-copy', 'premade-v-1-copy', 'stickers-mockup-copy'], ratio: '4/5' },
      { t: 'video', src: 'kaj-face', ratio: '16/9' },
    ],
    storyInGallery: true,
  },
  {
    slug: 'esparlous',
    name: 'ESPARLOUS',
    kind: 'Architecture & engineering identity',
    featured: true,
    heroVideo: 'esparlous-site', heroRatio: '4/3',
    line: 'Every element engineered.',
    sector: 'Architecture & engineering',
    scope: ['Visual identity', 'Stationery', 'Signage', 'Infographics', 'Brand book', 'Website film'],
    cover: 'id-card-v1',
    hero: 'artboard-1',
    intro:
      'ESPARLOUS is an architecture and engineering practice. Its identity is precise and calm: one deep green, a monospaced voice and a bracketed E that frames the name the way a drawing frames a building.',
    story: [
      { label: 'The system', h: 'Drawn like a <em>plan</em>.', p: 'Grids, hairlines and measured spacing carry over from the studio’s own drawings into letterheads, ID cards, binders and glass signage, so the office reads as one system from the front door to the final report.' },
    ],
    gallery: [
      { t: 'video', src: 'loop-esparlous', ratio: '16/10' },
      { t: 'pair', imgs: ['a4-letterhead-01-copy', '01-office-glass-mockup-recovered-copy'], ratio: '4/3' },
      { t: 'full', img: 'artboard-1-1' },
      { t: 'text', i: 0 },
      { t: 'trio', imgs: ['id-card-v1', 'id-card-v2', 'esparlous-binder-v3'], ratio: '4/3' },
      { t: 'pair', imgs: ['engineered-green-canvas-tote-bag', 'safety-helmet-mockup-1-copy'], ratio: '4/3' },
      { t: 'full', img: 'artboard-4' },
      { t: 'vpair', srcs: ['esparlous-brandbook', 'esparlous-plan'] },
      { t: 'pair', imgs: ['esparlous-signage-v1', 'psfiles-glass-vinyl-sticker-mockup-psd-copy'], ratio: '4/3' },
      { t: 'pair', imgs: ['fabric-in-box-mockup', 'time-line-v-5-copy'], ratio: '4/3' },
    ],
    storyInGallery: true,
  },
  {
    slug: 'rada-coin',
    name: 'Rada Coin',
    kind: 'Gold coin packaging',
    heroVideo: 'rada-film', heroRatio: '16/9',
    line: 'Parsian coins, sealed with care.',
    sector: 'Gold & collectibles',
    scope: ['Packaging', 'Certificate card', 'Product film'],
    cover: 'result-gemini-generated-image-qzhpi6qzhpi6qzhp',
    hero: 'rada-1-black-zoom',
    intro:
      'Rada Coin sells Parsian gold coins. The packaging is a laminated certificate card that holds the coin in place, with its weight, purity and licence set clearly in Persian, so the pack works as proof as much as presentation.',
    story: [
      { label: 'The design', h: 'Quiet lines, one bright <em>object</em>.', p: 'A fine radiating line pattern sits behind the coin and draws the eye to it. The card comes in a range of deep grounds, burgundy, black, navy and green, so the gold is always the brightest thing in the hand.' },
    ],
    gallery: [
      { t: 'pair', imgs: ['result-burgundy-rada-coin-collectible-package', 'result-luxury-rada-coin-card-packaging'], ratio: '4/5' },
      { t: 'full', img: 'result-keep-the-exact-framing-of-the-input-imag' },
      { t: 'quad', imgs: ['result-gemini-generated-image-razu2arazu2arazu', 'result-gemini-generated-image-eps2teeps2teeps2', 'result-gemini-generated-image-6y6ys46y6ys46y6y', 'result-gemini-generated-image-bx7oxmbx7oxmbx7o'], ratio: '912/1167' },
      { t: 'text', i: 0 },
      { t: 'video', src: 'loop-rada-coin', ratio: '16/10' },
      { t: 'pair', imgs: ['result-laminated-rada-coin-certificate-close-up', 'result-gemini-generated-image-cr36acr36acr36ac'], ratio: '4/5' },
      { t: 'pair', imgs: ['asset-2', 'result-0b4302f4-fe21-448f-8181-e105d347b54c'], ratio: '4/5' },
    ],
    storyInGallery: true,
  },
];

export const approach = [
  { n: '01', h: '<em>Ask</em> before drawing.', p: 'Ramzinex started with a perception survey, not a sketch. The answers showed that traders were the audience that mattered, so the brand speaks to them.' },
  { n: '02', h: 'One <em>idea</em>, everywhere.', p: 'The Sharif University gate gave Ramzinex a single angle. A 5-degree tilt then set every frame, from the app to the office walls.' },
  { n: '03', h: 'Built to <em>roll out</em>.', p: 'BODAYGA got a world of colour and products instead of a lone logo, so the team can make new digital and print pieces quickly.' },
];

export const capabilities = [
  'Brand strategy & research',
  'Visual identity systems',
  'Packaging',
  'Signage & wayfinding',
  'Campaigns & social',
  'App & web visuals',
  'Motion & presentation films',
];
