export type ProjectCategory = "games" | "running" | "organise" | "hobbies" | "social" | "platform";

export type Project = {
  /** Subdomain label: <sub>.mad-ben.dev */
  sub: string;
  title: string;
  blurb: string;
  category: ProjectCategory;
  /** Where the alias redirects. Omit when the project is served by its own Worker on this subdomain. */
  target?: string;
  repo: string;
};

const GOT = "https://get-out-there.app";

/** Single source of truth: portfolio grid AND <sub>.mad-ben.dev redirects. */
export const PROJECTS: readonly Project[] = [
  {
    sub: "get-out-there",
    title: "Get Out There",
    blurb: "Local events, clubs and things to do across the UK.",
    category: "platform",
    target: GOT,
    repo: "madelinben/get-out-there-website",
  },
  {
    sub: "music-studio",
    title: "Music Studio",
    blurb: "Discover, learn, play along, sing and create. Guitar companion.",
    category: "platform",
    repo: "madelinben/music-studio",
  },
  {
    sub: "trip-planner",
    title: "Trip Planner",
    blurb: "Itinerary, packing and budget for groups.",
    category: "organise",
    target: "https://trip.get-out-there.app",
    repo: "madelinben/trip-planner",
  },
  {
    sub: "dart-tracker",
    title: "Darts Scorer",
    blurb: "X01 scoring with checkout advice and a live dartboard.",
    category: "games",
    target: `${GOT}/packages/darts`,
    repo: "madelinben/dart-tracker",
  },
  {
    sub: "paddle-tracker",
    title: "Padel Scorer",
    blurb: "Keep score for padel matches, sets and tiebreaks.",
    category: "games",
    target: `${GOT}/packages/paddle`,
    repo: "madelinben/paddle-tracker",
  },
  {
    sub: "board-game-tracker",
    title: "Board Game Tracker",
    blurb: "Score any board game, run the karaoke queue, keep the leaderboard.",
    category: "games",
    target: `${GOT}/packages/board-games`,
    repo: "madelinben/board-game-tracker",
  },
  {
    sub: "quiz-tracker",
    title: "Quiz Tracker",
    blurb: "Build and host any quiz or party game.",
    category: "games",
    target: `${GOT}/packages/quiz`,
    repo: "madelinben/quiz-tracker",
  },
  {
    sub: "team-tracker",
    title: "Team Tracker",
    blurb: "Fair teams, a player table, leagues and knockout cups.",
    category: "games",
    target: `${GOT}/packages/team`,
    repo: "madelinben/team-tracker",
  },
  {
    sub: "gpx-route-art",
    title: "GPS Route Art",
    blurb: "Draw a shape, get a runnable GPX on real streets.",
    category: "running",
    target: `${GOT}/packages/route-art`,
    repo: "madelinben/gpx-route-art",
  },
  {
    sub: "strava-stats",
    title: "Strava Stats",
    blurb: "Your own Strava data, visualised. Stays in your browser.",
    category: "running",
    target: `${GOT}/packages/strava`,
    repo: "madelinben/strava-stats",
  },
  {
    sub: "workout-tracker",
    title: "Workout Tracker",
    blurb: "Interval timer for HIIT, circuits, boxing rounds and couch to 5k.",
    category: "running",
    target: `${GOT}/packages/workout`,
    repo: "madelinben/workout-tracker",
  },
  {
    sub: "parkrun-alphabeteer-tracker",
    title: "parkrun Alphabeteer",
    blurb: "Log your parkruns and chase every letter from A to Z.",
    category: "running",
    target: `${GOT}/packages/alphabeteer`,
    repo: "madelinben/parkrun-alphabeteer-tracker",
  },
  {
    sub: "list-tracker",
    title: "List Tracker",
    blurb: "Bag the Wainwrights, try 52 new things, pack for any trip.",
    category: "organise",
    target: `${GOT}/packages/list`,
    repo: "madelinben/list-tracker",
  },
  {
    sub: "poll-tracker",
    title: "Poll Tracker",
    blurb: "Find a date or pick a plan with one shared link.",
    category: "organise",
    target: `${GOT}/packages/poll`,
    repo: "madelinben/poll-tracker",
  },
  {
    sub: "budget-tracker",
    title: "Budget Tracker",
    blurb: "Split group costs, settle up in the fewest transfers.",
    category: "organise",
    target: `${GOT}/packages/budget`,
    repo: "madelinben/budget-tracker",
  },
  {
    sub: "club-tracker",
    title: "Club Tracker",
    blurb: "Members, registers and subs for any club or class.",
    category: "organise",
    target: `${GOT}/packages/club`,
    repo: "madelinben/club-tracker",
  },
  {
    sub: "bookshelf-tracker",
    title: "Bookshelf Tracker",
    blurb: "Your books on visual shelves: scan, rate, review.",
    category: "hobbies",
    target: `${GOT}/packages/bookshelf`,
    repo: "madelinben/bookshelf-tracker",
  },
  {
    sub: "sticker-generator",
    title: "Activity Stickers",
    blurb: "Turn your stats and routes into shareable stickers.",
    category: "social",
    target: `${GOT}/packages/stickers`,
    repo: "madelinben/sticker-generator",
  },
];
