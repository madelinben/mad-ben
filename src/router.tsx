import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
  return createRouter({
    routeTree,
    scrollRestoration: true,
    // "/" in production; "/mad-ben/pr-preview/pr-N/" on a GitHub Pages preview.
    basepath: import.meta.env.BASE_URL,
  });
}
