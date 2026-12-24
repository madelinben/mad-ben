export type ProjectCategory =
  | "games"
  | "running"
  | "organise"
  | "hobbies"
  | "social"
  | "platform"
  | "client";

export type Project = {
  /** Subdomain label: <sub>.mad-ben.dev */
  sub: string;
  title: string;
  blurb: string;
  category: ProjectCategory;
  /** Where the alias redirects. Omit when the project is served by its own Worker on this subdomain. */
  target?: string;
  /** Direct "View" link when it differs from the alias, e.g. a public GitHub Pages site. */
  view?: string;
  /** Shown in "Try one now" on the home page: quick to open and fun to play with. */
  featured?: boolean;
  /** Public repos only. Private repos have no Source link (it would 404 for visitors). */
  repo?: string;
  /** No public site yet: the card says so instead of linking to a dead address. */
  comingSoon?: boolean;
};

const GOT = "https://get-out-there.app";

/** Single source of truth: portfolio grid AND <sub>.mad-ben.dev redirects. */
export const PROJECTS: readonly Project[] = [
  {
    sub: "chstr",
    title: "CHSTR Run & Social",
    blurb: "Website and merch shop for my Chester run club. Astro with a Shopify storefront.",
    category: "client",
    target: "https://madelinben.github.io/chstr-run-and-social-storefront/",
    repo: "madelinben/chstr-run-and-social-storefront",
  },
  {
    sub: "eire-coffee",
    title: "Éire Coffee Co.",
    blurb: "Site, stop calendar, event booking and Shopify shop for a Chester coffee trailer.",
    category: "client",
    target: "https://madelinben.github.io/eire-coffee-storefront/",
    repo: "madelinben/eire-coffee-storefront",
  },
  {
    sub: "booker",
    title: "Booker Flowers & Gifts",
    blurb:
      "Delivery manager for a florist: vans, drivers, route planning with lunch breaks and UK drivers’ hours checks. Grew from my internship. Demo data.",
    category: "client",
    // shortcut: PR 2 preview, gone if PR 2 closes. Use the root once that repo publishes main.
    target: "https://madelinben.github.io/booker-flower-and-gifts-storefront/pr-preview/pr-2/",
    repo: "madelinben/booker-flower-and-gifts-storefront",
  },
  {
    sub: "get-out-there",
    title: "Get Out There",
    blurb: "Local events, clubs and things to do across the UK.",
    category: "platform",
    target: GOT,
  },
  {
    sub: "music-studio",
    title: "Music Studio",
    blurb: "Discover, learn, play along, sing and create. Guitar companion.",
    category: "platform",
  },
  {
    sub: "trip-planner",
    title: "Trip Planner",
    blurb: "Itinerary, packing and budget for groups.",
    category: "organise",
    target: "https://trip.get-out-there.app",
  },
  {
    sub: "dart-tracker",
    featured: true,
    title: "Darts Scorer",
    blurb: "X01 scoring with checkout advice and a live dartboard.",
    category: "games",
    target: `${GOT}/packages/darts`,
  },
  {
    sub: "paddle-tracker",
    featured: true,
    title: "Padel Scorer",
    blurb: "Keep score for padel matches, sets and tiebreaks.",
    category: "games",
    target: `${GOT}/packages/paddle`,
  },
  {
    sub: "board-game-tracker",
    title: "Board Game Tracker",
    blurb: "Score any board game, run the karaoke queue, keep the leaderboard.",
    category: "games",
    target: `${GOT}/packages/board-games`,
  },
  {
    sub: "quiz-tracker",
    featured: true,
    title: "Quiz Tracker",
    blurb: "Build and host any quiz or party game.",
    category: "games",
    target: `${GOT}/packages/quiz`,
  },
  {
    sub: "team-tracker",
    title: "Team Tracker",
    blurb: "Fair teams, a player table, leagues and knockout cups.",
    category: "games",
    target: `${GOT}/packages/team`,
  },
  {
    sub: "gpx-route-art",
    featured: true,
    title: "GPS Route Art",
    blurb: "Draw a shape, get a runnable GPX on real streets.",
    category: "running",
    target: `${GOT}/packages/route-art`,
  },
  {
    sub: "strava-stats",
    featured: true,
    title: "Strava Stats",
    blurb: "Your own Strava data, visualised. Stays in your browser.",
    category: "running",
    target: `${GOT}/packages/strava`,
    view: "https://madelinben.github.io/strava-stats/",
    repo: "madelinben/strava-stats",
  },
  {
    sub: "workout-tracker",
    title: "Workout Tracker",
    blurb: "Interval timer for HIIT, circuits, boxing rounds and couch to 5k.",
    category: "running",
    target: `${GOT}/packages/workout`,
  },
  {
    sub: "parkrun-alphabeteer-tracker",
    title: "parkrun Alphabeteer",
    blurb: "Log your parkruns and chase every letter from A to Z.",
    category: "running",
    target: `${GOT}/packages/alphabeteer`,
  },
  {
    sub: "list-tracker",
    title: "List Tracker",
    blurb: "Bag the Wainwrights, try 52 new things, pack for any trip.",
    category: "organise",
    target: `${GOT}/packages/list`,
  },
  {
    sub: "poll-tracker",
    title: "Poll Tracker",
    blurb: "Find a date or pick a plan with one shared link.",
    category: "organise",
    target: `${GOT}/packages/poll`,
  },
  {
    sub: "budget-tracker",
    title: "Budget Tracker",
    blurb: "Split group costs, settle up in the fewest transfers.",
    category: "organise",
    target: `${GOT}/packages/budget`,
  },
  {
    sub: "club-tracker",
    title: "Club Tracker",
    blurb: "Members, registers and subs for any club or class.",
    category: "organise",
    target: `${GOT}/packages/club`,
  },
  {
    sub: "places-tracker",
    featured: true,
    title: "Places Tracker",
    blurb: "Map the National Trust, English Heritage, RHS and museum places you have visited.",
    category: "hobbies",
    target: "https://madelinben.github.io/places-tracker/",
    repo: "madelinben/places-tracker",
  },
  {
    sub: "bookshelf-tracker",
    title: "Bookshelf Tracker",
    blurb: "Your books on visual shelves: scan, rate, review.",
    category: "hobbies",
    target: `${GOT}/packages/bookshelf`,
  },
  {
    sub: "sticker-generator",
    title: "Activity Stickers",
    blurb: "Turn your stats and routes into shareable stickers.",
    category: "social",
    target: `${GOT}/packages/stickers`,
  },
];
