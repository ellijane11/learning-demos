/* Volcano and Earthquake Lab: words, questions, places and safety steps. Read by ../shared/kit.js and js/explore.js.
   No injuries and no disaster photos. Safety steps follow the widely used Drop, Cover and Hold On advice. */
window.SITE = {
  title: 'Volcano and Earthquake Lab',
  subject: 'Geography',
  ages: '11–14',
  minutes: 40,
  exploreLabel: 'Lab',
  voiceLessons: false, // calm narration only for the safety steps in the lab
  exploreJourney: 'Move plates, make eruptions, find an epicentre and practise staying safe',
  winLine: 'You understand our restless planet, and you know how to stay safe.',

  opening: {
    q: 'Why do some volcanoes ooze while others explode?',
    lead: 'Some volcanoes let out slow rivers of glowing lava. Others blast ash high into the sky. Find out what is going on beneath our feet, test eruptions in the lab, track down an earthquake and practise exactly what to do if the ground shakes.'
  },

  predict: {
    q: 'What decides whether a volcano oozes or explodes?',
    options: ['How hot the volcano is', 'How thick and gassy the magma is', 'Bigger volcanoes always explode'],
    revealAfter: 1,
    answer: 'How thick and gassy the magma is.',
    explain: 'Runny magma lets gas bubble out easily, so lava flows out gently. Thick, sticky magma traps the gas. Pressure builds up until the gas bursts out, blasting the magma into ash. The more gas, the bigger the blast.'
  },

  lessons: [
    {
      title: 'Inside the Earth',
      art: 'layersArt',
      body: '<p>The Earth has layers, a bit like a peach.</p><ul><li><b>Crust:</b> the thin, rocky outer layer we live on.</li><li><b>Mantle:</b> hot rock that flows very slowly, like extremely thick toffee.</li><li><b>Outer core:</b> liquid iron and nickel.</li><li><b>Inner core:</b> solid iron and nickel, as hot as the surface of the Sun, about 5,000 °C or more.</li></ul><p>The crust is broken into giant pieces called <b>tectonic plates</b>, which move a few centimetres a year, about as fast as your fingernails grow.</p>',
      check: { q: 'Which layer of the Earth do we live on?', options: ['The mantle', 'The crust', 'The outer core'], answer: 1,
        hint: 'It is the thin outer layer.', explain: 'We live on the crust, the thin rocky outer layer.' }
    },
    {
      title: 'Oozing and exploding volcanoes',
      art: 'eruptArt',
      body: '<p>A volcano forms where melted rock, called <b>magma</b>, rises through the crust. Once it comes out, we call it <b>lava</b>.</p><p><b>Runny magma</b> lets gas escape easily, so lava pours out and flows gently, building wide, gentle volcanoes, like those in Hawaii.</p><p><b>Thick, sticky magma</b> traps gas. Pressure builds until it bursts out in an explosive eruption of ash and rock, building steep cone volcanoes.</p>',
      check: { q: 'What happens to the gas in thick, sticky magma?', options: ['It escapes easily', 'It gets trapped and pressure builds up', 'It turns into water'], answer: 1,
        hint: 'Think of trying to blow bubbles through honey.', explain: 'Thick magma traps gas, so pressure builds until it bursts out explosively.' }
    },
    {
      title: 'Where plates meet',
      art: 'boundaryArt',
      body: '<p>Most volcanoes and earthquakes happen near the edges of plates, called <b>plate boundaries</b>. There are three main kinds.</p><ul><li><b>Moving apart:</b> magma rises to fill the gap and makes new crust, as in Iceland.</li><li><b>Pushing together:</b> one plate can sink under the other, melting and feeding volcanoes, as in Japan. Where two continents collide, mountains like the Himalayas rise.</li><li><b>Sliding past:</b> plates grind sideways, get stuck, then jerk free, causing earthquakes, as on the San Andreas Fault in California.</li></ul>',
      check: { q: 'At which kind of boundary do plates grind sideways past each other?', options: ['Moving apart', 'Pushing together', 'Sliding past'], answer: 2,
        hint: 'The San Andreas Fault is an example.', explain: 'At a sliding boundary, plates grind past each other, which causes earthquakes.' }
    },
    {
      title: 'Earthquakes and staying safe',
      art: 'quakeArt',
      body: '<p>An earthquake starts underground at the <b>focus</b>. The point on the surface right above it is the <b>epicentre</b>. Energy travels out as seismic waves, recorded by machines called seismometers.</p><p>One station can tell how far away the earthquake was, but not which direction. With three stations, you draw three circles. They meet at just one point: the epicentre.</p><p>If the ground shakes, remember: <b>Drop, Cover and Hold On.</b> Drop to your hands and knees, cover your head and neck under a sturdy desk, and hold on until the shaking stops.</p>',
      check: { q: 'What is the epicentre?', options: ['The point on the surface right above where the earthquake starts', 'The deepest part of the Earth', 'The top of a volcano'], answer: 0,
        hint: 'It is on the surface.', explain: 'The epicentre is directly above the focus, where the earthquake starts underground.' }
    }
  ],

  quiz: [
    { lesson: 1, q: 'Which magma is most likely to explode?', options: ['Runny with little gas', 'Thick and full of gas', 'Runny and full of gas', 'Thick with no gas'], answer: 1,
      explain: 'Thick magma traps lots of gas, so pressure builds until it explodes.' },
    { lesson: 3, q: 'Why do scientists need three stations to find an epicentre?', fig: 'circlesFig', options: ['Three circles meet at just one point', 'Each station only works for a third of the day', 'Earthquakes have three epicentres', 'Two stations would be too expensive'], answer: 0,
      explain: 'One circle gives distance only, two circles cross at two points, and three circles meet at one point.' },
    { lesson: 3, q: 'Shaking starts while you are in class. What should you do first?', options: ['Run outside', 'Stand in the doorway', 'Drop, then take cover under a desk', 'Open the windows'], answer: 2,
      explain: 'Drop to your hands and knees, then cover your head and neck under a sturdy desk, and hold on.' },
    { lesson: 0, q: 'Which layer of the Earth is solid iron and nickel at the very centre?', options: ['Crust', 'Mantle', 'Outer core', 'Inner core'], answer: 3,
      explain: 'The inner core is solid iron and nickel, the hottest part of the Earth.' },
    { lesson: 2, q: 'What happens where two plates move apart?', options: ['Magma rises and new crust forms', 'High mountains are pushed up', 'One plate sinks under the other', 'Nothing at all'], answer: 0,
      explain: 'Magma rises to fill the gap and cools to make new crust, as in Iceland.' },
    { lesson: 2, q: 'Where do most volcanoes and earthquakes happen?', options: ['In the middle of plates', 'Near plate boundaries', 'Only at the North Pole', 'Only in hot countries'], answer: 1,
      explain: 'Most happen near plate boundaries, where plates move apart, push together or slide past.' },
    { lesson: 1, q: 'What does an eruption of runny magma with little gas usually look like?', options: ['A huge blast of ash', 'Lava flowing out gently', 'No lava at all', 'A cloud of steam only'], answer: 1,
      explain: 'Gas escapes easily from runny magma, so lava flows out gently.' },
    { lesson: 0, q: 'How fast do tectonic plates usually move?', options: ['A few centimetres a year', 'A few metres a day', 'About as fast as a car', 'They never move'], answer: 0,
      explain: 'Plates move a few centimetres a year, about as fast as fingernails grow.' }
  ],

  badge: 'Earth Scientist',

  volcanoes: [
    { name: 'Kīlauea', where: 'Hawaii, USA', lon: -155.3, lat: 19.4, d: 'A wide shield volcano with runny lava that usually flows out gently.' },
    { name: 'Mount St Helens', where: 'Washington, USA', lon: -122.2, lat: 46.2, d: 'Thick, gassy magma made it erupt explosively in 1980, blasting away the top of the mountain.' },
    { name: 'Villarrica', where: 'Chile', lon: -71.9, lat: -39.4, d: 'One of the most active volcanoes in South America, above a plate that is sinking.' },
    { name: 'Hekla', where: 'Iceland', lon: -19.7, lat: 64, d: 'Iceland sits on the Mid-Atlantic Ridge, where two plates are moving apart.' },
    { name: 'Etna', where: 'Sicily, Italy', lon: 15, lat: 37.7, d: 'One of the most active volcanoes in the world, often sending out lava flows.' },
    { name: 'Vesuvius', where: 'Italy', lon: 14.4, lat: 40.8, d: 'Its eruption in 79 CE buried the Roman town of Pompeii in ash, preserving it for archaeologists.' },
    { name: 'Kilimanjaro', where: 'Tanzania', lon: 37.4, lat: -3.1, d: 'Africa\'s highest mountain is a volcano near the East African Rift, where the continent is slowly splitting.' },
    { name: 'Mount Fuji', where: 'Japan', lon: 138.7, lat: 35.4, d: 'Japan\'s highest mountain is a steep cone volcano. It last erupted in 1707.' },
    { name: 'Krakatau', where: 'Indonesia', lon: 105.4, lat: -6.1, d: 'Its huge eruption in 1883 was heard thousands of kilometres away.' }
  ],
  quakes: [
    { name: 'San Andreas Fault', where: 'California, USA', lon: -120, lat: 36, d: 'Two plates slide past each other here, causing many earthquakes.' },
    { name: 'Japan', where: 'Japan', lon: 142, lat: 38, d: 'Several plates meet near Japan, which has more earthquakes than almost anywhere. Buildings are designed to sway safely.' },
    { name: 'Chile', where: 'Chile', lon: -73, lat: -38, d: 'The strongest earthquake ever recorded, magnitude 9.5, happened here in 1960.' },
    { name: 'Himalayas', where: 'Nepal and India', lon: 85, lat: 28, d: 'The Indian plate is pushing into Asia, raising the Himalayas and causing earthquakes.' },
    { name: 'Turkey', where: 'Türkiye', lon: 37, lat: 38.5, d: 'Long faults cross the country where plates slide and push against each other.' }
  ],

  // calm narration for the safety steps
  steps: [
    { id: 'drop', name: 'Drop', say: 'Drop. As soon as you feel shaking, drop down onto your hands and knees. This stops you being knocked over, and lets you crawl to shelter.' },
    { id: 'cover', name: 'Cover', say: 'Cover. Cover your head and neck. Crawl under a sturdy desk or table if one is close. If there is none, get down next to an inside wall, away from windows, and cover your head and neck with your arms.' },
    { id: 'hold', name: 'Hold on', say: 'Hold on. Hold on to your shelter with one hand, and be ready to move with it if it shifts. Stay where you are until the shaking stops.' },
    { id: 'after', name: 'After the shaking', say: 'After the shaking stops, stay calm and listen to your teacher. Leave the building carefully by your practised route. Do not use lifts. Go to your assembly point, in the open, away from buildings, trees and power lines.' }
  ],
  scenarios: [
    { q: 'You are sitting at your desk in class when the floor starts shaking. What do you do?', options: ['Run outside as fast as you can', 'Drop, take cover under your desk and hold on', 'Stand by the window to see what is happening'], answer: 1,
      why: 'Running while the ground shakes can make you fall, and objects can fall on you near doors and windows. Drop, Cover and Hold On.' },
    { q: 'You are in the library and there is no table nearby. What do you do?', options: ['Drop next to an inside wall, away from windows, and cover your head and neck with your arms', 'Climb onto a bookshelf', 'Run to the lift'], answer: 0,
      why: 'Get low next to an inside wall, away from windows and tall shelves, and protect your head and neck.' },
    { q: 'You are outside in the playground when shaking starts. What do you do?', options: ['Run inside the building', 'Move to an open space away from buildings, trees and power lines, then drop and cover your head', 'Stand under a tree'], answer: 1,
      why: 'Outside, the danger is things falling. Move into the open if you can, then drop and protect your head.' },
    { q: 'The shaking has stopped. What now?', options: ['Use the lift to get out quickly', 'Stay calm, listen to your teacher and leave by your practised route', 'Go back to collect your bag first'], answer: 1,
      why: 'Follow your teacher, use the stairs, never the lift, and go calmly to your assembly point.' }
  ],

  teacher: {
    goals: [
      'Name the layers of the Earth and describe tectonic plates.',
      'Explain why thick, gassy magma erupts explosively and runny magma flows gently.',
      'Describe the three main kinds of plate boundary and what happens at each.',
      'Explain how three seismometer stations locate an epicentre.',
      'Know and practise Drop, Cover and Hold On, and what to do after shaking stops.'
    ],
    plan: [
      { m: 4, t: 'Hook', d: 'Ask the opening question. Students predict and give a reason.' },
      { m: 12, t: 'Lessons 1–4', d: 'Read together. Spend extra time on the safety steps in lesson 4.' },
      { m: 16, t: 'Lab', d: 'Pairs move plates, test eruptions, find an epicentre and test towers on the shake table, then all practise the safety drill.' },
      { m: 6, t: 'Final quiz', d: 'Eight questions on their own.' },
      { m: 2, t: 'Wrap up', d: 'Practise Drop, Cover and Hold On together, using your school\'s own procedure.' }
    ],
    worksheet: [
      { q: 'Label the four layers of the Earth, from the outside in.', a: 'Crust, mantle, outer core, inner core.' },
      { q: 'Why does thick, gassy magma erupt explosively?', a: 'Gas is trapped in the sticky magma, pressure builds, and it bursts out, blasting magma into ash.' },
      { q: 'Name the three main kinds of plate boundary and give an example of each.', a: 'Moving apart (Iceland), pushing together (Japan or Himalayas), sliding past (San Andreas Fault).' },
      { q: 'What is the difference between the focus and the epicentre?', a: 'The focus is where the earthquake starts underground; the epicentre is the point on the surface directly above.' },
      { q: 'Why are three seismometer stations needed to find an epicentre?', a: 'One gives a distance (a circle), two circles cross at two points, three circles meet at one point.' },
      { q: 'Describe Drop, Cover and Hold On.', a: 'Drop to hands and knees; cover head and neck under a sturdy desk; hold on until shaking stops.' },
      { q: 'You are outside when shaking starts. What should you do?', a: 'Move to open space away from buildings, trees and power lines, then drop and protect your head.' },
      { q: 'Give two ways engineers help buildings survive earthquakes.', a: 'For example: cross bracing, flexible bases or rubber isolators, wide strong foundations.' }
    ],
    sample: { students: 29, scores: { 8: 6, 7: 8, 6: 7, 5: 4, 4: 3, 3: 1 }, correct: [23, 19, 28, 24, 22, 25, 23, 21] },
    notes: [
      'Safety steps follow the Drop, Cover and Hold On advice used by many national disaster agencies. Please check them against your local official guidance and your school\'s emergency plan, and adjust the wording in this site if needed.',
      'The site shows no injuries and no photos of disasters. Some students may have lived through earthquakes or eruptions, so introduce the topic with care.',
      'Narration for the safety steps only plays when someone presses Play, and the same words are always on screen.',
      'The world map is simplified. Plate boundaries and places are approximate.',
      'Nothing is saved or sent anywhere. Refreshing the page clears progress.'
    ]
  }
};
