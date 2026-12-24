import { ChevronLeft, ChevronRight, Palette } from "lucide-react";
import { useEffect, useState } from "react";
import { track } from "~/lib/analytics";
import {
  currentVariant,
  DEFAULT_VARIANT,
  setVariant,
  VARIANTS,
  type VariantId,
} from "~/lib/variants";

/** Floating overlay to flip between design variants. Preview builds only. */
export function VariantSwitcher() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<VariantId>(DEFAULT_VARIANT);

  useEffect(() => setActive(currentVariant()), []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const index = VARIANTS.findIndex((v) => v.id === active);
  const pick = (id: VariantId) => {
    setVariant(id);
    setActive(id);
    track("design_switch", { to: id });
  };
  const step = (by: number) => pick(VARIANTS[(index + by + VARIANTS.length) % VARIANTS.length].id);

  return (
    <aside aria-label="Design variants" className="variant-switcher">
      {open && (
        <fieldset id="variant-panel" className="variant-panel">
          <legend>Design variant</legend>
          {VARIANTS.map((v, i) => (
            <label key={v.id} className="variant-option">
              <input
                type="radio"
                name="design-variant"
                value={v.id}
                checked={v.id === active}
                onChange={() => pick(v.id)}
              />
              <span>
                <strong>
                  {i + 1}. {v.name}
                </strong>
                <small>{v.blurb}</small>
              </span>
            </label>
          ))}
        </fieldset>
      )}
      <div className="variant-bar">
        <button type="button" onClick={() => step(-1)} aria-label="Previous design">
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="variant-panel"
          className="variant-name"
        >
          <Palette size={16} aria-hidden="true" />
          {index + 1}/{VARIANTS.length} {VARIANTS[index].name}
        </button>
        <button type="button" onClick={() => step(1)} aria-label="Next design">
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
