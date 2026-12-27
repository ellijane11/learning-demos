// The ten lessons, in the same order and wording as the landing page.
export type Lesson = {
  slug: string;
  title: string;
  question: string;
  subject: string;
  ages: string;
  color: string;
};

export const LESSONS: Lesson[] = [
  { slug: "solar-system-explorer", title: "Solar System Explorer", question: "Could you jump over a car on the Moon?", subject: "Science", ages: "10–13", color: "#ff7a45" },
  { slug: "fraction-kitchen", title: "Fraction Kitchen", question: "Would you rather have 1/3 or 1/4 of a pizza?", subject: "Maths", ages: "8–11", color: "#e8432e" },
  { slug: "human-body", title: "Inside the Human Body", question: "Where does your lunch go after you swallow it?", subject: "Science", ages: "9–12", color: "#e5486a" },
  { slug: "circuit-lab", title: "Circuit Lab", question: "Why do your home's lights stay on when one bulb fails?", subject: "Science", ages: "11–14", color: "#c99700" },
  { slug: "geometry-studio", title: "Geometry Studio", question: "Can you draw a triangle with two right angles?", subject: "Maths", ages: "11–14", color: "#3b5bdb" },
  { slug: "probability-arcade", title: "Probability Arcade", question: "A coin lands heads five times in a row. What comes next?", subject: "Maths", ages: "12–15", color: "#e0428a" },
  { slug: "indus-valley", title: "Indus Valley Time Travel", question: "How do we learn about people whose writing nobody can read?", subject: "History", ages: "11–13", color: "#b5502a" },
  { slug: "volcano-lab", title: "Volcano and Earthquake Lab", question: "Why do some volcanoes ooze while others explode?", subject: "Geography", ages: "11–14", color: "#d9480f" },
  { slug: "grammar-detective", title: "Grammar Detective", question: "How can one comma save Grandma?", subject: "English", ages: "9–12", color: "#b5730c" },
  { slug: "robot-maze", title: "Robot Maze", question: "Can you give instructions so clear that a robot cannot get them wrong?", subject: "Computer science", ages: "9–13", color: "#0c8f6f" },
];

export const PAPER = "#f4f8fe";
export const GRID = "#dce6f5";
export const INK = "#18214a";
export const TAPE = "#ffd84d";

export const INTRO = 75;
export const SCENE = 84;
export const OUTRO = 96;
export const FADE = 14;
export const TOTAL = INTRO + LESSONS.length * SCENE + OUTRO - (LESSONS.length + 1) * FADE;
