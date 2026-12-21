import { Monitor, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { applyTheme, readThemePref, saveThemePref, THEME_PREFS, type ThemePref } from "~/lib/theme";

const LABEL: Record<ThemePref, string> = { system: "System", light: "Light", dark: "Dark" };
const ICON = { system: Monitor, light: Sun, dark: Moon } as const;

/** One button that cycles System → Light → Dark. System follows the device, live. */
export function ThemeToggle() {
  const [pref, setPref] = useState<ThemePref>("system");
  useEffect(() => setPref(readThemePref()), []);
  useEffect(() => {
    if (pref !== "system") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const follow = () => applyTheme("system");
    media.addEventListener("change", follow);
    return () => media.removeEventListener("change", follow);
  }, [pref]);

  const next = THEME_PREFS[(THEME_PREFS.indexOf(pref) + 1) % THEME_PREFS.length];
  const Icon = ICON[pref];
  return (
    <button
      type="button"
      className="theme-toggle flex min-h-11 items-center gap-1 px-3 text-sm"
      onClick={() => {
        saveThemePref(next);
        setPref(next);
      }}
      aria-label={`Theme: ${LABEL[pref]}. Switch to ${LABEL[next]}`}
    >
      <Icon size={16} aria-hidden="true" />
      {LABEL[pref]}
    </button>
  );
}
