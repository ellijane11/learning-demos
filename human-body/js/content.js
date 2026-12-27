/* Inside the Human Body: words, questions, organs and the food journey. Read by ../shared/kit.js and js/explore.js. */
window.SITE = {
  title: 'Inside the Human Body',
  subject: 'Science',
  ages: '9–12',
  minutes: 40,
  exploreLabel: 'Body lab',
  exploreJourney: 'Explore the body map, follow your lunch, and test your heart',
  winLine: 'You know your way around the inside of the body.',
  guide: 'Nia',

  opening: {
    q: 'Where does your lunch go after you swallow it?',
    lead: 'Your lunch goes on a journey about nine metres long. Meet Nia, our tiny explorer, and follow your food through your body. Along the way, find out how your heart, lungs, brain and bones keep you going.'
  },

  predict: {
    q: 'Where does most of your food get taken into your blood?',
    options: ['The stomach', 'The small intestine', 'The large intestine'],
    revealAfter: 1,
    answer: 'The small intestine.',
    explain: 'The stomach churns and breaks food down, but most of the goodness, called nutrients, passes into your blood through the walls of the small intestine. It is about 6 metres long and lined with millions of tiny finger shapes that soak nutrients up.'
  },

  lessons: [
    {
      title: 'Your body\'s systems',
      art: 'systemsArt',
      body: '<p>Your body is made of organs, and organs work together in teams called systems.</p><ul><li><b>Digestive system:</b> breaks food down so your body can use it.</li><li><b>Circulatory system:</b> your heart pumps blood all round your body.</li><li><b>Respiratory system:</b> your lungs take in oxygen and get rid of carbon dioxide.</li><li><b>Skeletal system:</b> your bones hold you up and protect soft organs.</li><li><b>Nervous system:</b> your brain and nerves send messages.</li></ul>',
      check: { q: 'Which system carries oxygen to every part of your body?', options: ['The skeletal system', 'The circulatory system', 'The digestive system'], answer: 1,
        hint: 'Which system moves blood around?', explain: 'Your heart pumps blood through blood vessels, and the blood carries oxygen everywhere.' }
    },
    {
      title: 'The journey of your food',
      art: 'journeyArt',
      body: '<p><b>Mouth:</b> teeth chew food into small pieces and saliva makes it soft.</p><p><b>Food pipe:</b> muscles squeeze the food down to your stomach.</p><p><b>Stomach:</b> acid and churning turn food into a thick soup.</p><p><b>Small intestine:</b> nutrients pass through its walls into your blood.</p><p><b>Large intestine:</b> water is taken back into the body, and what is left leaves as waste.</p>',
      check: { q: 'Where is food mixed with strong acid and churned into a soup?', options: ['The mouth', 'The stomach', 'The large intestine'], answer: 1,
        hint: 'It comes straight after the food pipe.', explain: 'The stomach\'s muscly walls churn food with acid until it is a thick soup.' }
    },
    {
      title: 'Heart and lungs work together',
      art: 'heartLungs',
      body: '<p>When you breathe in, air goes down your windpipe into your lungs. Oxygen from the air passes into your blood.</p><p>Your heart is a muscle about the size of your fist. It pumps this oxygen-rich blood around your body through blood vessels.</p><p>Your body makes carbon dioxide as waste. Blood carries it back to your lungs, and you breathe it out.</p>',
      check: { q: 'What passes from the air in your lungs into your blood?', options: ['Carbon dioxide', 'Oxygen', 'Food'], answer: 1,
        hint: 'Which gas does your body need?', explain: 'Oxygen passes from the lungs into the blood. Carbon dioxide goes the other way, and you breathe it out.' }
    },
    {
      title: 'Exercise and your heart',
      art: 'runner',
      body: '<p>Your muscles need oxygen and food to work. When you run, they work much harder, so they need much more oxygen.</p><p>To deliver it, your heart beats faster and your breathing gets faster and deeper.</p><p>When you stop, your heart rate slowly comes back down. Regular exercise makes your heart stronger.</p>',
      check: { q: 'What happens to your breathing when you run?', options: ['It gets faster and deeper', 'It stops for a while', 'It gets slower'], answer: 0,
        hint: 'Your muscles need extra oxygen.', explain: 'Faster, deeper breaths bring in more oxygen for your hard-working muscles.' }
    }
  ],

  quiz: [
    { lesson: 1, q: 'Where are most nutrients from food taken into the blood?', options: ['Stomach', 'Small intestine', 'Large intestine', 'Food pipe'], answer: 1,
      explain: 'Nutrients pass through the walls of the long small intestine into the blood.' },
    { lesson: 1, type: 'order', q: 'Put the food journey in order, starting with where food goes first.', items: ['Mouth', 'Food pipe', 'Stomach', 'Small intestine', 'Large intestine'],
      explain: 'Mouth, food pipe, stomach, small intestine, then large intestine.' },
    { lesson: 3, q: 'Why does your heart beat faster when you run?', options: ['Your muscles need more oxygen', 'Your stomach needs more food', 'Your bones are growing', 'Your heart gets cold'], answer: 0,
      explain: 'Working muscles need more oxygen, so the heart pumps blood faster to deliver it.' },
    { lesson: 2, q: 'Which organ pumps blood around your body?', options: ['Lungs', 'Brain', 'Heart', 'Liver'], answer: 2,
      explain: 'The heart is a muscle that pumps blood through your blood vessels.' },
    { lesson: 1, q: 'What does the large intestine mainly do?', options: ['Chews food', 'Takes water back into the body', 'Pumps blood', 'Makes acid'], answer: 1,
      explain: 'The large intestine takes water out of the leftover food. What is left leaves the body as waste.' },
    { lesson: 0, q: 'Which system protects your brain and holds your body up?', options: ['Skeletal system', 'Digestive system', 'Respiratory system', 'Circulatory system'], answer: 0,
      explain: 'Your skull protects your brain, your ribs protect your heart and lungs, and your bones hold you up.' },
    { lesson: 2, q: 'Which gas do you breathe out as waste?', options: ['Oxygen', 'Carbon dioxide', 'Nitrogen only', 'Helium'], answer: 1,
      explain: 'Your body makes carbon dioxide. Blood carries it to your lungs and you breathe it out.' },
    { lesson: 0, q: 'Which system carries messages between your brain and the rest of your body?', options: ['Nervous system', 'Digestive system', 'Skeletal system', 'Respiratory system'], answer: 0,
      explain: 'Nerves carry messages to and from your brain, very fast.' }
  ],

  badge: 'Body Explorer',

  systems: [
    { id: 'skel', name: 'Skeletal', col: '#8a96a8', job: 'Holds you up, lets you move and protects soft organs.' },
    { id: 'nerv', name: 'Nervous', col: '#e9a400', job: 'Sends messages between your brain and body.' },
    { id: 'resp', name: 'Respiratory', col: '#3a9fd6', job: 'Breathes in oxygen and breathes out carbon dioxide.' },
    { id: 'circ', name: 'Circulatory', col: '#d6334f', job: 'Pumps blood around your body.' },
    { id: 'dig', name: 'Digestive', col: '#3f9a5b', job: 'Breaks food down so your body can use it.' }
  ],

  // say: how to say the word; voice reads the name itself
  organs: [
    { id: 'brain', sys: 'nerv', name: 'Brain', say: 'BRAYN', job: 'Your control centre. It thinks, remembers, and tells every part of your body what to do.', fact: 'Your brain sends messages along nerves at up to about 120 metres a second.' },
    { id: 'spine', sys: 'nerv', name: 'Spinal cord', say: 'SPY-nul KORD', job: 'A thick bundle of nerves running down your back, carrying messages to and from your brain.', fact: 'It is protected inside the bones of your spine.' },
    { id: 'skull', sys: 'skel', name: 'Skull and ribs', say: 'SKULL and RIBZ', job: 'Your skull is a hard case around your brain. Your ribs make a cage around your heart and lungs.', fact: 'An adult has about 206 bones. A baby has more, and some join together as they grow.' },
    { id: 'trachea', sys: 'resp', name: 'Windpipe (trachea)', say: 'truh-KEE-uh', job: 'A tube that carries air from your nose and mouth down to your lungs.', fact: 'Rings of stiff cartilage keep it open, so air can always get through.' },
    { id: 'lungs', sys: 'resp', name: 'Lungs', say: 'LUNGZ', job: 'Take oxygen from the air into your blood, and let carbon dioxide out.', fact: 'Your left lung is a little smaller, to make room for your heart.' },
    { id: 'heart', sys: 'circ', name: 'Heart', say: 'HART', job: 'A strong muscle that pumps blood around your body, day and night.', fact: 'A child\'s heart beats about 100,000 times a day.' },
    { id: 'vessels', sys: 'circ', name: 'Blood vessels', say: 'BLUD VES-ulz', job: 'Tubes that carry blood. Arteries carry it away from the heart, and veins bring it back.', fact: 'Joined end to end, an adult\'s blood vessels would go round the Earth more than twice.' },
    { id: 'oesophagus', sys: 'dig', name: 'Food pipe (oesophagus)', say: 'ee-SOF-uh-gus', job: 'A muscly tube that squeezes food down from your mouth to your stomach.', fact: 'It squeezes so well that you could swallow while upside down.' },
    { id: 'stomach', sys: 'dig', name: 'Stomach', say: 'STUM-uk', job: 'A stretchy bag that churns food with acid until it becomes a thick soup.', fact: 'Food usually stays in your stomach for about 2 to 4 hours.' },
    { id: 'liver', sys: 'dig', name: 'Liver', say: 'LIV-er', job: 'Makes bile to help digest fat, stores energy and cleans your blood.', fact: 'It is the biggest organ inside your body.' },
    { id: 'small', sys: 'dig', name: 'Small intestine', say: 'in-TES-tin', job: 'A long, coiled tube where nutrients from food pass into your blood.', fact: 'It is about 6 metres long, longer than a car, but folded up to fit.' },
    { id: 'large', sys: 'dig', name: 'Large intestine', say: 'in-TES-tin', job: 'A wider tube that takes water back out of leftover food, then pushes the waste out.', fact: 'It is shorter than the small intestine, about 1.5 metres, but wider.' }
  ],

  // the food journey: Nia narrates each stop, then a task
  stops: [
    { id: 'mouth', name: 'Mouth', act: 'Chew', n: 5, done: 'Chewed into small, soft pieces!',
      say: 'Welcome to the mouth! Your teeth bite and grind food into small pieces, and saliva makes it soft and wet so it is easy to swallow. Tap Chew to help.',
      q: 'Why do we chew our food?', options: ['To make it into smaller pieces that are easier to swallow and digest', 'To make it hotter', 'To take the water out'], answer: 0 },
    { id: 'pipe', name: 'Food pipe', act: 'Squeeze', n: 4, done: 'Down to the stomach!',
      say: 'Now we slide down the food pipe. It is not just a slide: rings of muscle squeeze behind the food and push it down. Tap Squeeze to push the food along.',
      q: 'How does food move down the food pipe?', options: ['It just falls', 'Muscles squeeze it down', 'Air blows it'], answer: 1 },
    { id: 'stomach', name: 'Stomach', act: 'Churn', n: 4, done: 'Food has become a thick soup.',
      say: 'Splash! This is the stomach. Its strong walls churn the food and mix it with acid. The acid also kills many germs. Tap Churn to mix.',
      q: 'What does the stomach mix food with?', options: ['Acid', 'Air', 'Blood'], answer: 0 },
    { id: 'small', name: 'Small intestine', act: 'Absorb', n: 6, done: 'Nutrients are in the blood!',
      say: 'This long, twisty tube is the small intestine. Its walls are covered in tiny finger shapes. Nutrients pass through them into the blood, which carries them all round the body. Tap Absorb to move nutrients into the blood.',
      q: 'Where do nutrients go from the small intestine?', options: ['Into the blood', 'Into the lungs', 'Back to the mouth'], answer: 0 },
    { id: 'large', name: 'Large intestine', act: 'Take back water', n: 4, done: 'Water saved. The waste moves on.',
      say: 'Last stop: the large intestine. Here water is taken back into the body. What is left is waste, which leaves your body when you go to the toilet. Tap to take back the water.',
      q: 'What does the large intestine take back into the body?', options: ['Water', 'Oxygen', 'Bones'], answer: 0 }
  ],

  // heart-rate activity: rough beats and breaths per minute for a child aged 9 to 12
  activities: [
    { id: 'sleep', name: 'Sleeping', bpm: 65, br: 14 },
    { id: 'sit', name: 'Sitting', bpm: 80, br: 18 },
    { id: 'walk', name: 'Walking', bpm: 100, br: 24 },
    { id: 'run', name: 'Running', bpm: 150, br: 40 },
    { id: 'rest', name: '2 minutes after running', bpm: 105, br: 26 }
  ],

  teacher: {
    goals: [
      'Name five body systems and say what each one does.',
      'Find about twelve organs on a body map and say which system each belongs to.',
      'Put the stages of the food journey in order and say what happens at each.',
      'Explain how the heart and lungs work together to deliver oxygen.',
      'Explain why heart rate and breathing rise during exercise.'
    ],
    plan: [
      { m: 4, t: 'Hook', d: 'Ask the opening question. Students predict where food is absorbed and explain to a partner.' },
      { m: 12, t: 'Lessons 1–4', d: 'Read together, with Nia\'s voice if you like. Pause for each quick check.' },
      { m: 16, t: 'Body lab', d: 'Pairs explore the body map, follow the food journey, then try the heart-rate activity and organ puzzle.' },
      { m: 6, t: 'Final quiz', d: 'Eight questions on their own.' },
      { m: 2, t: 'Wrap up', d: 'Back to the prediction: why is the small intestine so long?' }
    ],
    worksheet: [
      { q: 'Name the five body systems in this lesson and give one job for each.', a: 'Digestive: breaks down food. Circulatory: pumps blood. Respiratory: breathing and gas exchange. Skeletal: support and protection. Nervous: sends messages.' },
      { q: 'Put these in order: stomach, mouth, large intestine, food pipe, small intestine.', a: 'Mouth, food pipe, stomach, small intestine, large intestine.' },
      { q: 'Where are most nutrients absorbed into the blood?', a: 'The small intestine.' },
      { q: 'What does the stomach do to food?', a: 'Churns it and mixes it with acid, turning it into a thick soup.' },
      { q: 'Which gas passes from the lungs into the blood, and which gas do we breathe out?', a: 'Oxygen goes into the blood; carbon dioxide is breathed out.' },
      { q: 'Which bones protect the brain, and which protect the heart and lungs?', a: 'The skull protects the brain; the ribs protect the heart and lungs.' },
      { q: 'Your heart rate is 80 sitting and 150 running. Explain the difference.', a: 'Running muscles need more oxygen, so the heart beats faster to deliver more blood.' },
      { q: 'Count your pulse for 15 seconds and multiply by 4. What is your heart rate in beats per minute?', a: 'Answers vary; a resting child is usually about 70 to 100 beats per minute.' }
    ],
    sample: { students: 30, scores: { 8: 7, 7: 9, 6: 6, 5: 4, 4: 3, 3: 1 }, correct: [24, 21, 27, 28, 19, 26, 23, 25] },
    notes: [
      'The body and organs are cartoon picture stickers. The organs are simplified, so treat sizes and positions as approximate.',
      'Nia\'s voice only plays when someone presses Play, and the same words are always on screen. Each organ card also reads out the organ\'s name, so students hear how to say it.',
      'Heart and breathing rates are rough values for children aged 9 to 12, and vary a lot from person to person.',
      'If a student measures their own pulse, the number stays on their screen and is never saved or sent. Students who should not exercise can use the activity buttons instead.',
      'Nothing is saved or sent anywhere. Refreshing the page clears progress.'
    ]
  }
};
