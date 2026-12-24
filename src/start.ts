import { createMiddleware, createStart } from "@tanstack/react-start";
import { decideHost } from "~/lib/hosts";
import { allow } from "~/lib/rateLimit";

const SECURITY_HEADERS: Record<string, string> = {
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  // public/_headers only reaches static assets, so server-rendered pages need their CSP here.
  "Content-Security-Policy":
    "object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'",
  // shortcut: report-only until the live console is clean, then enforce.
  "Content-Security-Policy-Report-Only":
    "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self' https://*.google-analytics.com; font-src 'self' data:; frame-src https://madelinben.github.io",
};

const hostAndSecurity = createMiddleware({ type: "request" }).server(async ({ next, request }) => {
  const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
  if (!allow(ip)) {
    return new Response("Too many requests", { status: 429, headers: { "Retry-After": "60" } });
  }
  const decision = decideHost(request.url);
  if (decision.kind === "redirect") {
    return new Response(null, { status: 302, headers: { Location: decision.location } });
  }
  if (decision.kind === "not-found") return new Response("Not found", { status: 404 });

  const result = await next();
  if (!new URL(request.url).hostname.endsWith("localhost")) {
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
      result.response.headers.set(name, value);
    }
  }
  return result;
});

export const startInstance = createStart(() => ({ requestMiddleware: [hostAndSecurity] }));
