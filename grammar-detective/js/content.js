/* Grammar Detective: words, cases, picture pairs and the final case. Read by ../shared/kit.js and js/explore.js.
   Voice reads example sentences aloud, with and without their punctuation, only when Play is pressed. */
window.SITE = {
  title: 'Grammar Detective',
  subject: 'English',
  ages: '9–12',
  minutes: 40,
  exploreLabel: 'Casebook',
  voiceLessons: false, // voice bars sit beside the example sentences instead
  exploreJourney: 'Solve five cases, match sentences to pictures, line up words and crack the final case',
  winLine: 'Sharp eyes, Detective. No grammar crime gets past you.',

  opening: {
    q: 'How can one comma save Grandma?',
    lead: 'Join Detective Asha and her assistant Pip. Tiny marks and little words can change what a sentence means, sometimes in very funny ways. Learn the clues, then solve five cases and the mystery of the missing mangoes.'
  },

  predict: {
    q: 'Read these two sentences. What does the comma change?',
    art: 'grandmaFig',
    options: ['Nothing, it just looks neater', 'Whether we are talking to Grandma or about eating her', 'It makes the sentence a question'],
    revealAfter: 1,
    answer: 'Whether we are talking to Grandma or about eating her.',
    explain: '"Let\'s eat, Grandma!" invites Grandma to eat with us. Without the comma, "Let\'s eat Grandma!" sounds like Grandma is the dinner. One little comma saves Grandma.'
  },

  lessons: [
    {
      title: 'Commas that save Grandma',
      art: 'grandmaFig',
      body: '<p>A comma tells the reader to take a tiny pause. It also shows which words belong together.</p><ul><li><b>Talking to someone:</b> put a comma before or after their name.</li><li><b>Lists:</b> put commas between the items: <i>eggs, milk, bread and jam</i>.</li><li><b>After an opening phrase:</b> <i>After lunch, we played cricket.</i></li></ul><p>Listen to the difference:</p>'
        + '<div class="said"><p id="s-l1a" class="ex bad">Let\'s eat Grandma!</p><div class="voice" data-t="s-l1a"></div></div>'
        + '<div class="said"><p id="s-l1b" class="ex good">Let\'s eat, Grandma!</p><div class="voice" data-t="s-l1b"></div></div>',
      check: { q: 'Which sentence is talking to Ravi?', options: ['Ravi can you help me?', 'Ravi, can you help me?', 'Ravi can, you help me?'], answer: 1,
        hint: 'Put the comma straight after the name of the person you are speaking to.', explain: '"Ravi, can you help me?" The comma comes after the name of the person you are talking to.' }
    },
    {
      title: 'Apostrophes: missing letters and belonging',
      art: 'apostropheArt',
      body: '<p>An apostrophe has two jobs.</p><ul><li><b>Missing letters:</b> it shows where letters were taken out. <i>do not → don\'t</i>, <i>let us → let\'s</i>, <i>it is → it\'s</i>.</li><li><b>Belonging:</b> <i>Meena\'s pencil</i> (one Meena). For a plural ending in s, the apostrophe goes after the s: <i>the girls\' room</i> (more than one girl).</li></ul><p><b>Watch out:</b> <i>its</i> (belonging) has no apostrophe. <i>The dog wagged its tail.</i> Only use <i>it\'s</i> when you mean <i>it is</i> or <i>it has</i>.</p>'
        + '<div class="said"><p id="s-l2a" class="ex">My sister\'s friends are here. (one sister)</p><div class="voice" data-t="s-l2a"></div></div>'
        + '<div class="said"><p id="s-l2b" class="ex">My sisters\' friends are here. (two or more sisters)</p><div class="voice" data-t="s-l2b"></div></div>',
      check: { q: 'The cat licked ___ paws.', options: ['it\'s', 'its', 'its\''], answer: 1,
        hint: 'Could you say "it is" instead? If not, no apostrophe.', explain: '"Its" shows belonging, so it has no apostrophe. "It\'s" only means "it is" or "it has".' }
    },
    {
      title: 'Verbs that agree and stay on time',
      art: 'agreeArt',
      body: '<p><b>Agreement:</b> the verb must match its subject. One thing takes <i>is</i> or <i>was</i>; more than one takes <i>are</i> or <i>were</i>.</p><p>Find the real subject. In <i>The bag of mangoes is heavy</i>, the subject is <b>the bag</b>, which is one thing, so we use <b>is</b>. The mangoes are only inside it.</p><p><b>Tenses:</b> keep the time the same through a sentence. <i>Yesterday I <b>went</b> to the market and <b>bought</b> mangoes.</i> Not <i>Yesterday I go</i>.</p>'
        + '<div class="said"><p id="s-l3a" class="ex bad">The bag of mangoes are heavy.</p><div class="voice" data-t="s-l3a"></div></div>'
        + '<div class="said"><p id="s-l3b" class="ex good">The bag of mangoes is heavy.</p><div class="voice" data-t="s-l3b"></div></div>',
      check: { q: 'The box of crayons ___ on the table.', options: ['is', 'are', 'were'], answer: 0,
        hint: 'What is on the table: the box or the crayons?', explain: 'The subject is "the box", one thing, so we use "is".' }
    },
    {
      title: 'Misplaced phrases',
      art: 'misplacedArt',
      body: '<p>A describing phrase should sit right next to the thing it describes. If it lands next to the wrong word, the sentence says something silly.</p><p><i>Running down the road, the bus left without Ravi.</i> This says <b>the bus</b> was running down the road!</p><p>Fix it by putting the right person next to the phrase: <i>Running down the road, <b>Ravi</b> watched the bus leave without him.</i></p>'
        + '<div class="said"><p id="s-l4a" class="ex bad">I saw a cat riding my bike.</p><div class="voice" data-t="s-l4a"></div></div>'
        + '<div class="said"><p id="s-l4b" class="ex good">Riding my bike, I saw a cat.</p><div class="voice" data-t="s-l4b"></div></div>',
      check: { q: '"Ravi waved at the giraffe in his pyjamas." What does this sentence say?', options: ['That Ravi wore pyjamas', 'That the giraffe wore pyjamas', 'That nobody wore pyjamas'], answer: 1,
        hint: 'Which word is right next to "in his pyjamas"?', explain: 'The phrase sits next to "the giraffe", so it says the giraffe wore pyjamas. Better: "In his pyjamas, Ravi waved at the giraffe."' }
    }
  ],

  quiz: [
    { lesson: 0, q: '"Lets eat Grandma!" Which version invites Grandma to eat with us?', fig: 'grandmaFig', options: ['Let\'s eat Grandma!', 'Let\'s eat, Grandma!', 'Lets eat, Grandma!', 'Let\'s, eat Grandma!'], answer: 1,
      explain: 'It needs an apostrophe in "Let\'s" (let us) and a comma before "Grandma", the person we are talking to.' },
    { lesson: 2, q: 'Which sentence is correct?', options: ['The bag of mangoes are heavy.', 'The bag of mangoes is heavy.', 'The bag of mangoes were heavy.', 'The bag of mangoes am heavy.'], answer: 1,
      explain: 'The subject is "the bag", one thing, so it takes "is".' },
    { lesson: 3, q: '"Running down the road, the bus left without Ravi." What is wrong?', options: ['It says the bus was running down the road', 'It needs a question mark', 'It should say "leaves" not "left"', 'Nothing is wrong'], answer: 0,
      explain: 'The phrase "Running down the road" sits next to "the bus", so it says the bus was running.' },
    { lesson: 1, q: 'The puppy chased ___ ball.', options: ['it\'s', 'its', 'its\'', 'it is'], answer: 1,
      explain: '"Its" shows belonging and has no apostrophe.' },
    { lesson: 1, q: 'Which shows toys that belong to more than one boy?', options: ['the boy\'s toys', 'the boys\' toys', 'the boys toy\'s', 'the boy\'s\' toys'], answer: 1,
      explain: 'For a plural ending in s, the apostrophe goes after the s: the boys\' toys.' },
    { lesson: 2, q: '"Yesterday we walk to the park and saw a peacock." Which change fixes it?', options: ['walk → walked', 'saw → see', 'Yesterday → Tomorrow', 'peacock → peacocks'], answer: 0,
      explain: 'Yesterday is in the past, so "walk" must become "walked" to match "saw".' },
    { lesson: 0, q: 'Which list is punctuated correctly?', options: ['I packed apples bananas and grapes.', 'I packed, apples, bananas, and, grapes.', 'I packed apples, bananas and grapes.', 'I packed apples bananas, and grapes.'], answer: 2,
      explain: 'Commas go between the items in a list: apples, bananas and grapes.' },
    { lesson: 3, q: 'Which sentence is clear and sensible?', options: ['I saw a cat riding my bike.', 'Riding my bike, I saw a cat.', 'A cat riding my bike, I saw.', 'My bike I saw riding a cat.'], answer: 1,
      explain: '"Riding my bike" sits next to "I", so it is clear that I was riding the bike.' }
  ],

  badge: 'Grammar Detective',

  cases: [
    { id: 'comma', name: 'The Grandma Mystery', rule: 'Commas', clue: 'Tap the word next to where a comma is missing.',
      items: [
        { s: 'Let\'s eat Grandma!', at: [1, 2], fixes: ['Let\'s eat, Grandma!', 'Let\'s, eat Grandma!', 'Let\'s eat Grandma,!'], answer: 0, why: 'The comma shows we are talking to Grandma, not planning to eat her.' },
        { s: 'I bought eggs milk bread and jam.', at: [2, 3, 4], fixes: ['I bought, eggs milk bread and jam.', 'I bought eggs, milk, bread and jam.', 'I bought eggs milk, bread, and, jam.'], answer: 1, why: 'Commas separate the items in a list.' },
        { s: 'Ravi can you help me?', at: [0, 1], fixes: ['Ravi can, you help me?', 'Ravi can you, help me?', 'Ravi, can you help me?'], answer: 2, why: 'Put a comma after the name of the person you are talking to.' }
      ] },
    { id: 'apos', name: 'The Missing Letters', rule: 'Apostrophes', clue: 'Tap the word with the apostrophe problem.',
      items: [
        { s: 'The dog chased it\'s tail.', at: [3], fixes: ['The dog chased its tail.', 'The dog chased its\' tail.', 'The dogs chased it\'s tail.'], answer: 0, why: '"Its" shows belonging, with no apostrophe. "It\'s" means "it is".' },
        { s: 'We can\'t find Meenas pencil.', at: [3], fixes: ['We can\'t find Meenas\' pencil.', 'We can\'t find Meena\'s pencil.', 'We can\'t find Meena pencil\'s.'], answer: 1, why: 'The pencil belongs to Meena, so add \'s: Meena\'s.' },
        { s: 'Dont forget your umbrella.', at: [0], fixes: ['Do\'nt forget your umbrella.', 'Dont\' forget your umbrella.', 'Don\'t forget your umbrella.'], answer: 2, why: 'The apostrophe goes where the letter o was taken out of "do not".' }
      ] },
    { id: 'agree', name: 'The Odd Verb Out', rule: 'Agreement', clue: 'Tap the verb that does not match its subject.',
      items: [
        { s: 'The bag of mangoes are heavy.', at: [4], fixes: ['The bag of mangoes is heavy.', 'The bag of mangoes am heavy.', 'The bag of mangoes were heavy.'], answer: 0, why: 'The subject is "the bag", one thing, so use "is".' },
        { s: 'The children was singing.', at: [2], fixes: ['The children is singing.', 'The children were singing.', 'The childrens was singing.'], answer: 1, why: '"Children" means more than one, so use "were".' },
        { s: 'Each of the girls have a kite.', at: [4], fixes: ['Each of the girl have a kite.', 'Each of the girls having a kite.', 'Each of the girls has a kite.'], answer: 2, why: '"Each" means each one, so use "has".' }
      ] },
    { id: 'tense', name: 'The Time Traveller', rule: 'Tenses', clue: 'Tap the verb that is in the wrong time.',
      items: [
        { s: 'Yesterday I go to the market.', at: [2], fixes: ['Yesterday I went to the market.', 'Yesterday I goes to the market.', 'Yesterday I going to the market.'], answer: 0, why: '"Yesterday" is the past, so use "went".' },
        { s: 'She opened the box and finds a kitten.', at: [5], fixes: ['She opens the box and found a kitten.', 'She opened the box and found a kitten.', 'She opened the box and finding a kitten.'], answer: 1, why: 'Keep the same time: opened and found are both past.' },
        { s: 'Tomorrow we visited Grandpa.', at: [2], fixes: ['Tomorrow we have visited Grandpa.', 'Tomorrow we visit Grandpa yesterday.', 'Tomorrow we will visit Grandpa.'], answer: 2, why: '"Tomorrow" is the future, so use "will visit".' }
      ] },
    { id: 'phrase', name: 'The Runaway Bus', rule: 'Misplaced phrases', clue: 'Tap the part that ends up describing the wrong thing.',
      items: [
        { s: 'Running down the road, the bus left without Ravi.', tok: ['Running down the road,', 'the bus', 'left', 'without Ravi.'], at: [0, 1], fixes: ['Running down the road, Ravi watched the bus leave without him.', 'The bus, running down the road, left without Ravi.', 'Running down the road, the bus left Ravi.'], answer: 0, why: 'Put Ravi right next to "Running down the road", because Ravi was the one running.' },
        { s: 'I saw a cat riding my bike.', tok: ['I saw', 'a cat', 'riding my bike.'], at: [1, 2], fixes: ['I saw riding a cat my bike.', 'Riding my bike, I saw a cat.', 'A cat saw me riding my bike.'], answer: 1, why: 'Now "Riding my bike" sits next to "I", so the cat is not on the bike.' },
        { s: 'Ravi waved at the giraffe in his pyjamas.', tok: ['Ravi waved', 'at the giraffe', 'in his pyjamas.'], at: [2], fixes: ['Ravi waved in the giraffe at his pyjamas.', 'At the giraffe, Ravi waved his pyjamas.', 'In his pyjamas, Ravi waved at the giraffe.'], answer: 2, why: 'Move "In his pyjamas" next to Ravi so the giraffe is not wearing them.' }
      ] }
  ],

  pairs: [
    { a: 'Let\'s eat Grandma!', b: 'Let\'s eat, Grandma!', artA: 'pot', artB: 'table', note: 'The comma turns Grandma from the dinner into a dinner guest.' },
    { a: 'My sister\'s friends are here.', b: 'My sisters\' friends are here.', artA: 'sister1', artB: 'sister2', note: 'Apostrophe before the s: one sister. After the s: two or more sisters.' },
    { a: 'I saw a cat riding my bike.', b: 'Riding my bike, I saw a cat.', artA: 'catbike', artB: 'kidbike', note: 'Move the phrase and the cat gets off the bike.' },
    { a: 'Ravi waved at the giraffe in his pyjamas.', b: 'In his pyjamas, Ravi waved at the giraffe.', artA: 'giraffepj', artB: 'ravipj', note: 'Put "in his pyjamas" next to Ravi and the giraffe can stop dressing up.' }
  ],

  lineup: [
    { tiles: ['Grandma', 'eat', '!', 'Let\'s', ','], answers: ['Let\'s eat, Grandma!'], hint: 'Invite Grandma to dinner. Do not eat her.' },
    { tiles: ['heavy', 'The', 'are', 'of', 'is', 'bag', 'mangoes', '.'], answers: ['The bag of mangoes is heavy.'], hint: 'One tile is a trap. The bag is one thing.' },
    { tiles: ['Ravi', 'the', 'Running', 'bus', ',', 'road', 'missed', 'down', 'the', '.'], answers: ['Running down the road, Ravi missed the bus.'], hint: 'Start with the describing phrase, then the person it describes.' },
    { tiles: ['tail', 'cat', 'it\'s', 'chased', 'its', 'Meena\'s', '.'], answers: ['Meena\'s cat chased its tail.'], hint: 'One tile is a trap. Which "its" shows belonging?' }
  ],

  // the final case: text in plain parts, and parts with a mistake [wrong, fixed, kind]
  final: {
    title: 'The Case of the Missing Mangoes',
    parts: [
      ['Last Sunday, Aunty Rosa'], ['bakes', 'baked', 'Tenses'], ['a mango cake. The basket of mangoes'], ['were', 'was', 'Agreement'],
      ['on the table. When she came back, the mangoes'], ['was', 'were', 'Agreement'], ['gone!'], ['"Its', '"It\'s', 'Apostrophes'],
      ['a mystery," said Ravi.'], ['"Lets', '"Let\'s', 'Apostrophes'], ['look for'], ['clues Grandma!"', 'clues, Grandma!"', 'Commas'],
      ['Sniffing the floor, the mangoes were found by Pip.', 'Sniffing the floor, Pip found the mangoes.', 'Misplaced phrases'],
      ['They were under the sofa. Pip'], ['wag', 'wagged', 'Tenses'], ['his tail happily.']
    ]
  },

  rules: [
    { case: 'comma', name: 'Commas', rule: 'Use a comma after the name of someone you are talking to, between items in a list, and after an opening phrase.', ex: 'Let\'s eat, Grandma! · eggs, milk, bread and jam' },
    { case: 'apos', name: 'Apostrophes', rule: 'An apostrophe shows missing letters (don\'t) or belonging (Meena\'s). Plural ending in s: the apostrophe goes after the s (the girls\' room). "Its" has no apostrophe when it shows belonging.', ex: 'Don\'t touch Meena\'s pencil. The dog wagged its tail.' },
    { case: 'agree', name: 'Agreement', rule: 'The verb matches the real subject. One thing: is, was, has. More than one: are, were, have.', ex: 'The bag of mangoes is heavy. The children were singing.' },
    { case: 'tense', name: 'Tenses', rule: 'Keep the time the same through a sentence. Time words like yesterday and tomorrow are big clues.', ex: 'Yesterday I went to the market and bought mangoes.' },
    { case: 'phrase', name: 'Misplaced phrases', rule: 'Put a describing phrase right next to the person or thing it describes.', ex: 'Running down the road, Ravi missed the bus.' }
  ],

  teacher: {
    goals: [
      'Use commas for direct address, in lists and after opening phrases.',
      'Use apostrophes for missing letters and for belonging, including plural possession and its/it\'s.',
      'Make verbs agree with the real subject of a sentence.',
      'Keep tenses consistent within a sentence.',
      'Spot and fix misplaced describing phrases.'
    ],
    plan: [
      { m: 4, t: 'Hook', d: 'Write "Let\'s eat Grandma!" on the board. Ask what is wrong and let students predict.' },
      { m: 12, t: 'Lessons 1–4', d: 'Read together. Play each example sentence with and without its punctuation.' },
      { m: 16, t: 'Casebook', d: 'Pairs solve the five cases, match the picture pairs, then race through the final case.' },
      { m: 6, t: 'Final quiz', d: 'Eight questions on their own.' },
      { m: 2, t: 'Wrap up', d: 'Print the rule notebook, or ask students to write their own funny sentence pair.' }
    ],
    worksheet: [
      { q: 'Add punctuation so nobody eats Grandma: Lets eat Grandma', a: 'Let\'s eat, Grandma!' },
      { q: 'Add commas: I packed pens pencils a ruler and glue.', a: 'I packed pens, pencils, a ruler and glue.' },
      { q: 'Choose its or it\'s: ___ raining, and the dog has lost ___ ball.', a: 'It\'s raining, and the dog has lost its ball.' },
      { q: 'Write the belonging form: the shoes of my two brothers.', a: 'My brothers\' shoes.' },
      { q: 'Correct the verb: The bag of mangoes are heavy.', a: 'The bag of mangoes is heavy.' },
      { q: 'Correct the tense: Yesterday we go to the beach and found shells.', a: 'Yesterday we went to the beach and found shells.' },
      { q: 'What is wrong with: Running down the road, the bus left without Ravi?', a: 'It says the bus was running. Better: Running down the road, Ravi watched the bus leave without him.' },
      { q: 'Draw a funny picture for: I saw a cat riding my bike. Then rewrite it so it is clear.', a: 'Picture of a cat on a bike. Clear version: Riding my bike, I saw a cat.' }
    ],
    sample: { students: 30, scores: { 8: 7, 7: 9, 6: 6, 5: 4, 4: 3, 3: 1 }, correct: [26, 23, 21, 19, 17, 24, 27, 25] },
    notes: [
      'British English punctuation rules are used (no comma before "and" in a simple list). Adjust if your school teaches the serial comma.',
      'Voice reads example sentences only when someone presses Play. Listen for the pause that a comma adds.',
      'The final case has exactly eight mistakes: two tense, two agreement, two apostrophe, one comma and one misplaced phrase.',
      'The rule notebook prints on its own page. Nothing is saved or sent anywhere, and refreshing clears progress.'
    ]
  }
};
