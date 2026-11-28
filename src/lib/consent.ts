const KEY = "consent-v1";
export type Consent = "granted" | "denied";

export function readConsent(): Consent | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

type Gtag = (...args: unknown[]) => void;

/** Persist choice, update Consent Mode v2, and load GTM only on grant. */
export function applyConsent(choice: Consent, gtmId: string | undefined) {
  try {
    localStorage.setItem(KEY, choice);
  } catch {}
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  gtag?.("consent", "update", {
    analytics_storage: choice,
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  if (choice === "granted" && gtmId && !document.getElementById("gtm-script")) {
    const s = document.createElement("script");
    s.id = "gtm-script";
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${gtmId}`;
    document.head.appendChild(s);
    gtag?.("js", new Date());
    gtag?.("config", gtmId, { anonymize_ip: true });
  }
}
