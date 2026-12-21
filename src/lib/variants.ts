/** Design variants for split testing. CSS lives in styles/variants.css, keyed on html[data-variant]. */
export const VARIANTS = [
  {
    id: "editorial",
    name: "Editorial (control)",
    blurb: "Warm paper and serif headings. The original site, kept to compare against.",
  },
  {
    id: "tb-light",
    name: "Terminal brutal",
    blurb: "Round 1 winners combined: mono type, hard borders and shadows, window bars.",
  },
  {
    id: "tb-dark",
    name: "Terminal brutal dark",
    blurb: "Same structure on black with lime. Tests light against dark.",
  },
  {
    id: "tb-blocks",
    name: "Terminal brutal colour",
    blurb: "Light hybrid with loud colour-block tiles. Tests one accent against many.",
  },
  {
    id: "tb-cli",
    name: "Command line",
    blurb: "Dark hybrid with a working prompt in the hero. Tests an interactive hero.",
  },
] as const;

export type VariantId = (typeof VARIANTS)[number]["id"];

export const VARIANT_KEY = "design-variant";
export const DEFAULT_VARIANT: VariantId = "editorial";
export const SHOW_SWITCHER = import.meta.env.VITE_PREVIEW === "1";

const IDS: readonly string[] = VARIANTS.map((v) => v.id);

export function isVariant(v: string | null | undefined): v is VariantId {
  return typeof v === "string" && IDS.includes(v);
}

export function currentVariant(): VariantId {
  const v = typeof document === "undefined" ? null : document.documentElement.dataset.variant;
  return isVariant(v) ? v : DEFAULT_VARIANT;
}

export function setVariant(id: VariantId) {
  document.documentElement.dataset.variant = id;
  try {
    localStorage.setItem(VARIANT_KEY, id);
  } catch {}
}

/**
 * Inline <head> script, runs before first paint so there is no flash.
 * Order: ?v=<id> in the URL, then a saved choice. On the live site a visitor who has accepted
 * analytics and has no saved choice gets a random arm (nothing is stored before consent).
 */
export function bootScript(): string {
  const random = SHOW_SWITCHER ? "false" : "true";
  return `(function(){try{var ids=${JSON.stringify(IDS)},k="${VARIANT_KEY}",q=new URLSearchParams(location.search).get("v"),s=localStorage.getItem(k),v=null;if(q&&ids.indexOf(q)>-1){v=q;localStorage.setItem(k,q)}else if(s&&ids.indexOf(s)>-1){v=s}else if(${random}&&localStorage.getItem("consent-v1")==="granted"){v=ids[Math.floor(Math.random()*ids.length)];localStorage.setItem(k,v)}if(v)document.documentElement.dataset.variant=v}catch(e){}})()`;
}
