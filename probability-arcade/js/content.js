/* Probability Arcade: words, questions and game rounds. Read by ../shared/kit.js and js/explore.js.
   No money, betting, cards or slot machines anywhere in this site. */
window.SITE = {
  title: 'Probability Arcade',
  subject: 'Maths',
  ages: '12–15',
  minutes: 40,
  voice: false, // light sounds only
  exploreLabel: 'Arcade',
  exploreJourney: 'Flip, roll and spin thousands of times, then spot the unfair machines',
  winLine: 'You can predict what chance will do, and spot when something is not fair.',

  opening: {
    q: 'A coin lands heads five times in a row. What comes next?',
    lead: 'Many people feel tails must be "due". Make your guess, learn how chance really works, then run thousands of experiments in the arcade and help Bit the robot find the unfair machines.'
  },

  predict: {
    q: 'A fair coin has just landed heads five times in a row. What about the next flip?',
    options: ['Tails is now more likely', 'Heads is now more likely', 'Heads and tails are still equally likely'],
    revealAfter: 1,
    answer: 'Heads and tails are still equally likely.',
    explain: 'A coin has no memory. Each flip is a fresh start, so the chance of heads is still 1/2. Runs of five heads happen surprisingly often just by chance. Thinking tails is "due" is called the gambler\'s fallacy.'
  },

  lessons: [
    {
      title: 'The probability scale',
      art: 'scaleArt',
      body: '<p>Probability measures how likely something is, on a scale from 0 to 1.</p><p><b>0</b> means impossible, <b>1</b> means certain, and <b>½</b> is an even chance. You can write probabilities as fractions, decimals or percentages: ½ = 0.5 = 50%.</p><p>When all outcomes are equally likely: probability = number of ways it can happen ÷ total number of outcomes. Rolling a 4 on a fair dice is 1/6.</p>',
      check: { q: 'What is the probability of rolling a 7 on a normal six-sided dice?', options: ['1/6', '0', '1/7'], answer: 1,
        hint: 'Which numbers are on a normal dice?', explain: 'A normal dice only has 1 to 6, so a 7 is impossible: probability 0.' }
    },
    {
      title: 'Chance has no memory',
      art: 'memoryArt',
      body: '<p>Two events are <b>independent</b> when one cannot affect the other.</p><p>Each coin flip is independent. The coin does not know what happened before, so every flip has the same chance: ½ heads, ½ tails.</p><p>A run of heads does not make tails "due". Over many flips, the totals even out because there are so many more flips, not because the coin corrects itself.</p>',
      check: { q: 'A fair dice has rolled three 6s in a row. What is the chance the next roll is a 6?', options: ['Less than 1/6', '1/6', 'More than 1/6'], answer: 1,
        hint: 'Does the dice remember the last rolls?', explain: 'Each roll is independent, so the chance is still 1/6.' }
    },
    {
      title: 'Expected and actual results',
      art: 'convergeArt',
      body: '<p>If you flip a coin 100 times, you <b>expect</b> about 50 heads: 100 × ½. The <b>actual</b> result will usually be a bit different, perhaps 46 or 53.</p><p>With a few trials, results can be far from what you expect. With more and more trials, the <b>proportion</b> of heads gets closer and closer to ½.</p><p>That is why scientists repeat experiments many times.</p>',
      check: { q: 'You spin a fair spinner with 4 equal sections, one of them red, 100 times. About how many reds do you expect?', options: ['4', '25', '50'], answer: 1,
        hint: 'Work out 100 × ¼.', explain: '100 × ¼ = 25 reds expected. The actual number will be close to this, but probably not exactly 25.' }
    },
    {
      title: 'Combining two dice',
      art: 'diceGrid',
      body: '<p>Roll two dice and add them. Totals from 2 to 12 are possible, but they are <b>not</b> equally likely.</p><p>There are 6 × 6 = 36 equally likely pairs. Only one pair makes 2 (1 + 1), but six pairs make 7: 1 + 6, 2 + 5, 3 + 4, 4 + 3, 5 + 2 and 6 + 1.</p><p>So the probability of a total of 7 is 6/36 = 1/6, the most likely total.</p>',
      check: { q: 'How many of the 36 pairs give a total of 2?', options: ['1', '2', '6'], answer: 0,
        hint: 'Both dice must show the same small number.', explain: 'Only 1 + 1 makes 2, so the probability is 1/36.' }
    }
  ],

  quiz: [
    { lesson: 1, q: 'A fair coin lands heads five times in a row. What is the chance of heads on the next flip?', options: ['1/2', 'Less than 1/2', 'More than 1/2', '1/6'], answer: 0,
      explain: 'Each flip is independent: the chance is still 1/2.' },
    { lesson: 3, q: 'You roll two dice and add them. Which total is most likely?', options: ['12', '7', '2', 'They are all equally likely'], answer: 1,
      explain: 'Six of the 36 pairs make 7, more than any other total.' },
    { lesson: 2, q: 'Which is more likely to give close to 50% heads: 10 flips or 1,000 flips?', options: ['10 flips', '1,000 flips', 'Both are the same', 'Neither'], answer: 1,
      explain: 'The more trials, the closer the proportion tends to get to the true probability.' },
    { lesson: 0, q: 'What is the probability of rolling a 4 on a fair six-sided dice?', options: ['1/4', '4/6', '1/6', '1/2'], answer: 2,
      explain: 'One way out of six equally likely outcomes: 1/6.' },
    { lesson: 0, q: 'A bag has 3 red marbles and 1 blue marble. You take one without looking. What is the probability it is blue?', fig: 'quizBag', options: ['1/3', '1/4', '3/4', '1/2'], answer: 1,
      explain: '1 blue out of 4 marbles: 1/4.' },
    { lesson: 2, q: 'A spinner has 4 equal sections and 1 is green. How many greens do you expect in 40 spins?', options: ['4', '10', '20', '1'], answer: 1,
      explain: '40 × ¼ = 10.' },
    { lesson: 0, q: 'What does a probability of 0 mean?', options: ['It is certain', 'It is impossible', 'It is an even chance', 'It is likely'], answer: 1,
      explain: '0 is the impossible end of the scale.' },
    { lesson: 3, q: 'How many of the 36 pairs of two dice make a total of 12?', options: ['1', '2', '6', '12'], answer: 0,
      explain: 'Only 6 + 6 makes 12.' }
  ],

  badge: 'Chance Champion',

  colours: [
    { name: 'Pink', col: '#ff5fa2', pat: 'solid' },
    { name: 'Blue', col: '#3fb6ff', pat: 'stripes' },
    { name: 'Yellow', col: '#ffd23f', pat: 'dots' },
    { name: 'Green', col: '#3ddc84', pat: 'rings' }
  ],

  // "Fair or unfair?": each machine's real chances, hidden until the player decides
  rounds: [
    { kind: 'coin', name: 'Coin machine 1', p: [.5, .5] },
    { kind: 'die', name: 'Dice tower', p: [.1, .1, .1, .1, .1, .5] },
    { kind: 'spin', name: 'Spinner', p: [.25, .25, .25, .25] },
    { kind: 'coin', name: 'Coin machine 2', p: [.72, .28] },
    { kind: 'die', name: 'Dice cube', p: [1 / 6, 1 / 6, 1 / 6, 1 / 6, 1 / 6, 1 / 6] }
  ],

  teacher: {
    goals: [
      'Place events on a probability scale from 0 to 1 and write probabilities as fractions, decimals and percentages.',
      'Explain that independent events, such as coin flips, have no memory.',
      'Compare expected and actual results, and see that more trials bring the proportion closer to the probability.',
      'List the outcomes for two dice and explain why 7 is the most likely total.',
      'Use experimental evidence to judge whether a coin, dice or spinner is fair.'
    ],
    plan: [
      { m: 4, t: 'Hook', d: 'Ask the opening question. Take a show of hands for each answer.' },
      { m: 12, t: 'Lessons 1–4', d: 'Read together. Pause after lesson 2 to revisit the prediction.' },
      { m: 16, t: 'Arcade', d: 'Pairs flip and roll up to 1,000 times, make a spinner, test the mystery bag and play Fair or unfair?' },
      { m: 6, t: 'Final quiz', d: 'Eight questions on their own.' },
      { m: 2, t: 'Wrap up', d: 'Ask: how many trials did you need before you trusted your decision about a machine?' }
    ],
    worksheet: [
      { q: 'Mark these on a 0 to 1 scale: rolling a 7 on a dice; a coin landing heads; the sun rising tomorrow.', a: '0; 1/2; 1 (or very close to 1).' },
      { q: 'A bag has 2 red, 3 blue and 5 green marbles. Find P(blue).', a: '3/10.' },
      { q: 'Explain why a run of 5 heads does not make tails more likely next.', a: 'Flips are independent; the coin has no memory, so P(tails) is still 1/2.' },
      { q: 'You roll a dice 60 times. How many 3s do you expect?', a: '60 × 1/6 = 10.' },
      { q: 'Draw the 6 × 6 table of totals for two dice. How many ways make 8?', a: '5 ways: 2+6, 3+5, 4+4, 5+3, 6+2.' },
      { q: 'What is the probability of a total of 7 with two dice? Simplify.', a: '6/36 = 1/6.' },
      { q: 'A spinner landed on red 41 times in 100 spins. It has 4 equal sections, one red. Is it fair? Explain.', a: 'Expected about 25; 41 is far more, so it is probably biased, but more spins would make us surer.' },
      { q: 'Why do scientists repeat experiments many times?', a: 'With more trials, results get closer to the true value and chance has less effect.' }
    ],
    sample: { students: 31, scores: { 8: 6, 7: 9, 6: 7, 5: 5, 4: 3, 3: 1 }, correct: [21, 26, 25, 28, 24, 27, 29, 18] },
    notes: [
      'This site deliberately avoids money, betting, playing cards and slot machines. The arcade machines are science experiments, and there is nothing to win or lose.',
      'All random results come from the browser, so every class will see slightly different numbers. That is part of the lesson.',
      'Each experiment allows up to 1,000 trials, then asks students to reset.',
      'Marbles use patterns as well as colours, so students with colour vision deficiency can tell them apart.',
      'Nothing is saved or sent anywhere. Refreshing the page clears progress.'
    ]
  }
};
