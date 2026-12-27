/* Robot Maze: words, questions and the twelve levels. Read by ../shared/kit.js and js/explore.js.
   Level grids: # wall, . floor, S start, G goal. d is the way the robot faces at the start (N, E, S or W).
   sol is one good program for the level. Its block count sets the target for three stars, and the self-test runs it. */
window.SITE = {
  title: 'Robot Maze',
  subject: 'Computer Science',
  ages: '9–13',
  minutes: 40,
  voice: false, // movement sounds only
  exploreLabel: 'Maze lab',
  exploreJourney: 'Program Zip through twelve mazes, fix buggy programs and build your own maze',
  winLine: 'Your instructions are so clear that a robot cannot get them wrong.',

  opening: {
    q: 'Can you give instructions so clear that a robot cannot get them wrong?',
    lead: 'Meet Zip, a little robot who does exactly what you say, nothing more and nothing less. Learn to write programs with blocks, use loops and sensors, hunt down bugs, then guide Zip through twelve mazes in space, the jungle and a factory.'
  },

  predict: {
    q: 'Zip faces the goal, 3 squares away. You say "Go to the goal." What happens?',
    art: 'confusedArt',
    options: ['Zip drives to the goal', 'Zip does not know what to do', 'Zip drives 3 squares, then keeps going'],
    revealAfter: 1,
    answer: 'Zip does not know what to do.',
    explain: 'Robots cannot guess what we mean. "Go to the goal" is not one of Zip\'s instructions. Zip understands exact steps like "forward 3". A list of exact steps is called an algorithm.'
  },

  lessons: [
    {
      title: 'Exact steps: algorithms',
      art: 'dirsArt',
      body: '<p>An <b>algorithm</b> is a list of exact steps to do a job. A <b>program</b> is an algorithm written so a computer or robot can follow it.</p><p>Zip knows these blocks:</p><ul><li><b class="kb fwd">forward 2</b> moves 2 squares the way Zip is facing.</li><li><b class="kb turn">turn left</b> and <b class="kb turn">turn right</b> turn Zip on the spot, a quarter turn. Zip does not move.</li></ul><p>Order matters! Zip does the blocks one at a time, from top to bottom.</p>',
      check: { q: 'Zip faces north and runs "turn right". Which way does Zip face now?', options: ['North', 'East', 'West'], answer: 1,
        hint: 'Imagine you are Zip. Turn a quarter turn to your right.', explain: 'A right turn from north faces east. Zip turns on the spot without moving.' }
    },
    {
      title: 'Loops: say it once, do it many times',
      art: 'repeatFig',
      body: '<p>Some steps repeat. Instead of writing them again and again, put them in a <b class="kb rep">repeat</b> block, called a <b>loop</b>.</p><p><b>Repeat 3 times: forward 2</b> moves Zip 2 squares, three times. That is 3 × 2 = <b>6 squares</b>.</p><p>Loops make programs <b>shorter</b> and <b>easier to change</b>. To go further, you only change one number.</p>',
      check: { q: '"Repeat 4 times: forward 1" moves Zip how many squares?', options: ['1', '4', '5'], answer: 1,
        hint: 'Count how many times the forward 1 block runs.', explain: 'The forward 1 block runs 4 times, so Zip moves 4 squares.' }
    },
    {
      title: 'Sensors: if wall ahead',
      art: 'ifArt',
      body: '<p>Zip has a sensor on its front. The <b class="kb if">if wall ahead</b> block asks a question: is there a wall in front of me?</p><ul><li>If <b>yes</b>, Zip does the blocks in the <b>then</b> part.</li><li>If <b>no</b>, Zip does the blocks in the <b>otherwise</b> part.</li></ul><p>Put it inside a loop and Zip can find its own way: <i>repeat: if wall ahead then turn right, otherwise forward 1</i>.</p>',
      check: { q: '"If wall ahead: turn right. Otherwise: forward 1." There is NO wall in front of Zip. What does Zip do?', options: ['Turn right', 'Forward 1', 'Nothing'], answer: 1,
        hint: 'No wall means the answer to the question is no.', explain: 'There is no wall, so Zip does the otherwise part: forward 1.' }
    },
    {
      title: 'Bugs and debugging',
      art: 'reactArt',
      body: '<p>A mistake in a program is called a <b>bug</b>. Finding and fixing it is called <b>debugging</b>. Even expert programmers spend lots of time debugging.</p><p>Good detectives:</p><ul><li>Use <b>Step</b> to run one block at a time and watch what happens.</li><li>Find the first block where Zip does something you did not expect.</li><li>Change one thing, then test again.</li></ul>',
      check: { q: 'Zip should go forward 2 and then turn LEFT, but it turns right. Where is the bug?', options: ['In the forward 2 block', 'In the turn block', 'Zip is broken'], answer: 1,
        hint: 'Which block controls the turning?', explain: 'The turn block says right instead of left. Change it to turn left and test again.' }
    }
  ],

  quiz: [
    { lesson: 1, q: '"Repeat 3 times: forward 2." How many squares does Zip move?', fig: 'repeatFig', options: ['2', '3', '5', '6'], answer: 3,
      explain: 'The forward 2 block runs 3 times: 3 × 2 = 6 squares.' },
    { lesson: 3, q: 'Zip should reach the goal but bumps into a wall. Which block is wrong?', fig: 'bugFig', options: ['Block 1: forward 2', 'Block 2: turn right', 'Block 3: forward 2', 'There is no mistake'], answer: 1,
      explain: 'After going forward 2, Zip needs to turn left to face the goal. Block 2 says turn right.' },
    { lesson: 1, q: 'Why do programmers use loops?', options: ['The program is shorter and easier to change', 'The robot moves faster', 'Robots cannot read long programs', 'Loops save electricity'], answer: 0,
      explain: 'A loop says something once and repeats it, so the program is shorter, and you only change one number to repeat more.' },
    { lesson: 0, q: 'Zip faces north and turns right twice. Which way does it face now?', options: ['North', 'East', 'South', 'West'], answer: 2,
      explain: 'North, right turn to east, right turn again to south.' },
    { lesson: 2, q: '"If wall ahead: turn right. Otherwise: forward 1." There IS a wall in front of Zip. What happens?', options: ['Zip moves forward 1', 'Zip turns right', 'Zip crashes', 'Zip turns left'], answer: 1,
      explain: 'The answer to "wall ahead?" is yes, so Zip does the then part: turn right.' },
    { lesson: 0, q: 'What is an algorithm?', options: ['A list of exact steps to do a job', 'A type of robot', 'A mistake in a program', 'A very big number'], answer: 0,
      explain: 'An algorithm is a list of exact steps. A program is an algorithm a computer can follow.' },
    { lesson: 1, q: '"Repeat 4 times: forward 1, turn right." Where does Zip end up?', options: ['Back where it started', '4 squares ahead', 'One square to the right', 'It crashes'], answer: 0,
      explain: 'Zip goes round a small square and ends up back where it started.' },
    { lesson: 3, q: 'What is it called when you find and fix mistakes in a program?', options: ['Looping', 'Debugging', 'Sensing', 'Turning'], answer: 1,
      explain: 'Mistakes are bugs, so finding and fixing them is debugging.' }
  ],

  badge: 'Robot Programmer',

  levels: [
    { name: 'Blast off', theme: 'space', d: 'E', blocks: ['fwd'], tip: 'Change the number on the forward block.',
      grid: ['#######', '#S...G#', '#######'], sol: [['F', 4]] },
    { name: 'First corner', theme: 'space', d: 'E', blocks: ['fwd', 'turn'], tip: 'Turning does not move Zip. It only changes the way Zip faces.',
      grid: ['######', '#S..##', '###.##', '###.##', '###G##', '######'], sol: [['F', 2], ['R'], ['F', 3]] },
    { name: 'U-turn', theme: 'space', d: 'S', blocks: ['fwd', 'turn'], tip: 'Pretend you are Zip. Which way is left?',
      grid: ['#######', '#S###G#', '#.###.#', '#.....#', '#######'], sol: [['F', 2], ['L'], ['F', 4], ['L'], ['F', 2]] },
    { name: 'Jungle stairs', theme: 'jungle', d: 'E', blocks: ['fwd', 'turn', 'rep'], tip: 'Spot the pattern that repeats, then put it in a loop.',
      grid: ['######', '####G#', '###..#', '##..##', '#S.###', '######'], sol: [['rep', 3, [['F', 1], ['L'], ['F', 1], ['R']]]] },
    { name: 'Around the pond', theme: 'jungle', d: 'E', blocks: ['fwd', 'turn', 'rep'], tip: 'Three sides, all the same. One loop.',
      grid: ['#######', '#S....#', '#####.#', '#####.#', '#####.#', '#G....#', '#######'], sol: [['rep', 3, [['F', 4], ['R']]]] },
    { name: 'Big stairs', theme: 'jungle', d: 'E', blocks: ['fwd', 'turn', 'rep'], max: 6, tip: 'Only 6 blocks allowed. You will need a loop!',
      grid: ['########', '#S.#####', '##..####', '###..###', '####..##', '#####..#', '######G#', '########'], sol: [['rep', 5, [['F', 1], ['R'], ['F', 1], ['L']]]] },
    { name: 'Sensor spiral', theme: 'factory', d: 'E', blocks: ['fwd', 'turn', 'rep', 'if'], tip: 'Try: repeat, if wall ahead then turn right, otherwise forward 1.',
      grid: ['#######', '#S....#', '#####.#', '#..G#.#', '#.###.#', '#.....#', '#######'], sol: [['rep', 20, [['if', [['R']], [['F', 1]]]]]] },
    { name: 'Left-hand spiral', theme: 'jungle', d: 'W', blocks: ['fwd', 'turn', 'rep', 'if'], tip: 'Like the last one, but this spiral turns the other way.',
      grid: ['#######', '#....S#', '#.#####', '#.#G..#', '#.###.#', '#.....#', '#######'], sol: [['rep', 20, [['if', [['L']], [['F', 1]]]]]] },
    { name: 'Snake path', theme: 'jungle', d: 'E', blocks: ['fwd', 'turn', 'rep'], tip: 'Find the biggest chunk that repeats.',
      grid: ['#####', '#S..#', '###.#', '#...#', '#.###', '#...#', '###.#', '#G..#', '#####'], sol: [['rep', 2, [['F', 2], ['R'], ['F', 2], ['R'], ['F', 2], ['L'], ['F', 2], ['L']]]] },
    { name: 'Space station', theme: 'space', d: 'E', blocks: ['fwd', 'turn', 'rep'], tip: 'Some blocks come before the loop.',
      grid: ['#########', '######.G#', '#####..##', '####..###', '#S...####', '#########'], sol: [['F', 3], ['rep', 3, [['L'], ['F', 1], ['R'], ['F', 1]]]] },
    { name: 'Conveyor maze', theme: 'factory', d: 'E', blocks: ['fwd', 'turn', 'rep', 'if'], max: 5, tip: 'Only 5 blocks. Let the sensor do the work.',
      grid: ['########', '#S.....#', '######.#', '#....#.#', '#.##G#.#', '#.####.#', '#......#', '########'], sol: [['rep', 30, [['if', [['R']], [['F', 1]]]]]] },
    { name: 'Grand finale', theme: 'space', d: 'W', blocks: ['fwd', 'turn', 'rep', 'if'], max: 5, tip: 'The biggest maze. Zip\'s sensor can handle it.',
      grid: ['########', '#.....S#', '#.######', '#.#....#', '#.#G##.#', '#.####.#', '#......#', '########'], sol: [['rep', 30, [['if', [['L']], [['F', 1]]]]]] }
  ],

  // buggy programs to fix: lines are shown top to bottom; bad is the line with the bug; fix replaces that line
  bugs: [
    { grid: ['######', '#S..##', '###.##', '###.##', '###G##', '######'], d: 'E', prog: [['F', 2], ['L'], ['F', 3]], bad: 1, fix: ['R'], why: 'Zip needs to turn right to face down the corridor.' },
    { grid: ['#######', '#S...G#', '#######'], d: 'E', prog: [['F', 3]], bad: 0, fix: ['F', 4], why: 'Zip stops one square short. The goal is 4 squares away.' },
    { grid: ['#######', '#S....#', '#####.#', '#####.#', '#####.#', '#G....#', '#######'], d: 'E', prog: [['rep', 3, [['F', 4], ['L']]]], bad: 2, fix: ['R'], why: 'Inside the loop, Zip must turn right, not left. One change fixes all three turns.' },
    { grid: ['######', '####G#', '###..#', '##..##', '#S.###', '######'], d: 'E', prog: [['rep', 3, [['F', 1], ['L'], ['F', 2], ['R']]]], bad: 3, fix: ['F', 1], why: 'Each step of the stairs is only 1 square up, so it should be forward 1.' }
  ],

  teacher: {
    goals: [
      'Explain that an algorithm is a precise list of steps, and that order matters.',
      'Write and run programs using forward and turn blocks.',
      'Use a repeat loop to shorten a program, and predict its effect (repeat 3 × forward 2 = 6 squares).',
      'Use an if wall ahead condition with then and otherwise branches.',
      'Debug a program by stepping through it, and read the matching Python code.'
    ],
    plan: [
      { m: 4, t: 'Hook', d: 'Ask the opening question. One student gives another "robot" instructions to walk to the door. Count the misunderstandings.' },
      { m: 10, t: 'Lessons 1–4', d: 'Read together. Physically act out turn left and turn right as a class.' },
      { m: 18, t: 'Maze lab', d: 'Pairs work through the levels (aim for at least level 6), fix the four buggy programs, then build a maze for a partner.' },
      { m: 6, t: 'Final quiz', d: 'Eight questions on their own.' },
      { m: 2, t: 'Wrap up', d: 'Press Show code and look at the Python version of one program together.' }
    ],
    worksheet: [
      { q: 'What is an algorithm?', a: 'A list of exact steps to do a job.' },
      { q: 'Zip faces east and turns left. Which way does it face?', a: 'North.' },
      { q: '"Repeat 3 times: forward 2." How many squares does Zip move?', a: '6 squares (3 × 2).' },
      { q: 'Give two reasons for using a loop.', a: 'The program is shorter, and it is easier to change (change one number).' },
      { q: 'What does "if wall ahead: turn right, otherwise: forward 1" do when there is no wall?', a: 'Forward 1, the otherwise part.' },
      { q: 'Write a program to move Zip round a square and back to the start.', a: 'Repeat 4 times: forward 2, turn right (any side length).' },
      { q: 'A program goes forward 2, turn right, forward 2, but the goal is up and to the left. Find the bug.', a: 'Turn right should be turn left.' },
      { q: 'Write this in Python: repeat 3 times: forward 2.', a: 'for i in range(3):\n    robot.forward(2)' }
    ],
    sample: { students: 28, scores: { 8: 8, 7: 7, 6: 6, 5: 4, 4: 2, 3: 1 }, correct: [25, 19, 23, 21, 22, 26, 18, 25] },
    notes: [
      'Levels are open, so students can skip ahead. Stars reward short programs: three stars for matching the target block count.',
      'The Show code button turns any program into Python, using a simple robot object. It is not run as real Python.',
      'There is no voice. Sounds play for moves, turns and bumps, and can be turned off with Sound off.',
      'Mazes made in the builder are not saved or shared. Nothing is stored, and refreshing clears progress.'
    ]
  }
};
