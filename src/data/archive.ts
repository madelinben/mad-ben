export type ArchiveProject = { title: string; blurb: string; repo?: string; view?: string };

/** Earlier public work from github.com/madelinben. Private repos are listed without a link. */
export const ARCHIVE: readonly ArchiveProject[] = [
  {
    title: "Visual Algorithms",
    blurb: "Animated visualisation of data structures and sorting algorithms.",
    repo: "madelinben/visual-algorithms",
    view: "https://madelinben.github.io/visual-algorithms/",
  },
  {
    title: "Dijkstra's Pathfinder",
    blurb: "Interactive grid with user-drawn obstacles for the algorithm to route around.",
    repo: "madelinben/dijkstras-pathfinder",
    view: "https://madelinben.github.io/dijkstras-pathfinder/",
  },
  {
    title: "Canvas Arcade",
    blurb: "Responsive arcade of canvas mini-games with accounts and rankings.",
    repo: "madelinben/arcade-canvas",
    view: "https://madelinben.github.io/arcade-canvas/",
  },
  {
    title: "Order Management System",
    blurb: "University final year project on big data algorithms, TypeScript and Node.js.",
  },
];
