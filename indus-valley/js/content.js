/* Indus Valley Time Travel: words, questions, places, finds and the city walk. Read by ../shared/kit.js and js/explore.js.
   Dates are approximate. Imagined scenes are always labelled "Artist's idea, based on evidence". */
window.SITE = {
  title: 'Indus Valley Time Travel',
  subject: 'History',
  ages: '11–13',
  minutes: 40,
  exploreLabel: 'Time travel',
  exploreJourney: 'Walk a city, dig for finds, make a seal and weigh the evidence',
  winLine: 'You think like an archaeologist: you know what the evidence shows, and what is still a guess.',
  guide: 'Dr Kavya',
  artist: 'Artist\'s idea, based on evidence',

  opening: {
    q: 'How do we learn about people whose writing nobody can read?',
    lead: 'About 4,500 years ago, some of the biggest cities in the world stood beside the Indus river. Their people wrote, but nobody today can read their writing. Join Dr Kavya, an archaeologist, to find out how we know so much about them anyway.'
  },

  predict: {
    q: 'If nobody can read their writing, how can we learn about the Indus people?',
    options: ['We can\'t learn anything', 'From the things they left behind: buildings, tools and objects', 'From stories written by people who met them'],
    revealAfter: 1,
    answer: 'From the things they left behind.',
    explain: 'Archaeologists study buildings, streets, drains, tools, toys, jewellery and seals. These objects are evidence. From them we can work out how the cities were planned, what people made and who they traded with, even without reading a word.'
  },

  lessons: [
    {
      title: 'Who were the Indus people?',
      art: 'mapArt',
      body: '<p>The Indus Valley Civilisation grew up along the Indus river and nearby rivers, in what is now Pakistan and north-west India.</p><p>Its great cities were at their height from about 2600 to 1900 BCE, roughly 4,500 years ago. That is around the same time as the pyramids of Egypt.</p><p>Archaeologists have found more than a thousand Indus sites. Famous cities include Harappa, Mohenjo-daro, Dholavira, Lothal, Rakhigarhi and Kalibangan.</p>',
      check: { q: 'About how long ago were the big Indus cities at their height?', options: ['About 450 years ago', 'About 4,500 years ago', 'About 45,000 years ago'], answer: 1,
        hint: 'Around 2600 to 1900 BCE. Add about 2,000 years to get to today.', explain: '2600 BCE was about 4,600 years ago, so "about 4,500 years ago" is right.' }
    },
    {
      title: 'Planned cities',
      art: 'streetArt',
      body: '<p>Indus cities were laid out carefully. Main streets were straight and wide, with smaller lanes joining them.</p><p>Covered drains ran along the streets to carry dirty water away. Many houses had a bathroom and a well.</p><p>Bricks in many cities were made in the same proportions, about 1 : 2 : 4 for height, width and length. This suggests people followed shared rules, and that someone was organising the work.</p>',
      check: { q: 'What do covered drains and straight streets suggest about Indus cities?', options: ['They were built in a hurry', 'They were carefully planned', 'Nobody lived in them'], answer: 1,
        hint: 'Could drains along every street happen by accident?', explain: 'Straight streets and drains along them show the cities were planned.' }
    },
    {
      title: 'Seals and a mystery script',
      art: 'sealArt',
      body: '<p>Archaeologists have found thousands of small square seals, usually carved from a soft stone called steatite. Most show an animal, often a one-horned animal people call a "unicorn", and a row of signs.</p><p>The signs are a script, a kind of writing, with about 400 different signs. Most inscriptions are very short, often about five signs.</p><p>Nobody has been able to read the script yet. There is no "dictionary" object that shows the same words in a script we know.</p>',
      check: { q: 'Why can\'t experts read the Indus script yet?', options: ['No examples have been found', 'The inscriptions are short and nothing translates them into a known language', 'It was never real writing'], answer: 1,
        hint: 'Think about how long the inscriptions are, and what would help translate them.', explain: 'The inscriptions are short, and no object shows the same text in a script we can read.' }
    },
    {
      title: 'Evidence, facts and guesses',
      art: 'digArt',
      body: '<p><b>Evidence</b> is something actually found, like a seal, a brick wall or a bead.</p><p>A <b>fact</b> is something we can be sure of because of the evidence: Indus people built with baked bricks.</p><p>A <b>guess</b> is an idea that fits the evidence but cannot be proved yet: perhaps the Great Bath was used for religious washing. Good historians say clearly which is which. Pictures of the past in this lesson are labelled "Artist\'s idea, based on evidence".</p>',
      check: { q: 'Which of these is a guess, not evidence?', options: ['A seal with an elephant was found at Mohenjo-daro', 'The Great Bath was used for religious ceremonies', 'Covered drains were found along the streets'], answer: 1,
        hint: 'Which one is an idea about what something was for?', explain: 'Nobody can be sure what the Great Bath was for. The other two are things that were found.' }
    }
  ],

  quiz: [
    { lesson: 2, q: 'What can\'t we yet do with the Indus script?', options: ['Find examples of it', 'Read it', 'See it on seals', 'Count its signs'], answer: 1,
      explain: 'We have thousands of examples and can count the signs, but nobody can read it yet.' },
    { lesson: 1, q: 'Covered drains and straight streets suggest that…', options: ['the cities were planned', 'the people had no rules', 'it rained very little', 'the cities were very small'], answer: 0,
      explain: 'Drains along straight streets show careful planning.' },
    { lesson: 1, q: 'Where is the Great Bath?', options: ['Harappa', 'Lothal', 'Mohenjo-daro', 'Dholavira'], answer: 2,
      explain: 'The Great Bath is on the raised citadel area of Mohenjo-daro.' },
    { lesson: 0, q: 'About how long ago were the great Indus cities at their height?', options: ['About 500 years ago', 'About 2,000 years ago', 'About 4,500 years ago', 'About 10,000 years ago'], answer: 2,
      explain: 'Roughly 2600 to 1900 BCE, about 4,500 years ago.' },
    { lesson: 3, q: 'Which of these is evidence, not a guess?', options: ['The cities were ruled by priests', 'Thousands of seals have been found', 'The "unicorn" was a god', 'Children loved toy carts most'], answer: 1,
      explain: 'Seals have actually been found. The others are ideas nobody can prove.' },
    { lesson: 0, q: 'Which river gives the civilisation its name?', options: ['The Ganges', 'The Nile', 'The Indus', 'The Ravi'], answer: 2,
      explain: 'The civilisation grew along the Indus river and nearby rivers.' },
    { lesson: 1, q: 'Bricks in many Indus cities had the same proportions. What does this suggest?', options: ['People followed shared standards', 'Every family made bricks differently', 'Bricks were brought from Egypt', 'There was only one builder'], answer: 0,
      explain: 'The same proportions in different cities suggest shared rules for building.' },
    { lesson: 3, q: 'Stone weights of matching sizes are found in many Indus cities. What does this suggest?', options: ['People used a shared system of measuring', 'They were used as toys only', 'People had no trade', 'Each city used different weights'], answer: 0,
      explain: 'Matching weights point to a standard way of measuring goods, useful for fair trade.' }
  ],

  badge: 'Junior Archaeologist',

  timeline: [
    { y: -3300, t: 'Early villages and towns', d: 'Farming villages grow along the Indus and nearby rivers.' },
    { y: -2600, t: 'The great cities rise', d: 'Harappa, Mohenjo-daro and other cities grow large and well planned.', indus: true },
    { y: -2560, t: 'Great Pyramid of Giza', d: 'Built in Egypt at about the same time. Shown for comparison.', other: true },
    { y: -2500, t: 'Great Bath at Mohenjo-daro', d: 'A large brick pool is built on the city\'s raised citadel. The date is approximate.', indus: true },
    { y: -2300, t: 'Trade with Mesopotamia', d: 'Writings from Mesopotamia mention a land called Meluhha, probably the Indus region.', indus: true },
    { y: -1900, t: 'Cities decline', d: 'Over many years people leave the big cities, perhaps because rivers changed and rains weakened. There was probably no single cause.', indus: true },
    { y: 1921, t: 'Rediscovery', d: 'Excavations begin at Harappa in 1921 and Mohenjo-daro in 1922.' },
    { y: 2026, t: 'Today', d: 'Archaeologists are still digging, and still trying to read the script.' }
  ],

  cities: [
    { id: 'harappa', name: 'Harappa', lon: 72.86, lat: 30.63, now: 'Punjab, Pakistan', d: 'The first Indus city to be excavated, which is why the civilisation is also called Harappan. It stood beside the Ravi river.' },
    { id: 'mohenjo', name: 'Mohenjo-daro', lon: 68.14, lat: 27.33, now: 'Sindh, Pakistan', d: 'One of the largest cities, with the Great Bath, wide streets and covered drains. Its name is modern and means "mound of the dead".' },
    { id: 'dholavira', name: 'Dholavira', lon: 70.21, lat: 23.89, now: 'Gujarat, India', d: 'Built with stone as well as brick, with huge reservoirs to store water in a dry land. A row of ten large signs was found near a gateway.' },
    { id: 'lothal', name: 'Lothal', lon: 72.25, lat: 22.52, now: 'Gujarat, India', d: 'A busy craft and trading town near the coast, famous for bead making. A large brick basin may have been a dock for boats, though experts still debate this.' },
    { id: 'rakhigarhi', name: 'Rakhigarhi', lon: 76.11, lat: 29.29, now: 'Haryana, India', d: 'One of the biggest Indus sites ever found. Excavations there are still going on.' },
    { id: 'kalibangan', name: 'Kalibangan', lon: 74.13, lat: 29.47, now: 'Rajasthan, India', d: 'Archaeologists found the marks of a ploughed field here, one of the oldest known.' }
  ],

  // the city walk: Dr Kavya narrates each stop
  walk: [
    { id: 'street', name: 'Main street', say: 'We are walking down a main street in Mohenjo-daro. It is wide and straight, and smaller lanes join it. Along the edge runs a drain, covered with bricks, carrying dirty water away from the houses. This shows the city was carefully planned.',
      q: 'What ran along the edge of the main streets?', options: ['Covered drains', 'Canals for boats', 'Railway tracks'], answer: 0 },
    { id: 'house', name: 'A family house', say: 'Most houses were built of baked brick around an open courtyard. Many had their own well and a bathroom with a floor that sloped towards a drain. Doors often opened onto side lanes, not the busy main street. Perhaps people wanted quiet and privacy, but that part is a guess.',
      q: 'Which of these did many Indus houses have?', options: ['A bathroom and a well', 'Glass windows', 'A garage'], answer: 0 },
    { id: 'bath', name: 'The Great Bath', say: 'This is the Great Bath, on a raised area archaeologists call the citadel. It is about 12 metres long and 7 metres wide, with steps at each end. The bricks were fitted tightly and sealed with a natural tar called bitumen, so it held water. We do not know exactly what it was for. Many experts think it was used for special washing ceremonies.',
      q: 'Why was bitumen used in the Great Bath?', options: ['To keep the water in', 'To make it smell nice', 'To colour the water'], answer: 0 },
    { id: 'beads', name: 'Bead workshop', say: 'Craftworkers here made beads from a red stone called carnelian. They heated the stone to deepen its colour, then drilled tiny holes with special drills. Indus beads have been found far away in Mesopotamia, in modern Iraq, so we know the Indus people traded over long distances.',
      q: 'How do we know Indus people traded far away?', options: ['Their beads were found in Mesopotamia', 'They wrote about it in books we can read', 'They had aeroplanes'], answer: 0 },
    { id: 'market', name: 'Market', say: 'Traders here used stone weights in standard sizes, so goods could be measured fairly. Square seals carved with animals and signs may have been pressed into clay to mark goods or show who owned them. We still cannot read the signs, but we can study where seals were found and what they were stuck to.',
      q: 'What do standard weights tell us?', options: ['People measured goods in an agreed way', 'Everyone was very strong', 'People did not trade'], answer: 0 }
  ],

  finds: [
    { id: 'seal', name: 'Stone seal', d: 'A small square seal carved from steatite, with a one-horned animal and signs.', tells: 'They had a writing system, and probably used seals to mark goods.' },
    { id: 'beads', name: 'Carnelian beads', d: 'Long red beads with tiny drilled holes.', tells: 'Skilled craftworkers, and long-distance trade.' },
    { id: 'cart', name: 'Toy cart', d: 'A small clay cart with wheels that turn.', tells: 'Children had toys, and people used carts pulled by animals.' },
    { id: 'weight', name: 'Stone weight', d: 'A neat cube of polished stone.', tells: 'A shared system of weights for trade.' },
    { id: 'pot', name: 'Painted pot', d: 'A red clay jar painted with black patterns.', tells: 'People stored food and water, and liked decoration.' },
    { id: 'dancer', name: 'Bronze figure', d: 'A small bronze figure of a young woman, nicknamed the "Dancing Girl" in modern times.', tells: 'Metalworkers could cast bronze in moulds.' },
    { id: 'bangle', name: 'Shell bangle', d: 'A bracelet cut from a seashell.', tells: 'People wore jewellery, made from shells brought from the coast.' },
    { id: 'bull', name: 'Clay bull', d: 'A small figure of a humped bull, made of baked clay.', tells: 'Cattle were important, perhaps for farming and pulling carts.' }
  ],

  animals: [
    { id: 'unicorn', name: 'One-horned animal' }, { id: 'bull', name: 'Humped bull' }, { id: 'elephant', name: 'Elephant' }, { id: 'rhino', name: 'Rhinoceros' }, { id: 'tiger', name: 'Tiger' }
  ],

  // "Fact, evidence or guess?"
  sort: [
    { s: 'A seal carved with an elephant was found at Mohenjo-daro.', k: 'evidence' },
    { s: 'The Indus people built houses with baked bricks.', k: 'fact' },
    { s: 'The Great Bath was used for religious washing.', k: 'guess' },
    { s: 'Carnelian beads from the Indus region have been found in Iraq.', k: 'evidence' },
    { s: 'Indus traders reached Mesopotamia.', k: 'fact' },
    { s: 'A king lived on the citadel and ruled the city.', k: 'guess' },
    { s: 'Covered drains were dug up along the streets.', k: 'evidence' },
    { s: 'The Indus people had a writing system.', k: 'fact' },
    { s: 'Children\'s favourite toy was the toy cart.', k: 'guess' }
  ],

  teacher: {
    goals: [
      'Place the Indus Valley Civilisation in time (about 2600–1900 BCE) and on a map.',
      'Describe evidence that Indus cities were planned: streets, drains and standard bricks.',
      'Explain why the Indus script has not been read.',
      'Tell apart evidence, facts based on evidence, and guesses.',
      'Use objects to make careful inferences about daily life and trade.'
    ],
    plan: [
      { m: 4, t: 'Hook', d: 'Ask the opening question. Collect ideas: how can we learn about people without reading their writing?' },
      { m: 12, t: 'Lessons 1–4', d: 'Read together. Stress the difference between evidence and guesses in lesson 4.' },
      { m: 16, t: 'Time travel', d: 'Pairs take the city walk with Dr Kavya, dig for finds, make a seal, then sort statements into fact, evidence or guess.' },
      { m: 6, t: 'Final quiz', d: 'Eight questions on their own.' },
      { m: 2, t: 'Wrap up', d: 'Back to the prediction. Which find told them the most?' }
    ],
    worksheet: [
      { q: 'When were the great Indus cities at their height? Name two of the cities.', a: 'About 2600–1900 BCE. Any two of Harappa, Mohenjo-daro, Dholavira, Lothal, Rakhigarhi, Kalibangan.' },
      { q: 'Give two pieces of evidence that Indus cities were planned.', a: 'For example: straight streets, covered drains, standard brick sizes.' },
      { q: 'Describe the Great Bath and say where it is.', a: 'A large brick pool about 12 m × 7 m with steps at each end, sealed with bitumen, at Mohenjo-daro.' },
      { q: 'Why has nobody been able to read the Indus script?', a: 'Inscriptions are very short and there is no text that translates it into a known script.' },
      { q: 'Carnelian beads made in the Indus region were found in Mesopotamia. What can we infer?', a: 'The Indus people traded over long distances.' },
      { q: 'Sort: (a) a toy cart was found; (b) children loved carts most; (c) children had toys.', a: '(a) evidence; (b) guess; (c) fact based on evidence.' },
      { q: 'Why are pictures of the past labelled "Artist\'s idea, based on evidence"?', a: 'Nobody photographed the past; artists use evidence but must imagine some details.' },
      { q: 'Suggest one reason why the big Indus cities declined.', a: 'For example: rivers changed course, rains weakened, trade fell. Probably several causes.' }
    ],
    sample: { students: 30, scores: { 8: 6, 7: 9, 6: 7, 5: 4, 4: 3, 3: 1 }, correct: [27, 26, 22, 24, 19, 28, 25, 21] },
    notes: [
      'Dates are approximate and are given as BCE (before the common era). Some books use slightly different ranges.',
      'Interpretations are marked as guesses: for example the purpose of the Great Bath, whether Lothal had a dock, and modern nicknames such as "Dancing Girl" and "unicorn".',
      'Every imagined scene is labelled "Artist\'s idea, based on evidence". The map is simplified and not to scale.',
      'The seal maker uses simplified sign shapes. Nobody knows what Indus signs meant, so students should not be told their seal "says" anything.',
      'Dr Kavya\'s voice only plays when someone presses Play, and the same words are always on screen.',
      'Nothing is saved or sent anywhere. Refreshing the page clears progress.'
    ]
  }
};
