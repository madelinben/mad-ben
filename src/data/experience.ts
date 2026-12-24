export type Role = {
  kind: "work" | "education" | "volunteering";
  title: string;
  org: string;
  period: string;
  summary: string;
  highlights: readonly string[];
};

// High-level public descriptions only. No employer internals, customer data or references.
// Newest first by start date.
export const ROLES: readonly Role[] = [
  {
    kind: "work",
    title: "Software Developer",
    org: "Eden Ecommerce Ltd",
    period: "Nov 2023 – Present",
    summary:
      "Full stack developer across the company's ecommerce, email, digital content and backend systems. Hybrid, Chester.",
    highlights: [
      "Ecommerce website built around Core Web Vitals performance.",
      "Internal email system on AWS SES, plus AI automations for email content generation, campaign delivery and customer service replies using the AI SDK and model tool calls.",
      "C360: a website and mobile application for digital ebook content, built with Next.js and React Native alongside the frontend team.",
      "Backend systems for product, order, stock and warehouse data: new features, package updates, faster server and database queries, and working through error logs.",
      "Server resilience: Ansible configuration roles and unit testing to improve stability.",
      "Led the planning, implementation and delivery of the Shopify integration that syncs product data and order fulfilment to multiple Shopify stores and on to further marketplaces, with batching, bulk operations and scheduled jobs.",
      "Wired new frontend features to new or updated Next.js and PHP API endpoints.",
      "Collaborated on the internal hub dashboard for customer user data CRUD.",
      "Executed and deployed regular upgrades to servers and projects.",
      "Managed and maintained the department subdomain sites: a template project and AI-assisted workflow that lets teams ship new pages fast on Cloudflare Workers.",
    ],
  },
  {
    kind: "work",
    title: "Software Developer Intern",
    org: "Booker Flower and Gifts Ltd",
    period: "Mar – May 2021",
    summary:
      "Built on the company's existing software to deliver an order management dashboard and a route map for delivery drivers.",
    highlights: [
      "Ran requirements consultations with the business owners, balancing design choices against time and cost.",
      "Planned independent features, scheduled Agile sprints and organised the documentation workflow and development pipelines.",
      "Secured connections to integrated endpoints with verified user access levels.",
      "Wrote a routine script to collect, organise and store order data from a third-party source.",
      "Became my final year project: a Python scraper feeding a React and Node dashboard for packing, delivery progress and customer email updates.",
      "Later rebuilt it as a full shop, admin dashboard and driver route planner (TanStack Start on Cloudflare).",
    ],
  },
  {
    kind: "education",
    title: "BSc (Hons) Software Engineering",
    org: "Liverpool John Moores University",
    period: "Sep 2018 – Jul 2023",
    summary:
      "BCS-accredited Software Engineering degree. Dissertation: an order management system showing the efficiency of big data algorithms.",
    highlights: [
      "Group projects in embedded IoT, cloud computing, data structures, object oriented systems and software engineering, often leading sprints.",
      "Modules including computer systems, programming language theory, software engineering principles, data structures and algorithms, mobile and web development, database systems and professional development.",
      "Member of the Running Society.",
    ],
  },
  {
    kind: "education",
    title: "A-Levels",
    org: "Fullbrook Sixth Form",
    period: "2016 – 2018",
    summary:
      "A-Levels in Computer Science and Product Design, plus the Extended Project Qualification. AS-Levels in Mathematics and Physics.",
    highlights: [
      "Computer Science project: a projectile simulator.",
      "Extended Project: a report on the effect AI development and adoption will have on society.",
    ],
  },
  {
    kind: "work",
    title: "Retail, butchery and hospitality",
    org: "Part-time roles alongside study",
    period: "2016 – 2023",
    summary:
      "Seven years of customer-facing work in a farm shop, a butcher's and pubs and restaurants.",
    highlights: [
      "Team working and planning with colleagues to keep a high-quality service.",
      "Clear communication with customers, including advice and handling complaints.",
      "Stock control, inventory checks and ordering, to hygiene and safety standards.",
      "Managed and supervised newly appointed staff.",
    ],
  },
  {
    kind: "volunteering",
    title: "Young Leader",
    org: "2nd New Haw Badgers Cub Group",
    period: "Sep 2013 – Jun 2018",
    summary:
      "Supported the adult leaders to plan, organise and lead the programme and activities for children.",
    highlights: [
      "Leadership training: responsibility, interpersonal skills, working with challenging behaviour and disability awareness, plus first aid.",
    ],
  },
];

export const AWARDS: readonly { title: string; org: string; date: string; detail: string }[] = [
  {
    title: "Shodan, 1st Dan Black Belt",
    org: "UK Seiki Juku Karate Organisation",
    date: "Jun 2014",
    detail: "Taught students from beginner to advanced, adjusting to their age and skill level.",
  },
  {
    title: "Bronze, Silver and Gold Level",
    org: "The Duke of Edinburgh's Award",
    date: "Jul 2018",
    detail: "Physical, skill, volunteering, expedition and residential sections at Gold.",
  },
];

export const INTERESTS: readonly { title: string; detail: string }[] = [
  {
    title: "Running",
    detail:
      "Weekly with CHSTR, a Chester run club, working on pacing, and I built the club website and merch shop. Plus parkrun, Strava and the university Running Society.",
  },
  {
    title: "Football and padel",
    detail: "Trying new sports with the run club crowd. I score padel with Padel Scorer.",
  },
  { title: "Hiking", detail: "Walks, summits and ticking off lists like the Wainwrights." },
  { title: "Climbing", detail: "A good excuse to get outside and keep trying new things." },
  { title: "Guitar and music", detail: "School lessons started it; Music Studio keeps it going." },
  { title: "Karate", detail: "1st Dan black belt." },
];

export const STRENGTHS: readonly { title: string; detail: string }[] = [
  {
    title: "Positivity",
    detail: "Upbeat and easy to work with, and good at making new people feel welcome.",
  },
  {
    title: "Communication",
    detail:
      "Clear with customers, business owners and developers alike, from retail counters to product and engineering teams.",
  },
  {
    title: "Group work",
    detail:
      "Team projects at university, supervising new staff, youth leadership and a weekly run club.",
  },
];

/** Gallup CliftonStrengths, completed through work in May 2024. Descriptions are in my own words. */
export const CLIFTON = {
  date: "May 2024",
  lead: "Relationship Building",
  top5: [
    {
      name: "Positivity",
      how: "Brings energy and encouragement, and celebrates progress with the team.",
    },
    {
      name: "Restorative",
      how: "Enjoys diagnosing what is broken and fixing it, from error logs to server resilience.",
    },
    {
      name: "Developer",
      how: "Spots and backs other people's growth, as a youth leader and when onboarding new staff.",
    },
    {
      name: "Learner",
      how: "Energised by the process of picking up new tools, stacks and subjects.",
    },
    {
      name: "Input",
      how: "Curious and thorough: gathers information and resources before deciding.",
    },
  ],
  next5: ["Strategic", "Achiever", "Arranger", "Analytical", "Includer"],
} as const;

export const SKILLS: readonly { group: string; items: readonly string[] }[] = [
  {
    group: "Web",
    items: [
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "React Query",
      "Tailwind CSS",
      "shadcn/ui",
    ],
  },
  {
    group: "Languages",
    items: ["TypeScript", "JavaScript (ES6)", "PHP", "Python", "Java", "C#", "C++"],
  },
  {
    group: "Backend and data",
    items: [
      "Express.js",
      "GraphQL",
      "Laravel",
      "ASP.NET",
      "MySQL",
      "MongoDB",
      "MSSQL",
      "Prisma ORM",
      "JWT",
      "Firebase",
    ],
  },
  { group: "Mobile", items: ["React Native", "Expo"] },
  { group: "AI", items: ["AI SDK", "Model tool calls", "Email and support automation"] },
  {
    group: "Integrations",
    items: ["Shopify API", "Google Ads", "Spotify API", "AWS SES"],
  },
  {
    group: "Platform and delivery",
    items: [
      "Cloudflare Workers",
      "Vercel",
      "Docker",
      "GitHub Actions",
      "GitLab CI",
      "Bash",
      "Ansible",
    ],
  },
  {
    group: "Creative and embedded",
    items: ["p5.js", "Three.js", "Itch.io games", "ESP32 and PlatformIO", "FreeRTOS", "IoT"],
  },
  {
    group: "Practice and tools",
    items: [
      "Core Web Vitals",
      "Accessibility (WCAG 2.2)",
      "Storybook",
      "Figma",
      "Postman and Swagger",
      "Jira and Slack",
      "Cursor",
      "Unit testing",
      "Agile (Scrum)",
      "SOLID, MVC and UML",
    ],
  },
];
