import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { applyConsent, readConsent } from "~/lib/consent";

const gtmId = import.meta.env.VITE_GTM_ID as string | undefined;

export function CookieConsent() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const saved = readConsent();
    if (saved) applyConsent(saved, gtmId);
    else setOpen(true);
  }, []);
  if (!open) return null;
  const choose = (c: "granted" | "denied") => {
    applyConsent(c, gtmId);
    setOpen(false);
  };
  return (
    <section
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-ink/20 bg-paper p-4"
    >
      <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-3">
        <p className="min-w-0 flex-1 text-sm">
          Optional analytics cookies help improve this site. Off unless you accept. See{" "}
          <Link className="underline" to="/cookies">
            cookies
          </Link>
          .
        </p>
        <button
          type="button"
          onClick={() => choose("denied")}
          className="min-h-11 rounded border border-ink px-4 font-medium"
        >
          Reject
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="min-h-11 rounded border border-ink px-4 font-medium"
        >
          Accept
        </button>
      </div>
    </section>
  );
}
