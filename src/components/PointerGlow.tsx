import { useEffect } from "react";

/** Feeds the pointer position to the hovered .tile as --mx/--my (used by the Bento and Aurora glows). */
export function PointerGlow() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (frame || !(e.target instanceof Element)) return;
      const tile = e.target.closest<HTMLElement>(".tile, .card");
      if (!tile) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = tile.getBoundingClientRect();
        tile.style.setProperty("--mx", `${e.clientX - r.left}px`);
        tile.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
