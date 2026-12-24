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
    title: "Home Environment Embedded System",
    blurb:
      "Group IoT environmental monitor on an ESP32 in C++ with FreeRTOS. I led sprints on menu navigation, button debounce and a double-buffered screen.",
    repo: "madelinben/embedded-systems",
  },
  {
    title: "Cloud Computing",
    blurb:
      "A virtualised environment for a Node server, React frontend and MongoDB nodes, with load balancing, RabbitMQ messaging and leader election that copes with dead nodes.",
    repo: "madelinben/cloud-computing",
  },
  {
    title: "Recipe Book",
    blurb:
      "Installable web app for managing recipes: Angular and Bootstrap frontend, Laravel backend with role-based authentication and a MySQL database.",
    repo: "madelinben/recipe-book",
  },
  {
    title: "Electronic Programme Guide",
    blurb:
      "Team-built Java console TV guide drawing live listings into an ASCII grid. I led the weekly scrums and kept the UML designs.",
    repo: "madelinben/programme-guide",
  },
  {
    title: "Projectile Simulator",
    blurb: "A-Level Computer Science project simulating projectile motion.",
    repo: "madelinben/projectile-simulator",
  },
  {
    title: "Order Management System",
    blurb:
      "Dissertation: a JWT-secured React and Express order system comparing MySQL and MongoDB and five sorting algorithms on Big O efficiency.",
  },
];
