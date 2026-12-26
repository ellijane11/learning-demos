/* Circuit Lab: words, questions and missions. Read by ../shared/kit.js and js/explore.js. */
window.SITE = {
  title: 'Circuit Lab',
  subject: 'Science',
  ages: '11–14',
  minutes: 40,
  voice: false, // sound effects only
  exploreLabel: 'Workbench',
  exploreJourney: 'Build circuits and complete six missions',
  winLine: 'You can build, test and fix circuits like an electrician.',
  safety: 'Safety: only experiment with small batteries. Never use wall sockets.',

  opening: {
    q: 'Why do your home\'s lights stay on when one bulb fails?',
    lead: 'When one bulb in your home blows, the others keep shining. Find out how circuits work, build your own on the workbench, and finish by wiring a whole house.'
  },

  predict: {
    q: 'When one bulb in a home fails, why do the others stay on?',
    options: ['Each light is on its own path', 'The current jumps across the broken bulb', 'Home bulbs can never fully fail'],
    revealAfter: 3,
    art: 'houseArt',
    answer: 'Each light is on its own path.',
    explain: 'Homes are wired in parallel. Every light sits on its own branch, connected straight to the supply. If one bulb breaks, only its branch is cut, so current still flows through all the others.'
  },

  lessons: [
    {
      title: 'A circuit is a complete loop',
      art: 'loopArt',
      body: '<p>Electric current only flows when there is a complete loop, called a circuit, from one end of the cell, through the parts, and back to the other end.</p><p>The cell pushes the current around. A bulb lights when current flows through it.</p><p>Any gap in the loop stops the current everywhere. A switch is a safe way to make or break that gap.</p>',
      check: { q: 'A bulb is joined to a cell, but one wire has come loose. What happens?', options: ['The bulb glows dimly', 'The bulb stays off because the loop is broken', 'The bulb flashes'], answer: 1,
        hint: 'Can the current get all the way round?', explain: 'A gap anywhere breaks the circuit, so no current flows and the bulb stays off.' }
    },
    {
      title: 'Conductors and insulators',
      art: 'materials',
      body: '<p>Materials that let current flow easily are conductors. All metals conduct: copper, steel, aluminium. Graphite, the "lead" in a pencil, conducts too, even though it is not a metal.</p><p>Materials that stop current are insulators: plastic, rubber, dry wood and glass. Wires are made of copper covered in plastic, so the current stays inside.</p>',
      check: { q: 'Which of these would let current flow through it?', options: ['A rubber band', 'A strip of aluminium foil', 'A plastic straw'], answer: 1,
        hint: 'Look for the metal.', explain: 'Aluminium is a metal, so it is a good conductor.' }
    },
    {
      title: 'Series circuits',
      art: 'seriesArt',
      body: '<p>In a series circuit, everything is on one single loop, one after another. The current is the same all the way round.</p><p>Add a second bulb in series and both bulbs share the push from the cell, so both are dimmer than one bulb on its own.</p><p>If one bulb breaks, the loop is broken and every bulb goes out. This picture is a circuit diagram: each part is drawn as a symbol.</p>',
      check: { q: 'Two bulbs are in series. One of them breaks. What happens to the other?', options: ['It goes off too', 'It gets brighter', 'It stays the same'], answer: 0,
        hint: 'In series there is only one path for the current.', explain: 'With one path, a break anywhere stops the current, so the other bulb goes off.' }
    },
    {
      title: 'Parallel circuits',
      art: 'parallelArt',
      body: '<p>In a parallel circuit, each bulb has its own branch connected across the cell. Each branch gets the full push of the cell, so each bulb is about as bright as a single bulb.</p><p>If one bulb breaks, only its branch is cut. The other bulbs stay lit.</p><p>Homes are wired in parallel, and each room has its own switch on its own branch.</p>',
      check: { q: 'Why are the lights in a home wired in parallel?', options: ['It uses less wire', 'Each light can be switched on its own and stays on if another fails', 'It makes every bulb dimmer'], answer: 1,
        hint: 'Think about what you want when one bulb blows.', explain: 'Separate branches mean separate control, and one broken bulb does not cut the others off.' }
    }
  ],

  quiz: [
    { lesson: 3, q: 'Two bulbs are in parallel. One of them is removed. What happens to the other?', options: ['It goes off', 'It stays lit', 'It gets dimmer', 'It flickers'], answer: 1,
      explain: 'The other bulb is on its own branch, so current still flows through it.' },
    { lesson: 2, q: 'A bulb is lit by one cell. You add a second identical bulb in series. What happens?',
      options: ['Both are brighter than the single bulb was', 'Both are dimmer than the single bulb was', 'One is bright and one is off', 'Nothing changes'], answer: 1,
      explain: 'The two bulbs share the push of the one cell, so less current flows and both are dimmer.' },
    { lesson: 0, q: 'Find the fault. Why will this bulb not light?', fig: 'faultCircuit', options: ['The switch is open', 'The cell is the wrong way round', 'There are too many wires', 'The bulb is too big'], answer: 0,
      explain: 'The open switch leaves a gap, so the loop is not complete. A bulb lights whichever way round the cell goes.' },
    { lesson: 0, q: 'What does the cell do in a circuit?', options: ['It stores the bulbs\' light', 'It pushes the current around the circuit', 'It stops the current', 'It cools the wires'], answer: 1,
      explain: 'The cell provides the push that moves current around the loop.' },
    { lesson: 1, q: 'Which of these is an insulator?', options: ['A steel paper clip', 'A copper wire', 'A plastic ruler', 'A metal key'], answer: 2,
      explain: 'Plastic does not let current flow. All the others are metals.' },
    { lesson: 1, q: 'Pencil "lead" is made of graphite. Does it conduct?', options: ['No, it is not a metal', 'Yes, graphite conducts even though it is not a metal', 'Only when it is wet', 'Only when it is sharpened'], answer: 1,
      explain: 'Graphite is the one common non-metal that conducts electricity well.' },
    { lesson: 2, q: 'In a series circuit, how does the current compare at different points around the loop?', options: ['It is the same everywhere', 'It is biggest next to the cell', 'It gets used up by each bulb', 'It is zero between bulbs'], answer: 0,
      explain: 'There is only one path, so the same current flows through every part.' },
    { lesson: 3, q: 'You want two lamps that can each be switched on and off on their own. How should you wire them?',
      options: ['Both lamps and one switch in one loop', 'Each lamp on its own branch with its own switch', 'Both lamps in series with two switches', 'Lamps with no switches'], answer: 1,
      explain: 'Parallel branches, each with its own switch, let you control each lamp separately.' }
  ],

  badge: 'Circuit Engineer',

  missions: [
    { t: 'Light it up', win: 'The loop is complete, so current flows from the cell, through the bulb and back.', d: 'Build a circuit that makes a bulb light.', hint: 'You need a cell, a bulb and wires making one complete loop.' },
    { t: 'Take control', win: 'Opening the switch makes a gap in the loop, so the current stops.', d: 'Add a switch so the bulb turns on and off. Use the Hand tool to flip the switch and test it.', hint: 'Put the switch anywhere in the loop.' },
    { t: 'Two in a row', win: 'Both bulbs are dimmer than one bulb on its own, because they share the push of one cell.', d: 'Light two bulbs in series using one cell. How bright are they?', hint: 'Put both bulbs in the same single loop, one after the other.' },
    { t: 'Side by side', win: 'Each bulb has its own branch with the full push of the cell, so both stay bright. Try removing one!', d: 'Light two bulbs in parallel using one cell. Each should be as bright as a single bulb.', hint: 'Give each bulb its own path from one side of the cell to the other.' },
    { t: 'Sound the alarm', win: 'The switch completes the loop and the buzzer sounds. That is how a doorbell works.', d: 'Make the buzzer sound only when a switch is closed.', hint: 'Build a loop with a cell, a buzzer and a switch.' },
    { t: 'Wire a house', win: 'Each room has its own branch and its own switch, just like the wiring in a real home.', d: 'Light two rooms with one cell. Each bulb needs its own switch, and switching one off must leave the other on.', hint: 'Two parallel branches, each with a bulb and a switch.' }
  ],

  // conductor tester: [name, conducts?, why]
  objects: [
    ['Steel paper clip', true, 'Steel is a metal.'], ['Plastic ruler', false, 'Plastic is an insulator.'], ['Metal coin', true, 'Coins are made of metal.'],
    ['Pencil lead (graphite)', true, 'Graphite conducts, even though it is not a metal.'], ['Rubber eraser', false, 'Rubber is an insulator.'],
    ['Aluminium foil', true, 'Aluminium is a metal.'], ['Wooden spoon', false, 'Dry wood is an insulator.'], ['Glass marble', false, 'Glass is an insulator.'], ['Door key', true, 'Keys are made of metal.']
  ],

  teacher: {
    goals: [
      'Explain that current flows only around a complete circuit.',
      'Sort materials into conductors and insulators, including graphite.',
      'Describe how bulbs behave in series and in parallel circuits.',
      'Draw and read circuit diagrams with standard symbols.',
      'Explain why homes are wired in parallel, and spot faults such as an open switch or a short circuit.'
    ],
    plan: [
      { m: 4, t: 'Hook', d: 'Ask the opening question. Students predict, then give one reason to a partner.' },
      { m: 12, t: 'Lessons 1–4', d: 'Read together. Point out the switch from picture view to diagram view in lessons 3 and 4.' },
      { m: 16, t: 'Workbench', d: 'Pairs work through the six missions and the conductor tester. Fast finishers wire the house.' },
      { m: 6, t: 'Final quiz', d: 'Eight questions on their own.' },
      { m: 2, t: 'Wrap up', d: 'Return to the prediction. Remind everyone: small batteries only, never wall sockets.' }
    ],
    worksheet: [
      { q: 'Draw the circuit symbols for a cell, a bulb, a switch and a resistor.', a: 'Cell: a long thin line and a short thick line. Bulb: a circle with a cross. Switch: a gap with a hinged line. Resistor: a rectangle.' },
      { q: 'Why does a bulb go off when you open a switch?', a: 'The switch makes a gap, so the circuit is no longer a complete loop and no current flows.' },
      { q: 'Name two conductors and two insulators.', a: 'For example copper and graphite (conductors); plastic and rubber (insulators).' },
      { q: 'Three bulbs are in series. One breaks. What happens to the other two?', a: 'They both go off, because the only path for the current is broken.' },
      { q: 'Draw a circuit with one cell and two bulbs in parallel.', a: 'Each bulb on its own branch joined across the cell.' },
      { q: 'Why are bulbs in parallel brighter than the same bulbs in series?', a: 'Each parallel branch gets the full push of the cell; in series the bulbs share it.' },
      { q: 'What is a short circuit and why is it dangerous?', a: 'A path with almost no resistance across the cell. A huge current flows and the wires and battery can get very hot.' },
      { q: 'Explain why one blown bulb at home does not switch off the other lights.', a: 'Home lights are wired in parallel, so each bulb has its own branch.' }
    ],
    sample: { students: 28, scores: { 8: 5, 7: 8, 6: 7, 5: 4, 4: 3, 3: 1 }, correct: [24, 17, 25, 26, 25, 15, 18, 20] },
    notes: [
      'The workbench works out real currents, so bulbs really are dimmer in series and stay bright in parallel. Values are for a 1.5 V cell.',
      'A short circuit shows a warning instead of letting anything get hot. Use it to talk about why it is dangerous.',
      'This lesson has no voice, only short sound effects. Sound off silences them.',
      'Safety line shown on every page: only experiment with small batteries, never wall sockets.',
      'Nothing is saved or sent anywhere. Refreshing the page clears progress.'
    ]
  }
};
