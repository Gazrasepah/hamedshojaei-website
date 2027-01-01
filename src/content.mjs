// All copy, layouts and picture choices for the site. Edit this file, then run `node src/build.mjs`.
// The layout follows the Figma page "Website UI — grid edition (Jan 2027)".
//
// Pictures are named <project>/<name>. Each has two crops: assets/img/<project>/<name>.webp for wide
// screens and <name>-m.webp for phones. Films are assets/video/<name>.mp4 with a <name>.jpg poster.
//
// A project page is a list of blocks:
//   full(pic)            one picture, 16:9
//   strip(pic, w, h)     one picture at its own ratio
//   pair(shape, a, b)    two side by side; shape is 'sq', '43', 'tall', 'r109' (10:9) or 'r74' (7:4)
//   stack(tall, a, b)    a tall picture on the left, two flat ones on the right
// A pic is p(name, alt) for a still or v(name, alt) for a film. Add `fit: '#colour'` to a pic
// to show it whole on that colour instead of filling the box.

export const site = {
  name: 'Hamed Shojaei',
  domain: 'https://hamedshojaei.com',
  email: 'shoojaei@gmail.com',
  instagram: 'https://www.instagram.com/hamedshojaie/',
  handle: '@hamedshojaie',
  desc: 'Hamed Shojaei is a brand designer and co-founder of BUUMI Design Space. He started in Tehran and is now based in the Netherlands.',
};

const p = (name, alt) => ({ name, alt });
const v = (name, alt) => ({ name, alt, film: true });
const full = (a) => ({ t: 'full', pics: [a] });
const strip = (a, w, h, mw = 350, mh = Math.round((350 * h) / w)) => ({ t: 'strip', pics: [a], w, h, mw, mh });
const pair = (shape, a, b) => ({ t: 'pair', shape, pics: [a, b] });
const stack = (tall, a, b) => ({ t: 'stack', pics: [tall, a, b] });

export const intro = ['Brand designer, co-founder of BUUMI Design Space.', 'Started in Tehran, now based in the Netherlands.'];
export const playIntro = ['Tools, objects and tests.', 'Some came out of client work, some are concepts.'];

// In the order of the "next project" link at the foot of each page.
// `hidden: true` keeps a project off the whole site: its page, cards, client lists and pictures. Delete the line to show it.
export const projects = [
  {
    slug: 'letro', name: 'Letro', field: 'Tech', line: 'A letter, folded into a messaging brand',
    hero: p('hoarding', 'Red Letro hoarding along a building, with the app shown on two phones'),
    credits: [['Project', 'Letro'], ['Role', 'Logo, identity, design strategy'], ['Studio', 'BUUMI Design Space'], ['Product UI', 'Letro’s UI team'], ['Year', '2024']],
    story: [
      'Letro, a Swiss messaging platform, gives law firms one secure line to their clients. It asked for the authority of a signed paper letter.',
      'You fold a letter to keep it private, so a sheet with two folds carries the L. Banks print a tint inside envelopes. I brought it into the app, where it covers private details instead of black dots.',
    ],
    blocks: [
      pair('sq', v('letro-reveal', 'Film of the Letro identity: a folded sheet becomes the mark, ending on “You fold a letter to keep it private.”'), v('letro-splash', 'The Letro splash screen: a red security tint, then a sheet that folds into the mark')),
      stack(v('letro-app', 'Letro app screen: the security tint lifts from a sealed letter, shows its private details and covers them again'), p('letterhead', 'The Letro mark seen through a thin sheet of letterhead'), p('icon', 'Letro app icon on a phone')),
      full(p('patterns', 'Eight security patterns drawn for Letro')),
      pair('43', p('site', 'Letro website on a desktop screen'), p('stand', 'Letro exhibition stand in red and black')),
      stack(v('letro-sheet', 'A formal letter on Letro letterhead, folding and opening again'), p('brochure', 'Letro lightbox standing on a dark red floor'), p('stage', 'Conference stage with the line “Zero-Knowledge Technology”')),
      { t: 'board' },
    ],
    parts: [
      ['The fold', 'You fold a letter to keep it private. A sheet with two folds carries the L.'],
      ['The security tint', 'Banks print a tint inside envelopes. In the app it covers private details until you open them.'],
      ['What we dropped', 'A stamp and an envelope. Both pointed too directly at the letter and left no room to grow.'],
    ],
  },
  {
    slug: 'maks', name: 'MAKS', field: 'Retail', line: '130 boxes on one grid',
    hero: p('carried', 'A worker in orange overalls carrying a MAKS blower box'),
    credits: [['Project', 'MAKS'], ['Role', 'Identity, packaging system, grid tool'], ['Market', 'Iran'], ['Year', 'Since 2023']],
    story: [
      'MAKS sells power tools in Iran. More than five factories make its boxes, each with its own dieline and its own mistakes.',
      'I turned the packaging rules into a tool. It reads the factory file, draws the grid on the real cut and fills every panel from one row of a spreadsheet. The box updates and nobody touches the artwork.',
    ],
    blocks: [
      strip(p('grid', 'The MAKS grid drawn on a flat box dieline'), 1296, 611),
      strip(p('filled', 'The same dieline with every panel filled'), 1296, 611),
      full(p('tool', 'The grid tool, with its settings beside a finished box layout')),
      pair('43', p('corner', 'Corner of a MAKS box where the orange wave meets two sides'), p('trolley', 'MAKS boxes stacked on a red trolley')),
      full(p('softness', 'The softness limit tool, showing how tight a MAKS curve can turn')),
      stack(p('sticker', 'MAKS line sticker on a phone in a shirt pocket'), p('wave', 'Soft Wave, the tool that draws the MAKS line'), p('magnet', 'MAKS line as a fridge magnet holding up a drawing')),
    ],
    parts: [
      ['Side panel too narrow', 'The spec table moves to the back.'],
      ['Barcode under 29.8 mm', 'The tool warns you to rotate the barcode or move it to the bottom flap.'],
      ['The softness limit', 'The bend radius stays above 0.55 of the stroke. Pull a wave too tight and the tool widens it.'],
    ],
  },
  {
    slug: 'esparlous', name: 'Esparlous', field: 'Architecture', line: 'A brand drawn from the dimension line',
    hero: p('window', 'Green glass wall with the line “Every Element Engineered”'),
    credits: [['Project', 'Esparlous'], ['Role', 'Creative direction, identity'], ['Studio', 'BUUMI Design Space'], ['Work', 'Visual identity, signage'], ['Year', '2024–26']],
    story: [
      'Esparlous coordinates the design of stadiums, towers and airports. It had outgrown its identity and needed a brand as exact as its drawings.',
      'A dimension line marks where a measurement starts and stops. We set one around the name, so the logo reads as a measured object. The same line turns into arrows, carries the signs and holds the handles of a bag.',
    ],
    blocks: [
      full(v('esparlous-plan', 'A floor plan drawing itself into the Esparlous logo')),
      stack(p('signs', 'Esparlous sign icons, each drawn from the dimension line'), p('second', 'Two Esparlous business cards on a green cutting mat'), p('third', 'Green Esparlous box with a green card on top')),
      full(v('esparlous-book', 'Spreads from the Esparlous brand guideline')),
      pair('sq', p('badge', 'Esparlous staff badge on a green lanyard'), p('title-block', 'Title block of an Esparlous technical drawing')),
      pair('sq', v('esparlous-line', 'Esparlous film: the dimension line measures the name, stadiums and an airport'), v('esparlous-pictograms', 'Esparlous pictograms changing one after another')),
      full(p('wide', 'Esparlous slide showing Al Thumama Stadium at night')),
      pair('sq', p('post-stadium', 'Stadium roof with a dimension line around it: “Where complexity meets control.”'), p('post-clock', 'Clock face with a dimension circle: “Shaping the future, one structure at a time.”')),
      pair('sq', p('fifth', 'Esparlous bag drawn flat, its handles made from the dimension line'), p('sixth', 'Three Esparlous floor signs in white, green and black')),
      full(v('esparlous-template', 'Slides of the Esparlous presentation template changing one after another')),
    ],
    parts: [
      ['The line', 'A dimension line marks where a measurement starts and stops. We set one around the name.'],
      ['The grid', 'The full logo sits on 57 by 7 units. In print it can go down to 4 mm high.'],
      ['The system', 'I directed the set so the in-house designers could extend it from the guideline.'],
    ],
  },
  {
    slug: 'kaj-mehr', name: 'Kaj Mehr', field: 'Travel', line: 'A travel agency that hands you a mask',
    hero: v('kaj-wood', 'The Kaj Mehr mask in wood, leather, blue tile and mirror, ending on the logo'),
    credits: [['Project', 'Kaj Mehr'], ['Role', 'Creative direction, strategy, identity'], ['Studio', 'BUUMI Design Space'], ['Year', '2024']],
    story: [
      'Kaj Mehr, a travel agency in Tehran, sells trips most people have never heard of. It asked for a brand that could stop you in a crowded street.',
      'Who books a strange trip? Someone who wants to leave their usual self at home. So we gave Kaj Mehr a mask. Many ritual masks are sacred, so we borrowed none. We drew an oval face and two eyes that any traveller can claim, with a pine tree for a nose. Kaj is Persian for pine.',
    ],
    blocks: [
      full(v('kaj-masks', 'Film of ritual masks from many cultures, ending on “Unmask the unknown”')),
      strip(p('banner', 'Brown Kaj Mehr banner: “Be the storyteller.”'), 1296, 367),
      stack(p('unmask', 'Metro poster of a traveller in a sleep mask: “Unmask the unknown.”'), p('flat-a', 'Kaj Mehr wall in the street: “Unmask the Unknown.”'), v('kaj-face', 'Study of facial expressions that led to the mask')),
      pair('tall', v('kaj-venice', 'Kaj Mehr poster for Venice: “Change your scenery. Change your soul.”'), p('letter', 'A letter on Kaj Mehr stationery')),
      stack(p('keytag', 'Kaj Mehr key tag clipped to a backpack'), p('flat-c', 'Black Kaj Mehr card with the mask, on teal'), p('flat-d', 'Kaj Mehr poster in an airport: “You are about to meet someone new. It’s you.”')),
    ],
    parts: [
      ['A mask of no one', 'Many ritual masks are sacred, so we borrowed none. Any traveller can claim ours.'],
      ['The pine', 'The nose of the mask is a small pine tree, trunk included.'],
      ['Unmask the unknown', 'In the 2026 campaign concept the mask sits on a sleep mask. You take it off when the plane lands.'],
    ],
  },
  {
    slug: 'ramzinex', name: 'Ramzinex', field: 'Finance', line: 'A university gate for a crypto exchange',
    hero: p('hero', 'Ramzinex key visual: “Gate to the future.” beside a glowing glass gate'),
    credits: [['Project', 'Ramzinex'], ['Role', 'Design lead, team of four'], ['Studio', 'Mavaray'], ['Work', 'Visual identity, events, campaign, signage'], ['Year', '2024']],
    story: [
      'Ramzinex, a crypto exchange in Iran, asked users to trust it with their money. We sent them back to university.',
      'The founders studied at Sharif University, so we built on its gate. It stands for knowledge, and someone decides who gets in. We took its five-degree slope and tilted frames, signs, gift boxes and the office interior by it.',
    ],
    blocks: [
      {
        t: 'idea', title: 'The idea', lead: 'Is my money safe here? Traders doubt every exchange.',
        gate: p('gate', 'The gate of Sharif University, a drawing of its five-degree slope, and the two lines taken from it'),
        gateCap: 'The gate of Sharif University, its five-degree slope, and the two lines we kept.',
        map: p('colour-map', 'Rival brand colours placed on a colour wheel'), mapCap: 'Rival brand colours, mapped by hue.',
        cards: [
          ['A guarded door', 'Students know this gate on sight. It stands for knowledge, and someone decides who gets in.'],
          ['Five degrees', 'We took the slope of the gate and tilted frames, signs, gift boxes and the office by it.'],
          ['Its own orange', 'Ramzinex already sat in the quietest part of the map. We refined its colour to #FF9F00.'],
        ],
      },
      pair('43', p('second', 'Ramzinex poster with the gate of Sharif University'), p('pin', 'Gold Ramzinex gate pin on dark blue cloth')),
      { ...strip({ ...v('ramzinex-colour', 'The Ramzinex colour scale and its five-degree slope, in motion'), fit: '#1e1e1e' }, 1296, 729, 350, 350) },
      stack(p('tall', 'Ramzinex metro poster: “Next stop: Sharif University.”'), p('flat-a', 'Ramzinex app icon on a phone'), p('flat-b', 'Ramzinex wayfinding sign at night')),
      full(p('wide', 'Drawings of the Ramzinex building front, signs and booths')),
      full(p('loading', 'Ramzinex loading animation on a phone, with its frames drawn beside it')),
      { t: 'pair', shape: 'r109', pics: [p('sq-a', 'Ramzinex ad: “You passed harder exams than choosing an exchange.”'), p('sq-b', 'Three Ramzinex staff badges')] },
      strip(p('hoodies', 'The Ramzinex team in branded hoodies and masks'), 1296, 488),
    ],
  },
  {
    slug: 'mel-and-moj', name: 'Mel & Moj', field: 'Fashion', line: 'A fox that finds its place on clothes',
    hero: p('hero', 'Yellow Mel & Moj fabric tab on black cloth'),
    credits: [['Project', 'Mel & Moj'], ['Role', 'Senior designer'], ['Studio', 'Vand International'], ['Work', 'Logo refinement, stationery, tags, logo placement'], ['Year', '2022']],
    story: [
      'Mel & Moj makes sportswear in Iran. Its fox had to work on a collar, a hang tag, a sneaker and a shoe box.',
      'The brand already had its mark: two ears and a chin, drawn in a single stroke. I helped refine it, then worked out where it sits on what people wear. You find it inside the collar, on a fabric tab, on a wristband and down the heel of a shoe.',
    ],
    blocks: [
      stack(p('tall-a', 'Tennis player with the fox on shirt and wristband'), p('flat-a', 'Mel & Moj hang tag on a printed T-shirt'), p('flat-b', 'Mel & Moj neck label inside a black shirt')),
      full(p('wide-a', 'Black Mel & Moj shoe boxes on yellow')),
      stack(v('mel-run', 'Mel & Moj film: “You run the game”'), p('flat-c', 'White sneakers with the fox down the heel'), p('flat-d', 'Eight Mel & Moj hang tags, front and back')),
      full(p('wide-b', 'Runners passing a Mel & Moj street hoarding')),
      stack(p('tall-b', 'Woman carrying a yoga mat in a Mel & Moj tote'), p('flat-e', 'Mel & Moj shop counter in front of a yellow wall'), p('flat-f', 'Mel & Moj shop front with a white fox on the window')),
      pair('tall', p('stud', 'Fox ear stud, a concept for Mel & Moj'), p('tall-c', 'Woman in a white cap and top against a blue wall')),
      pair('tall', p('tall-d', 'Tennis shoes with the fox on the tongue'), p('tall-e', 'Runner seen from below, with the Mel & Moj logo')),
      pair('r74', p('ring-hand', 'Fox ring worn on a hand, a concept'), p('ring-box', 'Open silver ring with a polished fox at each end, a concept')),
    ],
    parts: [
      ['One line', 'Two ears and a chin, drawn in a single stroke. We kept the client’s fox and corrected it.'],
      ['Close to the body', 'It sits inside the collar, on a fabric tab, on a wristband and down the heel of a shoe.'],
      ['Two sides', 'Turn the tag over. The fox sits on one side and Vand’s tagline on the other.'],
    ],
  },
  {
    slug: 'bodayga', name: 'Bodayga', field: 'Retail', line: 'A cannabis marketplace as a corner shop',
    hero: p('hero', 'Bodayga trade fair stand: “High there!”'),
    credits: [['Project', 'Bodayga'], ['Role', 'Visual identity, banners, campaigns'], ['Studio', 'BUUMI Design Space'], ['Market', 'United States'], ['Time', 'Under two weeks']],
    story: [
      'Bodayga is a cannabis marketplace in the US. The chairman gave us one rule: it should not look sober.',
      'We dressed the platform as a bodega, the corner shop where you know the owner and find a bit of everything. Leaf, joint, pipe, lighter, spark and smoke form the mark, and each one works alone. We layered the shapes in full colour and let them collide.',
    ],
    blocks: [
      pair('sq', p('glass', 'Six glowing glass objects: spark, joint, leaf, lighter, smoke and pipe'), p('tote', 'Bodayga tote bag: “My other bag is full of munchies”')),
      full(p('lighters', 'Two Bodayga lighters beside the line “Please return to sender.”')),
      strip(p('strip', 'Bodayga banner: “The ultimate cannabis experience”'), 1296, 447),
      stack(p('tall', 'T-shirt with the Bodayga mark'), p('flat-a', 'Bodayga ad on a phone held out to the camera'), p('flat-b', 'Bodayga app home screen')),
      pair('sq', p('sq-a', 'Three Bodayga wristbands: “Pass it on.”'), p('sq-b', 'Set of Bodayga banners and posts')),
      pair('sq', p('sq-c', 'Orange Bodayga ashtray: “Ask me anything.”'), p('sq-d', 'Bodayga app icon on a phone')),
    ],
    parts: [
      ['The name', 'Buyers in the southern US states heard “bodega” in Bodayga straight away. We built on that.'],
      ['Six objects', 'Leaf, joint, pipe, lighter, spark and smoke. They form the mark, and each one works alone.'],
      ['No politeness', 'Rival brands looked formal. We layered our shapes in full colour and let them collide.'],
    ],
  },
  {
    hidden: true,
    slug: 'nic', name: 'NIC', field: 'Finance', line: 'One square, stacked into a national brand',
    hero: p('flags', 'Three NIC banners in blue and white against the sky'),
    credits: [['Client', 'National Informatics Corporation'], ['Market', 'Iran'], ['Work', 'Visual identity']],
    story: [
      'NIC is the National Informatics Corporation. Its brand is built from one square.',
      'Stack the squares and you get the mark. Spread them out and they cover binders, calendars, conference banners and a gift card.',
    ],
    blocks: [
      stack(p('tall', 'NIC billboard: “One step ahead of Pacemaker”'), p('flat-a', 'NIC poster for a point of sale terminal'), p('flat-b', 'Blue NIC binder with a pattern of squares')),
      full(p('wide-a', 'Open NIC brochure in blue and violet')),
      pair('43', p('a', 'Blue NIC paper bag with a pattern of squares'), p('b', 'NIC staff badge')),
      pair('43', p('c', 'Two NIC conference banners in Persian'), p('d', 'Two black NIC conference banners on blue')),
      full(p('wide-b', 'Three NIC social posts: “Hosting the future.”')),
    ],
  },
  {
    hidden: true,
    slug: 'vaultec', name: 'Vaultec', field: 'Architecture', line: 'Two corners that frame an architecture practice',
    hero: p('hero', 'Two Vaultec notebooks, magenta and black'),
    credits: [['Client', 'Vaultec Architecture'], ['Work', 'Visual identity']],
    story: [
      'Vaultec is an architecture practice. The L and the T in its name are two corners, and together they make a frame.',
      'The frame holds project names on drawing tubes, stretches into perspective on notebook covers and shrinks to a lapel pin.',
    ],
    blocks: [
      strip(p('strip-a', 'Vaultec logo over a golden frame above the clouds'), 1296, 314),
      pair('sq', p('a', 'Three Vaultec drawing tubes'), p('b', 'Magenta Vaultec staff badge')),
      strip(p('strip-b', 'The Vaultec corners stretched into different perspectives'), 1296, 475),
      full(p('wide', 'Vaultec pin on a blue lapel')),
    ],
  },
  {
    slug: 'rada-coin', name: 'Rada Coin', field: 'Retail', line: 'Gold coins, sealed as proof',
    hero: p('hero', 'Green Rada Coin card with a gold Parsian coin'),
    credits: [['Client', 'Rada Coin'], ['Work', 'Packaging, certificate card, product film']],
    story: [
      'Rada Coin sells Parsian gold coins. A laminated card holds the coin in place and carries its weight, purity and licence in Persian.',
      'A pattern of fine radiating lines sits behind the coin and draws the eye to it. The card comes in burgundy, black, navy and green, so the gold stays the brightest thing in the hand.',
    ],
    blocks: [
      pair('tall', p('a', 'Burgundy Rada Coin card'), p('b', 'Black Rada Coin card')),
      full(p('wide', 'Black Rada Coin envelope, open and closed')),
      pair('tall', p('c', 'Navy Rada Coin card'), p('d', 'A finger over the lock on a Rada Coin card')),
      pair('tall', p('e', 'Corner of a black Rada Coin card'), p('f', 'Rada Coin product page on a laptop')),
      {
        t: 'result', title: 'Result',
        numbers: [['4.5', 'Rating on Digikala', 'star'], ['1,087', 'Buyers'], ['93.8%', 'Satisfied'], ['591', 'Written reviews']],
        quotes: [
          '“One of the best Parsian coins I’ve bought. First, the packaging was excellent.”',
          '“So nicely and elegantly packed. Each gram coin came with a sales invoice and its own envelope.”',
          '“Packaging and delivery were excellent.”',
        ],
        by: 'Digikala buyer, 2026',
        summary: 'Digikala’s own summary of the reviews lists four strengths: build quality, the stamp and signature on the coin, the design, and packaging that suits a gift or an investment. Reviewers also flagged a price above the market and a surface that scratches.',
      },
    ],
  },
];

// The eight panels of the Letro concept board.
export const board = {
  title: 'Concept elements', sub: 'Concept extension, 2026',
  items: [
    ['Letter states', 'The symbol builds up as the letter moves. One sheet when sent, the full symbol when signed.'],
    ['Message tint', 'The text draws its own tint. One changed digit draws another, and the app flags it.'],
    ['Proof sheet', 'The app record as a formal letter the firm can file. It keeps the header, the ID and the times.'],
    ['Invitation letter', 'The first letter comes on paper. The client scratches off the same tint that hides details in the app.'],
    ['Folding letter', 'The letter opens fold by fold. Each fold matches a status the sender sees.'],
    ['Letters list', 'The state glyphs at list size, in the tabs and chips the app already uses.'],
    ['Sender mark', 'A folded corner means Letro checked the passport. A dashed crease means the check is open.'],
    ['Shared letterhead', 'Each firm colours its own header. The Letro strip stays in the same place.'],
  ],
};

// Home grid: three columns on wide screens. `m` is the card's place in the single column on phones.
// Shapes: '169', '11', '45', '34', or [w, h] with an optional phone shape in `ms`.
// `moves: [slug, column]` sends a card to that column while the named project is hidden, so the columns stay even.
const c = (to, shape, m, pic, extra = {}) => ({ to, shape, m, pic, ...extra });
export const work = [
  [
    c('letro', '45', 1, v('card-letro', 'A white sheet folding into the Letro mark, on red')),
    c('esparlous', '169', 4, p('cards/esparlous', 'Green glass wall with the line “Every Element Engineered”')),
    c('mel-and-moj', '45', 7, v('mel-run', 'Man in sportswear sitting behind a net')),
    c('nic', '169', 9, p('cards/nic', 'NIC banners against the sky')),
  ],
  [
    c('maks', '169', 2, p('cards/maks', 'A worker carrying a MAKS box')),
    c('kaj-mehr', '34', 5, v('kaj-venice', 'Kaj Mehr poster for Venice')),
    c('ramzinex', '169', 8, p('cards/ramzinex', '“Gate to the future.” beside a glowing gate')),
    c('vaultec', [416, 308], 10, p('cards/vaultec', 'Vaultec logo over a golden frame above the clouds'), { ms: '11' }),
  ],
  [
    c('bodayga', '11', 3, p('cards/bodayga', 'Six glowing glass objects')),
    c('rada-coin', '45', 6, p('cards/rada-coin', 'Gold Parsian coin sealed in a black card')),
    c('maks', '169', 11, p('cards/grid-generator', 'The grid tool with a MAKS box laid out'), { name: 'Grid Generator', tag: 'Close-up', line: 'The tool that lays out every MAKS box', moves: ['vaultec', 1] }),
    c('mel-and-moj', '11', 12, p('cards/fox-jewellery', 'Open silver ring with a fox at each end'), { name: 'Fox jewellery', tag: 'Close-up', line: 'The Mel & Moj fox, in silver and gold' }),
  ],
];

export const play = [
  [
    c('maks', '169', 1, p('play/softness', 'The softness limit tool'), { name: 'The softness limit', line: 'How tight a MAKS curve can turn' }),
    c('mel-and-moj', '34', 4, p('play/earring', 'Gold fox earring'), { name: 'Fox earring', line: 'One gold line, a concept for Mel & Moj' }),
    c('kaj-mehr', '169', 9, v('kaj-face', 'Face expressions changing'), { name: 'Face study', line: 'Expressions we studied for the Kaj Mehr mask' }),
  ],
  [
    c('kaj-mehr', '45', 2, p('play/keytag', 'Kaj Mehr key tag on a backpack'), { name: 'Key tag', line: 'Kaj Mehr, clipped to a backpack' }),
    c('letro', '11', 6, p('play/letterhead', 'The Letro mark through a thin sheet'), { name: 'Letro letterhead', line: 'The mark, seen through a thin sheet' }),
    c('mel-and-moj', '169', 8, p('play/ring', 'Open silver fox ring'), { name: 'Open ring', line: 'A polished fox at each end' }),
  ],
  [
    c('maks', '169', 3, p('play/wave', 'Soft Wave, a tool for drawing the MAKS line'), { name: 'Soft Wave', line: 'Drag a line and export it as SVG, GIF or MP4' }),
    c('maks', '11', 5, p('play/magnet', 'MAKS fridge magnet'), { name: 'Fridge magnet', line: 'The MAKS line, holding up a drawing' }),
    c('maks', '45', 7, p('play/sticker', 'MAKS phone sticker in a shirt pocket'), { name: 'Phone sticker', line: 'The same line, out of a shirt pocket' }),
  ],
];

export const numbers = {
  title: 'Numbers behind the work',
  note: 'Letro shared its platform figure. The rest come from the projects themselves.',
  items: [
    ['Letro', '85', 'client organisations on the platform'],
    ['MAKS', '130', 'products packed on one grid'],
    ['Ramzinex', '5°', 'slope, measured on the university gate'],
    ['Esparlous', '4 mm', 'the smallest the full logo goes in print'],
    ['Bodayga', '6', 'objects that make up the mark'],
  ],
};

export const filters = ['Tech', 'Finance', 'Architecture', 'Travel', 'Fashion', 'Retail'];

// Each tile: picture, place on the 1296×672 desktop mosaic, place on the 350×596 phone mosaic (or null).
// A fourth entry names the project a picture belongs to and the picture that stands in while it is hidden.
export const mosaic = [
  [p('about/pin', 'Gold Ramzinex gate pin'), [0, 0, 204, 142], [179, 496, 171, 100]],
  [p('about/patterns', 'Letro security patterns'), [218, 0, 276, 142], null],
  [p('about/hoodies', 'The Ramzinex team in branded hoodies'), [0, 156, 494, 252], [0, 202, 350, 178]],
  [p('about/trolley', 'MAKS boxes on a trolley'), [0, 422, 276, 250], [179, 388, 171, 100]],
  [p('about/tote', 'Bodayga tote bag'), [290, 422, 204, 250], [0, 388, 171, 208]],
  [p('about/stadium', 'A stadium lit at night'), [508, 0, 422, 221], null],
  [p('about/unmask', 'Kaj Mehr metro poster'), [944, 0, 204, 221], null],
  [p('about/stud', 'Fox ear stud'), [1162, 0, 134, 103], null],
  [p('about/booklet', 'Blue NIC booklet'), [1162, 117, 134, 104], null, ['nic', p('play/magnet', 'MAKS fridge magnet')]],
  [p('about/lighters', 'Bodayga lighters: “Please return to sender.”'), [508, 235, 788, 437], [0, 0, 350, 194]],
];

export const about = {
  text: [
    'I start each project with one question: who is this for? I’m Hamed Shojaei, a brand designer based in the Netherlands.',
    'I co-founded BUUMI Design Space in Tehran and led a design team of four to six at Mavaray, a brand strategy agency. I studied graphic design, then philosophy.',
    'Ramzinex asked people to trust an exchange with their money. Its founders studied at Sharif University, so I started at the university gate.',
    'MAKS has 130 products and more than five box factories. I turned the packaging rules into a tool, so nobody touches the artwork.',
  ],
  services: ['Brand strategy', 'Visual identity', 'Packaging systems', 'Signage', 'Campaigns', 'Motion'],
  studios: [['BUUMI Design Space', 'Co-founder'], ['Mavaray', 'Design lead'], ['Vand International', 'Senior designer']],
  tools: [['Grid Generator', 'MAKS'], ['Soft Wave', 'MAKS']],
};
