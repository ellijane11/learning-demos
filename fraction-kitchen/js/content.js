/* Fraction Kitchen: words, questions and orders. Read by ../shared/kit.js and js/explore.js. */
window.SITE = {
  title: 'Fraction Kitchen',
  subject: 'Maths',
  ages: '8–11',
  minutes: 40,
  exploreLabel: 'Kitchen',
  exploreJourney: 'Cook in the fraction kitchen',
  winLine: 'You are a real fraction chef.',

  opening: {
    q: 'Would you rather have 1/3 or 1/4 of a pizza?',
    lead: 'Fractions are everywhere in a kitchen: slices of pizza, cups of milk, glasses of juice. Make a guess, learn four quick fraction tricks, then run your own restaurant.'
  },

  predict: {
    q: 'Which is more pizza: 1/3 or 1/4?',
    options: ['1/3 is more', '1/4 is more', 'They are the same'],
    revealAfter: 0,
    answer: '1/3 is more!',
    explain: 'Cut a pizza into 3 equal slices and each slice is bigger than when you cut it into 4. The bigger the bottom number, the more slices you share it into, so each slice is smaller.'
  },

  lessons: [
    {
      title: 'What a fraction means',
      art: 'pizzaPair',
      body: '<p>A fraction is part of a whole that has been cut into equal parts.</p><p>The bottom number, the denominator, says how many equal parts the whole is cut into. The top number, the numerator, says how many of those parts you have.</p><p>So 1/3 means one slice of a pizza cut into 3 equal slices. The more slices you cut, the smaller each one gets.</p>',
      check: { q: 'A pizza is cut into 8 equal slices. You eat 3 of them. What fraction did you eat?', options: ['3/8', '8/3', '3/5'], answer: 0,
        hint: 'The bottom number is how many slices the whole pizza has.', explain: 'You ate 3 of the 8 equal slices: 3/8.' }
    },
    {
      title: 'Same amount, different slices',
      art: 'strips',
      body: '<p>Half a pizza is the same amount of pizza whether you cut it into 2 big slices or 4 smaller ones. So 1/2 = 2/4 = 4/8. These are called equivalent fractions.</p><p>To make an equivalent fraction, multiply the top and the bottom by the same number: 1/2 × 2/2 = 2/4.</p>',
      check: { q: 'Which fraction is the same amount as 1/2?', options: ['2/3', '3/6', '2/5'], answer: 1,
        hint: 'Is the top number exactly half of the bottom number?', explain: '3 is half of 6, so 3/6 is the same as 1/2.' }
    },
    {
      title: 'Adding fractions',
      art: 'adding',
      body: '<p>When the bottom numbers are the same, add the top numbers: 1/4 + 2/4 = 3/4. The bottom stays the same, because the slices are still quarters.</p><p>When the bottom numbers are different, change one fraction so they match first. For 1/4 + 1/8, change 1/4 into 2/8. Then 2/8 + 1/8 = 3/8.</p>',
      check: { q: 'What is 2/5 + 1/5?', options: ['3/10', '3/5', '2/25'], answer: 1,
        hint: 'The bottom numbers already match. Add only the tops.', explain: 'Two fifths and one more fifth make three fifths: 3/5.' }
    },
    {
      title: 'Scaling a recipe',
      art: 'recipeCard',
      body: '<p>A recipe says how many people it feeds. To feed more or fewer people, multiply every amount by the same number.</p><p>A recipe for 4 people that you want for 6 people needs 6/4, which is 1 1/2 times as much. So 2/3 cup of milk becomes 2/3 × 3/2 = 1 cup.</p>',
      check: { q: 'A recipe for 2 people uses 1/4 cup of sugar. How much sugar do you need for 4 people?', options: ['1/8 cup', '1/2 cup', '1/4 cup'], answer: 1,
        hint: 'Four people is twice as many as two people.', explain: 'Double it: 1/4 + 1/4 = 2/4, which is 1/2 cup.' }
    }
  ],

  quiz: [
    { lesson: 0, q: 'Which is larger, 1/3 or 1/4?', options: ['1/3', '1/4', 'They are equal'], answer: 0,
      explain: 'A whole cut into 3 parts has bigger parts than a whole cut into 4.' },
    { lesson: 0, q: 'The coloured slices are left over. What fraction of the pizza is left?', fig: 'quizPizza', options: ['3/8', '5/8', '5/3', '8/5'], answer: 1,
      explain: '5 of the 8 equal slices are left: 5/8.' },
    { lesson: 1, q: 'Which fraction is equal to 3/4?', options: ['3/8', '4/3', '6/8', '6/4'], answer: 2,
      explain: 'Multiply the top and bottom of 3/4 by 2 to get 6/8.' },
    { lesson: 1, type: 'order', q: 'Put these fractions in order, smallest first.', items: ['1/8', '1/4', '1/2', '3/4'],
      explain: '1/8 is smallest, then 1/4 (= 2/8), then 1/2 (= 4/8), then 3/4 (= 6/8).' },
    { lesson: 2, q: 'What is 3/4 + 1/8?', options: ['4/12', '4/8', '7/8', '1'], answer: 2,
      explain: 'Change 3/4 into 6/8. Then 6/8 + 1/8 = 7/8.' },
    { lesson: 2, q: 'Riya pours 1/2 a cup of mango juice and then 1/4 cup of orange juice into one glass. How much juice is in the glass?',
      options: ['2/6 cup', '3/4 cup', '1/8 cup', '2/4 cup'], answer: 1,
      explain: '1/2 is the same as 2/4, and 2/4 + 1/4 = 3/4 cup.' },
    { lesson: 3, q: 'A recipe for 4 people uses 2/3 cup of milk. How much milk do you need for 6 people?',
      options: ['3/4 cup', '1 cup', '1 1/3 cups', '2 cups'], answer: 1,
      explain: '6 people is 1 1/2 times 4 people. Half of 2/3 is 1/3, and 2/3 + 1/3 = 1 cup.' },
    { lesson: 3, q: 'A recipe serves 2 people. You need to feed 8. What do you multiply every amount by?',
      options: ['2', '4', '6', '8'], answer: 1,
      explain: '8 people is 4 times as many as 2 people, so multiply every amount by 4.' }
  ],

  badge: 'Fraction Chef',

  customers: [
    { name: 'Aunty Meena', skin: '#a8673e', hair: '#2b1b14', style: 'bun', top: '#2f8f83' },
    { name: 'Sam', skin: '#f1c7a5', hair: '#c9752d', style: 'short', top: '#3b6fd8' },
    { name: 'Zoya', skin: '#7b4a2c', hair: '#1c120d', style: 'curly', top: '#e0567a' },
    { name: 'Mr Okafor', skin: '#5a3420', hair: '#1a1a1a', style: 'bald', top: '#7a55c9' },
    { name: 'Lin', skin: '#f3d2b3', hair: '#1d1716', style: 'pony', top: '#f2a33a' },
    { name: 'Dev', skin: '#c58b5c', hair: '#2a1c16', style: 'cap', top: '#2c9c5a' }
  ],

  // the restaurant shift: pizza = tap n of d slices; juice = fill a glass marked in d parts; pick = choose an answer
  orders: [
    { who: 0, say: 'Three-eighths of a pizza, please!', type: 'pizza', d: 8, n: 3 },
    { who: 1, say: 'I am very hungry. Two-thirds of a pizza for me!', type: 'pizza', d: 3, n: 2 },
    { who: 2, say: 'I want the bigger slice. Is two-fifths or three-tenths bigger?', type: 'pick', options: ['2/5', '3/10'], answer: 0, why: '2/5 is the same as 4/10, which is more than 3/10.' },
    { who: 3, say: 'Fill my glass with one half plus one quarter of juice, please.', type: 'juice', parts: [[1, 2], [1, 4]], d: 4 },
    { who: 4, say: 'Half a pizza, please, but cut into eighths.', type: 'pizza', d: 8, n: 4 },
    { who: 5, say: 'Five-sixths of a pizza for my family.', type: 'pizza', d: 6, n: 5 },
    { who: 0, say: 'Quick question, chef. Is one-third the same as two-sixths?', type: 'pick', options: ['Yes, they are equal', 'No, 2/6 is more', 'No, 1/3 is more'], answer: 0, why: 'Multiply the top and bottom of 1/3 by 2 and you get 2/6.' },
    { who: 1, say: 'One quarter plus one eighth of a glass of juice, please.', type: 'juice', parts: [[1, 4], [1, 8]], d: 8 },
    { who: 2, say: 'Seven-twelfths of a pizza, please!', type: 'pizza', d: 12, n: 7 },
    { who: 3, say: 'I would like the bigger slice: three-quarters or five-eighths?', type: 'pick', options: ['3/4', '5/8'], answer: 0, why: '3/4 is the same as 6/8, which is more than 5/8.' }
  ],

  // banana pancakes for 4 people: [top, bottom, unit, ingredient]
  recipe: { name: 'Banana pancakes', serves: 4, items: [[2, 1, 'cup', 'flour'], [2, 3, 'cup', 'milk'], [1, 2, 'cup', 'mashed banana'], [1, 4, 'cup', 'sugar'], [3, 4, 'teaspoon', 'baking powder'], [1, 1, '', 'egg']] },

  teacher: {
    goals: [
      'Explain what the numerator and denominator of a fraction mean.',
      'Compare unit fractions such as 1/3 and 1/4, and explain which is larger.',
      'Find equivalent fractions by multiplying the top and bottom by the same number.',
      'Add fractions, including ones with different denominators.',
      'Scale a recipe up or down by multiplying every amount by the same fraction.'
    ],
    plan: [
      { m: 5, t: 'Hook', d: 'Pizza question on the projector. Hands up for 1/3 or 1/4, then a quick reason from each side.' },
      { m: 12, t: 'Lessons 1–4', d: 'One lesson every three minutes. Pairs agree on each quick check before tapping.' },
      { m: 14, t: 'Kitchen', d: 'Pairs try the pizza cutter, fraction wall and juice bar, then the 10-order restaurant shift.' },
      { m: 6, t: 'Final quiz', d: 'Eight questions on their own. Results appear straight away.' },
      { m: 3, t: 'Wrap up', d: 'Back to the pizza question. Worksheet as an exit ticket or homework.' }
    ],
    worksheet: [
      { q: 'Shade 3/8 of a pizza cut into 8 slices. What fraction is not shaded?', a: '5/8.' },
      { q: 'Which is bigger, 1/5 or 1/6? Explain how you know.', a: '1/5. The whole is cut into fewer parts, so each part is bigger.' },
      { q: 'Write two fractions that are equal to 2/3.', a: 'For example 4/6 and 6/9 (any fraction where the top and bottom are both multiplied by the same number).' },
      { q: 'Work out 1/6 + 3/6.', a: '4/6, which is the same as 2/3.' },
      { q: 'Work out 1/2 + 3/8.', a: '4/8 + 3/8 = 7/8.' },
      { q: 'Put in order, smallest first: 2/3, 1/6, 1/2.', a: '1/6, 1/2, 2/3.' },
      { q: 'A recipe for 4 uses 3/4 cup of rice. How much rice is needed for 8 people?', a: '1 1/2 cups (3/4 × 2 = 6/4).' },
      { q: 'A recipe for 6 uses 3 cups of flour. How much flour is needed for 2 people?', a: '1 cup (divide by 3).' }
    ],
    sample: { students: 30, scores: { 8: 7, 7: 9, 6: 6, 5: 4, 4: 3, 2: 1 }, correct: [30, 28, 23, 21, 18, 25, 17, 27] },
    notes: [
      'Fractions are written as 3/4 in questions so they read clearly on every screen. The kitchen tools show them stacked.',
      'The restaurant shift counts customers served right first time. Wrong answers can be fixed and served again.',
      'Customer orders can be read aloud with the voice buttons. The voice never plays on its own.',
      'Nothing is saved or sent anywhere. Refreshing the page clears progress.'
    ]
  }
};
