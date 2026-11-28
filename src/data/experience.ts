export type Role = {
  title: string;
  org: string;
  period: string;
  summary: string;
  highlights: readonly string[];
};

// High-level public descriptions only. No employer internals, customer data or references.
export const ROLES: readonly Role[] = [
  {
    title: "Software Developer",
    org: "Eden Ecommerce Ltd",
    period: "3 years",
    summary:
      "Full stack developer across the company's ecommerce, email, digital content and backend systems.",
    highlights: [
      "Ecommerce website built around Core Web Vitals performance.",
      "Internal email system on AWS SES, plus AI automations for email content generation, campaign delivery and customer service replies using the AI SDK and model tool calls.",
      "C360: a website and mobile application for digital ebook content.",
      "Backend systems for product data, stock and warehouse information.",
      "Led the Shopify backend system that syncs internal product data to multiple Shopify stores and on to further marketplaces through scheduled jobs.",
      "Led the internal hub dashboard for customer user data CRUD.",
      "Led upgrade projects across the platform.",
      "Led the department subdomain sites: a template project and AI-assisted workflow that lets teams ship new pages fast on Cloudflare Workers.",
    ],
  },
  {
    title: "Software Developer Intern",
    org: "Booker Flower and Gifts Ltd",
    period: "2020",
    summary:
      "Planned, documented and built a delivery route application that plots deliveries from customer order sheets.",
    highlights: [
      "Extended existing software with new features.",
      "Worked directly with the business owners.",
    ],
  },
  {
    title: "BSc Software Engineering",
    org: "Liverpool John Moores University",
    period: "Graduate",
    summary:
      "Final year project: an order management system showing the efficiency of big data algorithms.",
    highlights: [],
  },
];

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
  { group: "AI", items: ["AI SDK", "Model tool calls", "Email and support automation"] },
  {
    group: "Platform",
    items: ["Cloudflare Workers", "AWS SES", "Docker", "Vercel", "Shopify APIs"],
  },
  {
    group: "Practice",
    items: [
      "Core Web Vitals",
      "Accessibility (WCAG 2.2)",
      "Git and CI",
      "Storybook",
      "Figma",
      "Jira",
    ],
  },
];
