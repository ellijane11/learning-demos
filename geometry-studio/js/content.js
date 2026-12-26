/* Geometry Studio: words, questions and missions. Read by ../shared/kit.js and js/explore.js. */
window.SITE = {
  title: 'Geometry Studio',
  subject: 'Maths',
  ages: '11–14',
  minutes: 40,
  voice: false, // short captions only
  exploreLabel: 'Studio',
  exploreJourney: 'Drag triangles, build areas and solve four missions',
  winLine: 'You can reason about angles, areas and right-angled triangles.',

  opening: {
    q: 'Can you draw a triangle with two right angles?',
    lead: 'Try it in your head, or on paper. Then find out the rule every triangle obeys, build shapes on a grid, and use geometry to design a garden, a roof and more.'
  },

  predict: {
    q: 'Can a triangle have two right angles?',
    options: ['Yes', 'No', 'Only a very big triangle'],
    revealAfter: 0,
    answer: 'No.',
    explain: 'The angles in any triangle add up to 180°. Two right angles already make 90° + 90° = 180°, leaving 0° for the third corner. The two sides would be parallel and would never meet, so there is no triangle.'
  },

  lessons: [
    {
      title: 'Angles in a triangle',
      art: 'tearArt',
      body: '<p>Cut out any triangle, tear off its three corners and put them side by side. They always make a straight line.</p><p>A straight line is 180°, so <b>the three angles of any triangle add up to 180°</b>.</p><p>That means if you know two angles, you can work out the third: take them away from 180°.</p>',
      check: { q: 'A triangle has angles of 90° and 30°. What is the third angle?', options: ['60°', '120°', '90°'], answer: 0,
        hint: 'Work out 180 − 90 − 30.', explain: '180° − 90° − 30° = 60°.' }
    },
    {
      title: 'Area of rectangles and triangles',
      art: 'areaArt',
      body: '<p>Area is the space inside a shape, counted in squares, such as cm² or m².</p><p><b>Rectangle:</b> area = length × width.</p><p><b>Triangle:</b> a triangle is exactly half of a rectangle with the same base and height, so area = ½ × base × height. The height is measured straight up, at right angles to the base.</p>',
      check: { q: 'A triangle has a base of 8 cm and a height of 5 cm. What is its area?', options: ['40 cm²', '20 cm²', '13 cm²'], answer: 1,
        hint: 'Half of 8 × 5.', explain: '½ × 8 × 5 = 20 cm².' }
    },
    {
      title: 'Perimeter and area are different',
      art: 'perimArt',
      body: '<p>Perimeter is the distance all the way round a shape. Area is the space inside.</p><p>Shapes with the same perimeter can have very different areas. A 1 × 5 rectangle and a 3 × 3 square both have a perimeter of 12, but areas of 5 and 9.</p><p>For a fixed perimeter, the closer a rectangle is to a square, the bigger its area.</p>',
      check: { q: 'What is the perimeter of a 5 cm by 3 cm rectangle?', options: ['15 cm', '8 cm', '16 cm'], answer: 2,
        hint: 'Add all four sides: 5 + 3 + 5 + 3.', explain: '5 + 3 + 5 + 3 = 16 cm. (15 cm² would be its area.)' }
    },
    {
      title: 'Pythagoras\' theorem',
      art: 'pythArt',
      body: '<p>In a right-angled triangle, the longest side, opposite the right angle, is called the hypotenuse.</p><p>Draw a square on each side. <b>The two smaller squares together have exactly the same area as the big one</b>: a² + b² = c².</p><p>So if the short sides are 3 and 4: 9 + 16 = 25, and √25 = 5. Builders use this to check corners are square.</p>',
      check: { q: 'The short sides of a right-angled triangle are 6 cm and 8 cm. How long is the longest side?', options: ['14 cm', '10 cm', '48 cm'], answer: 1,
        hint: '6² + 8² = 36 + 64. What is the square root?', explain: '36 + 64 = 100, and √100 = 10 cm.' }
    }
  ],

  quiz: [
    { lesson: 0, q: 'Two angles of a triangle are 50° and 60°. What is the third angle?', options: ['70°', '80°', '110°', '90°'], answer: 0,
      explain: '180° − 50° − 60° = 70°.' },
    { lesson: 3, q: 'The short sides of a right-angled triangle are 3 cm and 4 cm. How long is the longest side?', options: ['7 cm', '5 cm', '6 cm', '12 cm'], answer: 1,
      explain: '3² + 4² = 9 + 16 = 25, and √25 = 5 cm.' },
    { lesson: 2, q: 'A rectangle has a perimeter of 24 m. Which size gives the largest area?', options: ['10 m × 2 m', '8 m × 4 m', '6 m × 6 m', '11 m × 1 m'], answer: 2,
      explain: 'All have a perimeter of 24 m. The areas are 20, 32, 36 and 11 m², so the square, 6 m × 6 m, is largest.' },
    { lesson: 1, q: 'What is the area of a triangle with base 10 cm and height 6 cm?', fig: 'quizTri', options: ['60 cm²', '16 cm²', '30 cm²', '32 cm²'], answer: 2,
      explain: '½ × 10 × 6 = 30 cm².' },
    { lesson: 0, q: 'Can a triangle have angles of 100° and 90°?', options: ['Yes', 'No, those two already add to more than 180°', 'Only if it is isosceles', 'Only if the third angle is 10°'], answer: 1,
      explain: '100° + 90° = 190°, which is already more than 180°.' },
    { lesson: 1, q: 'What is the area of a 7 m by 4 m rectangle?', options: ['11 m²', '22 m²', '28 m²', '14 m²'], answer: 2,
      explain: '7 × 4 = 28 m².' },
    { lesson: 3, q: 'Which set of side lengths makes a right-angled triangle?', options: ['5, 12, 13', '4, 5, 6', '2, 3, 4', '6, 7, 8'], answer: 0,
      explain: '5² + 12² = 25 + 144 = 169 = 13². None of the others work.' },
    { lesson: 0, q: 'All three angles of an equilateral triangle are equal. What is each angle?', options: ['90°', '45°', '60°', '30°'], answer: 2,
      explain: '180° ÷ 3 = 60°.' }
  ],

  badge: 'Geometry Pro',

  missions: [
    { id: 'garden', t: 'Fence the largest garden', d: 'You have 24 m of fence to make a rectangular garden. Which width gives the most space for plants?' },
    { id: 'roof', t: 'Build a roof', art: 'roofArt', d: 'A roof is 8 m wide and its peak is 3 m above the walls. How long is each sloping beam?', ans: 5, unit: 'm',
      hint: 'Each half of the roof is a right-angled triangle with sides 4 m and 3 m.', why: '4² + 3² = 16 + 9 = 25, and √25 = 5 m.' },
    { id: 'bridge', t: 'Brace a bridge', art: 'bridgeArt', d: 'A triangular brace on a bridge has angles of 40° and 75°. What is the third angle?', ans: 65, unit: '°',
      hint: 'The three angles add up to 180°.', why: '180° − 40° − 75° = 65°.' },
    { id: 'kite', t: 'Fly a kite', art: 'kiteArt', d: 'A kite string is 13 m long and pulled tight. The kite is 12 m above your hand. How far along the ground is the point right under the kite?', ans: 5, unit: 'm',
      hint: 'The string is the hypotenuse: 13² = 12² + ?².', why: '13² − 12² = 169 − 144 = 25, and √25 = 5 m.' }
  ],

  teacher: {
    goals: [
      'Show that the angles in a triangle add up to 180° and use this to find missing angles.',
      'Calculate the area of rectangles and triangles, using a height at right angles to the base.',
      'Tell perimeter and area apart, and see that a square encloses the most area for a fixed perimeter.',
      'Use Pythagoras\' theorem to find the longest side of a right-angled triangle.',
      'Apply these ideas to real problems: gardens, roofs, bridges and kites.'
    ],
    plan: [
      { m: 4, t: 'Hook', d: 'Ask the opening question. Let students try to sketch a triangle with two right angles.' },
      { m: 12, t: 'Lessons 1–4', d: 'Read together. Demonstrate the corner-tearing in lesson 1 with a paper triangle if you can.' },
      { m: 16, t: 'Studio', d: 'Pairs drag the triangle, build areas, explore Pythagoras, then work through the four missions.' },
      { m: 6, t: 'Final quiz', d: 'Eight questions on their own.' },
      { m: 2, t: 'Wrap up', d: 'Back to the prediction: why can\'t two right angles fit in a triangle?' }
    ],
    worksheet: [
      { q: 'Two angles of a triangle are 35° and 85°. Find the third angle.', a: '180° − 35° − 85° = 60°.' },
      { q: 'Explain why a triangle cannot have two obtuse angles.', a: 'Two obtuse angles are each more than 90°, so together they are more than 180°.' },
      { q: 'Find the area of a rectangle 9 cm by 6 cm.', a: '54 cm².' },
      { q: 'Find the area of a triangle with base 12 cm and height 7 cm.', a: '½ × 12 × 7 = 42 cm².' },
      { q: 'A rectangle has a perimeter of 20 m. Which whole-number size gives the largest area?', a: '5 m × 5 m, with an area of 25 m².' },
      { q: 'The short sides of a right-angled triangle are 5 cm and 12 cm. Find the longest side.', a: '25 + 144 = 169, √169 = 13 cm.' },
      { q: 'A ladder 10 m long reaches 8 m up a wall. How far is its foot from the wall?', a: '100 − 64 = 36, √36 = 6 m.' },
      { q: 'Is a triangle with sides 7, 8 and 11 right-angled? Show your working.', a: '49 + 64 = 113, but 11² = 121, so no.' }
    ],
    sample: { students: 29, scores: { 8: 5, 7: 8, 6: 7, 5: 5, 4: 3, 3: 1 }, correct: [26, 22, 17, 21, 25, 27, 16, 24] },
    notes: [
      'All shapes are drawn by code on a live grid, so angles and lengths on screen are worked out from the drawing.',
      'The triangle lab rounds angles to whole degrees; the third angle is shown so the three always add to 180°.',
      'This lesson has no voice. Captions explain each step, and light sound effects can be turned off with Sound off.',
      'In projector mode the triangle and area builder can be dragged on a smartboard.',
      'Nothing is saved or sent anywhere. Refreshing the page clears progress.'
    ]
  }
};
