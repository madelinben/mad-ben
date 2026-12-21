import { createRootRoute, HeadContent, Link, Outlet, Scripts } from "@tanstack/react-router";
import { CookieConsent } from "~/components/CookieConsent";
import { Shell } from "~/components/Shell";
import { VariantSwitcher } from "~/components/VariantSwitcher";
import { THEME_BOOT } from "~/lib/theme";
import { bootScript, SHOW_SWITCHER, VARIANTS } from "~/lib/variants";
import "~/styles/app.css";

const SITE = "https://mad-ben.dev";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "mad-ben.dev | Software developer portfolio" },
      {
        name: "description",
        content:
          "Software developer building useful, well-made tools. Full stack developer. Home of get-out-there.app, Music Studio and more.",
      },
    ],
    links: [
      { rel: "canonical", href: SITE },
      { rel: "icon", href: `${import.meta.env.BASE_URL}favicon.svg`, type: "image/svg+xml" },
    ],
    scripts: [
      // Design variant before first paint (split test), see lib/variants.ts.
      { children: bootScript() },
      // Light / Dark / System before first paint, see lib/theme.ts.
      { children: THEME_BOOT },
      // Consent Mode v2: denied by default, before any analytics script can load.
      {
        children:
          "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});",
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "WebSite", name: "mad-ben.dev", url: SITE },
            {
              "@type": "Person",
              name: "Ben",
              url: SITE,
              sameAs: ["https://github.com/madelinben"],
            },
          ],
        }),
      },
    ],
  }),
  notFoundComponent: () => (
    <>
      <h1 className="font-display text-4xl font-bold">Page not found</h1>
      <p className="mt-3">
        <Link className="underline" to="/">
          Go home
        </Link>
      </p>
    </>
  ),
  component: () => (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <Shell>
          <Outlet />
        </Shell>
        <CookieConsent />
        {SHOW_SWITCHER && VARIANTS.length > 1 && <VariantSwitcher />}
        <Scripts />
      </body>
    </html>
  ),
});
