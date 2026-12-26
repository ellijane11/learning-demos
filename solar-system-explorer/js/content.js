/* Solar System Explorer: all the words, facts and questions for this site.
   kit.js (the shared engine) reads window.SITE. Planet figures are rounded,
   from NASA's Planetary Fact Sheet. Moon counts change as new moons are found. */
window.SITE = {
  title: 'Solar System Explorer',
  subject: 'Science',
  ages: '10–13',
  minutes: 40,
  exploreJourney: 'Explore every planet',
  winLine: 'You really know your way around the solar system.',

  opening: {
    q: 'Could you jump over a car on the Moon?',
    lead: 'The Moon pulls on you much more gently than Earth does. Before you find out what that means for jumping, you will learn how the Sun, the planets and gravity work. Then you will explore every planet yourself.'
  },

  predict: {
    q: 'Could you jump over a car on the Moon?',
    options: ['Yes, easily', 'Only just', 'No way'],
    revealAfter: 2, // show the answer after lesson 3's quick check
    answer: 'Probably yes!',
    explain: 'Gravity on the Moon is about one-sixth as strong as on Earth. If you can jump 40 cm high on Earth, the same push would lift you about 2.4 m on the Moon. A small car is about 1.5 m tall. A real spacesuit is heavy and stiff, though, so the Apollo astronauts hopped much lower than that.'
  },

  lessons: [
    {
      title: 'Our Sun and its family',
      art: 'lineup',
      body: '<p>The Sun is a star: a giant ball of hot, glowing gas. It is so big that about 1.3 million Earths could fit inside it.</p><p>Eight planets travel around the Sun. In order from the Sun they are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune.</p><p>A sentence to help you remember the order: My Very Easy Method Just Speeds Up Naming.</p>',
      check: {
        q: 'What is the Sun?',
        options: ['A planet', 'A star', 'A moon'],
        answer: 1,
        hint: 'It makes its own light and heat, like the twinkling points you see at night.',
        explain: 'The Sun is a star. It is the closest star to Earth.'
      }
    },
    {
      title: 'A year is one trip around the Sun',
      art: 'orbits',
      body: '<p>Every planet moves around the Sun along a path called an orbit. A planet\'s year is the time it takes to go around once.</p><p>Planets close to the Sun have a short path and move fast, so their years are short. Planets far away have a huge path and move slowly, so their years are long.</p><p>Mercury\'s year is 88 Earth days. Neptune\'s year is about 165 Earth years.</p>',
      check: {
        q: 'Neptune is much farther from the Sun than Earth is. Is a year on Neptune longer or shorter than a year on Earth?',
        options: ['Longer', 'Shorter', 'The same'],
        answer: 0,
        hint: 'Think about how long Neptune\'s path is, and how fast it moves along it.',
        explain: 'Neptune has a much longer path and moves more slowly, so one Neptune year lasts about 165 Earth years.'
      }
    },
    {
      title: 'Mass stays the same, weight changes',
      art: 'scales',
      body: '<p>Mass is how much stuff you are made of. It stays the same wherever you go.</p><p>Weight is how hard gravity pulls on that mass. Bigger planets usually pull harder. On the Moon, gravity is about one-sixth as strong as on Earth, so a scale would show about one-sixth of the number it shows at home.</p><p>With the same push from your legs, you would also jump about six times as high.</p>',
      check: {
        q: 'An astronaut has a mass of 60 kg on Earth. What is the astronaut\'s mass on the Moon?',
        options: ['10 kg', '60 kg', '360 kg'],
        answer: 1,
        hint: 'Mass is the amount of stuff. Does the astronaut lose any stuff by travelling?',
        explain: 'The mass is still 60 kg. What drops is the weight: the Moon pulls about six times less hard.'
      }
    },
    {
      title: 'Rocky planets and giant planets',
      art: 'cutaways',
      body: '<p>The four planets nearest the Sun are Mercury, Venus, Earth and Mars. They are rocky planets, with a solid surface, a rocky middle and a metal core.</p><p>The four outer planets are giants. Jupiter and Saturn are gas giants, made mostly of hydrogen and helium. Uranus and Neptune are ice giants.</p><p>None of the giant planets has a solid surface you could land on.</p>',
      check: {
        q: 'Could a spaceship land on the surface of Jupiter?',
        options: ['Yes, on its rocky ground', 'No, it has no solid surface', 'Yes, but only at night'],
        answer: 1,
        hint: 'Jupiter is a gas giant. What is it mostly made of?',
        explain: 'Jupiter is mostly gas and liquid, getting thicker as you go down. There is no solid ground to land on.'
      }
    }
  ],

  // lesson: index of the lesson that teaches it (0-based)
  quiz: [
    { lesson: 0, q: 'How many planets travel around the Sun?', options: ['7', '8', '9', '10'], answer: 1,
      explain: 'There are eight planets, from Mercury out to Neptune.' },
    { lesson: 0, type: 'order', q: 'Put the planets in order from the Sun. Tap them, closest first.',
      items: ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune'],
      explain: 'Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune. My Very Easy Method Just Speeds Up Naming.' },
    { lesson: 1, q: 'Which planet has the shortest year?', options: ['Earth', 'Jupiter', 'Mercury', 'Neptune'], answer: 2,
      explain: 'Mercury is closest to the Sun, so its path is shortest and it moves fastest: one year is 88 Earth days.' },
    { lesson: 1, q: 'Why does a year on Neptune last so long?',
      options: ['It spins slowly', 'It is far from the Sun, so its path is long and it moves slowly', 'It is the biggest planet', 'It is very cold'], answer: 1,
      explain: 'A year depends on the trip around the Sun. Neptune\'s path is huge and it moves slowly.' },
    { lesson: 2, q: 'You travel to Mars. What changes: your mass or your weight?', options: ['My mass', 'My weight', 'Both', 'Neither'], answer: 1,
      explain: 'Your mass stays the same. Mars pulls less hard than Earth, so your weight drops to about 38% of what it is on Earth.' },
    { lesson: 2, q: 'Gravity on the Moon is about one-sixth of Earth\'s. You can jump 30 cm high on Earth. About how high could you jump on the Moon?',
      options: ['5 cm', '30 cm', '60 cm', '1.8 m'], answer: 3,
      explain: 'About six times as high: 30 cm × 6 = 180 cm, which is 1.8 m.' },
    { lesson: 3, q: 'Which planet has no solid surface to stand on?', options: ['Mercury', 'Mars', 'Saturn', 'Venus'], answer: 2,
      explain: 'Saturn is a gas giant. Mercury, Mars and Venus are rocky planets with solid ground.' },
    { lesson: 3, q: 'Which group lists only rocky planets?',
      options: ['Mercury, Venus, Earth, Mars', 'Earth, Mars, Jupiter, Saturn', 'Venus, Saturn, Uranus, Neptune'], answer: 0,
      explain: 'The four inner planets are rocky. The four outer planets are giants.' }
  ],

  badge: 'Solar System Explorer',

  planets: [
    { id: 'mercury', name: 'Mercury', kind: 'Rocky planet', c1: '#d2cdc6', c2: '#6a655f', au: 0.39, dist: 57.9, yearD: 88, year: '88 Earth days',
      day: '176 Earth days', g: 0.38, diam: 4879, moons: 0, moonsT: '0', temp: '−180 °C at night, 430 °C by day', tempAvg: 167, size: 4, lu: 18,
      say: 'Mercury is the smallest planet and the closest to the Sun. It races around the Sun in just 88 days, the shortest year of any planet. With almost no air to hold in heat, its days are scorching and its nights are freezing.',
      fun: 'From one sunrise to the next takes 176 Earth days on Mercury. That is longer than its whole year.' },
    { id: 'venus', name: 'Venus', kind: 'Rocky planet', c1: '#f6dfa6', c2: '#b0813f', au: 0.72, dist: 108.2, yearD: 224.7, year: '225 Earth days',
      day: '117 Earth days', g: 0.9, diam: 12104, moons: 0, moonsT: '0', temp: 'about 465 °C', tempAvg: 464, size: 6, lu: 26,
      say: 'Venus is about the same size as Earth, but you would not want to visit. Its thick clouds trap heat, making it the hottest planet, hot enough to melt lead. It also spins backwards, so the Sun rises in the west.',
      fun: 'Venus is the brightest planet in our night sky. Look for it low in the sky just after sunset or before sunrise.' },
    { id: 'earth', name: 'Earth', kind: 'Rocky planet', c1: '#5fb2f5', c2: '#17488f', au: 1, dist: 149.6, yearD: 365.25, year: '365 days',
      day: '24 hours', g: 1, diam: 12756, moons: 1, moonsT: '1', temp: 'about 15 °C on average', tempAvg: 15, size: 6.5, lu: 27,
      say: 'Earth is our home and the only planet where we know life exists. It is just the right distance from the Sun for liquid water. Earth takes 365 days to go around the Sun, and it has one Moon.',
      fun: 'Earth is the densest planet in the solar system: it packs the most mass into each bit of space.' },
    { id: 'mars', name: 'Mars', kind: 'Rocky planet', c1: '#f08a5a', c2: '#8a3017', au: 1.52, dist: 228, yearD: 687, year: '687 Earth days',
      day: '24 hours 40 minutes', g: 0.38, diam: 6792, moons: 2, moonsT: '2', temp: 'about −65 °C on average', tempAvg: -65, size: 5, lu: 21,
      say: 'Mars is called the red planet because its dusty ground is full of rusty iron. It has the tallest volcano in the solar system, Olympus Mons, which is more than twice as tall as Mount Everest. Mars has two small moons.',
      fun: 'A day on Mars is only about 40 minutes longer than a day on Earth.' },
    { id: 'jupiter', name: 'Jupiter', kind: 'Gas giant', c1: '#f1dcbc', c2: '#a8714b', au: 5.2, dist: 778.5, yearD: 4331, year: '11.9 Earth years',
      day: 'about 10 hours', g: 2.53, diam: 142984, moons: 95, moonsT: '95+', temp: 'about −110 °C at the cloud tops', tempAvg: -110, size: 13, lu: 64,
      say: 'Jupiter is the biggest planet. More than a thousand Earths could fit inside it. It is a gas giant with no solid ground. Its Great Red Spot is a storm wider than Earth that has been swirling for more than 150 years.',
      fun: 'Jupiter spins faster than any other planet. A whole day there is under 10 hours.' },
    { id: 'saturn', name: 'Saturn', kind: 'Gas giant', c1: '#f6e6b8', c2: '#bf9a5c', au: 9.57, dist: 1432, yearD: 10747, year: '29.5 Earth years',
      day: 'about 10.7 hours', g: 1.07, diam: 120536, moons: 274, moonsT: '270+', temp: 'about −140 °C at the cloud tops', tempAvg: -140, size: 11, lu: 58,
      say: 'Saturn is famous for its bright rings, made of countless pieces of ice and rock, from tiny grains to chunks as big as a house. Saturn is so light for its size that it would float in a giant bathtub of water.',
      fun: 'Saturn\'s moon Titan has lakes and rivers, but they are full of liquid methane, not water.' },
    { id: 'uranus', name: 'Uranus', kind: 'Ice giant', c1: '#c4f1f4', c2: '#4b9fb3', au: 19.2, dist: 2867, yearD: 30589, year: '84 Earth years',
      day: 'about 17 hours', g: 0.89, diam: 51118, moons: 28, moonsT: '28+', temp: 'about −195 °C', tempAvg: -195, size: 8.5, lu: 40,
      say: 'Uranus is an ice giant that spins on its side, like a ball rolling around the Sun. Because of this tilt, each pole gets about 42 years of sunlight, then 42 years of darkness. Methane gas gives it a pale blue-green colour.',
      fun: 'Uranus was the first planet found with a telescope, by William Herschel in 1781.' },
    { id: 'neptune', name: 'Neptune', kind: 'Ice giant', c1: '#6a95ff', c2: '#1b2b8a', au: 30.1, dist: 4515, yearD: 59800, year: '165 Earth years',
      day: 'about 16 hours', g: 1.14, diam: 49528, moons: 16, moonsT: '16', temp: 'about −200 °C', tempAvg: -200, size: 8.5, lu: 39,
      say: 'Neptune is the farthest planet from the Sun, so one year there lasts about 165 Earth years. It is dark, cold and very windy. Its winds are the fastest in the solar system, faster than the speed of sound on Earth.',
      fun: 'Neptune was found using maths before anyone saw it, because something was tugging on Uranus.' }
  ],

  moon: { id: 'moon', name: 'The Moon', g: 0.165, c1: '#e6e4ec', c2: '#77748c' },

  // real photos in images/, all public domain, from Wikimedia Commons
  photos: {
    mercury: { w: 800, h: 800, by: 'MESSENGER', cap: 'Taken by NASA\'s MESSENGER spacecraft as it flew past in 2008. The bright lines are rays of rock and dust thrown out when craters were made.', credit: 'NASA / Johns Hopkins APL / Carnegie Institution of Washington' },
    venus: { w: 800, h: 800, by: 'Mariner 10', cap: 'Taken by NASA\'s Mariner 10 spacecraft in 1974. All you can see are the thick clouds that hide its surface.', credit: 'NASA / JPL-Caltech' },
    earth: { w: 800, h: 800, by: 'the Apollo 17 crew', cap: 'Taken by the Apollo 17 astronauts on their way to the Moon in 1972. This famous photo is called the Blue Marble. Can you find Africa, Madagascar and the ice of Antarctica?', credit: 'NASA' },
    mars: { w: 800, h: 800, by: 'Viking 1', cap: 'Put together from about 100 pictures taken by NASA\'s Viking 1 orbiter. The long scar across the middle is Valles Marineris, a giant canyon about 4,000 km long.', credit: 'NASA / USGS' },
    jupiter: { w: 800, h: 800, by: 'the Hubble Space Telescope', cap: 'Taken by the Hubble Space Telescope in 2014. Look for the Great Red Spot, the orange storm in the lower right.', credit: 'NASA, ESA and A. Simon (Goddard Space Flight Center)' },
    saturn: { w: 800, h: 387, by: 'Cassini', cap: 'Put together from pictures taken by NASA\'s Cassini spacecraft in 2009, when the Sun lined up with the rings. That is why the rings make only a thin shadow on the planet.', credit: 'NASA / JPL / Space Science Institute' },
    uranus: { w: 800, h: 800, by: 'Voyager 2', cap: 'Taken by NASA\'s Voyager 2 in 1986, the only spacecraft ever to visit Uranus. Its smooth, hazy cloud tops hide almost every detail.', credit: 'NASA / JPL-Caltech' },
    neptune: { w: 800, h: 800, by: 'Voyager 2', cap: 'Taken by NASA\'s Voyager 2 in 1989. The dark oval is a giant storm. Scientists made the blue stronger to show the clouds: real Neptune is a paler blue, a lot like Uranus.', credit: 'NASA / JPL' }
  },

  travellers: [
    { name: 'Asha', wish: 'I want to have birthdays as often as possible.', ans: 'mercury', why: 'Mercury has the shortest year: a birthday every 88 days.', col: '#ffb36b' },
    { name: 'Leo', wish: 'I want to climb the tallest volcano in the solar system.', ans: 'mars', why: 'Olympus Mons on Mars is more than twice as tall as Mount Everest.', col: '#ff8f8f' },
    { name: 'Mei', wish: 'I want to see a storm that is wider than Earth.', ans: 'jupiter', why: 'Jupiter\'s Great Red Spot is wider than our whole planet.', col: '#f6d36b' },
    { name: 'Omar', wish: 'I want to see the brightest rings up close.', ans: 'saturn', why: 'Saturn has the biggest, brightest rings.', col: '#9be08f' },
    { name: 'Zara', wish: 'I want a planet that rolls around the Sun on its side.', ans: 'uranus', why: 'Uranus is tipped right over, so it spins on its side.', col: '#86dbff' },
    { name: 'Kofi', wish: 'I want to feel the fastest winds there are.', ans: 'neptune', why: 'Neptune\'s winds are the fastest in the solar system.', col: '#a9a2ff' },
    { name: 'Ines', wish: 'I want to watch the Sun rise in the west.', ans: 'venus', why: 'Venus spins backwards, so its Sun rises in the west.', col: '#ffa3d1' },
    { name: 'Ravi', wish: 'I want to breathe fresh air without a helmet.', ans: 'earth', why: 'Earth is the only planet with air we can breathe.', col: '#7fe3c0' }
  ],

  teacher: {
    goals: [
      'Describe the Sun as a star and name the eight planets in order from it.',
      'Explain why planets farther from the Sun have longer years.',
      'Tell mass and weight apart, and work out weight and jump height on other worlds.',
      'Compare the rocky inner planets with the gas and ice giants.'
    ],
    plan: [
      { m: 5, t: 'Hook', d: 'Show the opening question on the projector. Students vote on a prediction and tell a partner why.' },
      { m: 12, t: 'Lessons 1–4', d: 'Read each short lesson together. Pairs answer each quick check before anyone taps.' },
      { m: 13, t: 'Explore', d: 'In pairs: orbit map, weight and age calculator, compare tool, then the mission.' },
      { m: 6, t: 'Final quiz', d: 'Eight questions, done on their own. Results appear straight away.' },
      { m: 4, t: 'Wrap up', d: 'Return to the prediction. Hand out the worksheet as an exit ticket or homework.' }
    ],
    worksheet: [
      { q: 'How many planets travel around the Sun? Write them in order, closest first.', a: '8: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.' },
      { q: 'What is the Sun?', a: 'A star.' },
      { q: 'Which planet has the shortest year? Explain why.', a: 'Mercury. It is closest to the Sun, so its path is shortest and it moves fastest.' },
      { q: 'A year on Neptune lasts about 165 Earth years. Give two reasons.', a: 'Its path around the Sun is very long, and it moves slowly along it.' },
      { q: 'What is the difference between mass and weight?', a: 'Mass is the amount of stuff in something and stays the same everywhere. Weight is the pull of gravity on it and changes from world to world.' },
      { q: 'A bag has a mass of 12 kg. Gravity on the Moon is one-sixth of Earth\'s. What would a scale show for the bag on the Moon? What is its mass there?', a: 'The scale shows 2 kg. Its mass is still 12 kg.' },
      { q: 'Gravity at Jupiter\'s cloud tops is about 2.5 times Earth\'s. What would a scale show for a 40 kg student there?', a: 'About 100 kg (40 × 2.5).' },
      { q: 'Sort into rocky planets and giant planets: Saturn, Mars, Venus, Neptune, Earth, Jupiter.', a: 'Rocky: Mars, Venus, Earth. Giants: Saturn, Neptune, Jupiter.' }
    ],
    // made-up sample class, for the demo dashboard only
    sample: { students: 28, scores: { 8: 6, 7: 8, 6: 6, 5: 4, 4: 3, 3: 1 }, correct: [28, 19, 25, 18, 20, 17, 23, 25] },
    notes: [
      'Planet figures are rounded, from NASA\'s Planetary Fact Sheet. Moon counts keep rising as astronomers find new ones.',
      'The planet photos are real spacecraft and telescope images from NASA (public domain), credited under each one. Every other picture is original artwork.',
      'Weights on the giant planets are for their cloud tops: there is no ground to stand on.',
      'The voice uses the device\'s built-in reader, so it sounds different on each device. It only plays when someone presses Play.',
      'Nothing is saved or sent anywhere. Refreshing the page clears a student\'s progress.'
    ]
  }
};
