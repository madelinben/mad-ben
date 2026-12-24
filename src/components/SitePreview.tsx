import { ExternalLink } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Project } from "~/data/projects";
import { track } from "~/lib/analytics";

const DEVICES = [
  { id: "desktop", label: "Desktop", width: 1280, height: 800 },
  { id: "phone", label: "Phone", width: 390, height: 780 },
] as const;

/** A live site rendered at real device width, scaled down to fit its frame. */
type FrameProps = { src: string; title: string; width: number; height: number };

function Frame({ src, title, width, height }: FrameProps) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.25);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const resize = () => setScale(el.clientWidth / width);
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);
  return (
    <div ref={box} className="preview-frame" style={{ aspectRatio: `${width} / ${height}` }}>
      <iframe
        src={src}
        title={title}
        loading="lazy"
        sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
        referrerPolicy="strict-origin-when-cross-origin"
        width={width}
        height={height}
        style={{ transform: `scale(${scale})` }}
      />
    </div>
  );
}

/** Desktop and phone views of one client site side by side, both live and scrollable. */
export function SitePreview({ p }: { p: Project }) {
  const src = p.view ?? p.target;
  if (!src) return null;
  return (
    <li className="card preview-card">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-lg font-semibold">{p.title}</h3>
        <div className="flex gap-3 text-sm">
          <a
            href={src}
            onClick={() => track("outbound_click", { sub: p.sub, kind: "live" })}
            className="flex min-h-11 items-center gap-1 underline"
          >
            Open site <span className="sr-only">{p.title}</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
          {p.repo && (
            <a
              href={`https://github.com/${p.repo}`}
              className="flex min-h-11 items-center underline"
            >
              Source <span className="sr-only">for {p.title}</span>
            </a>
          )}
        </div>
      </div>
      <p className="text-sm text-ink/80">{p.blurb}</p>
      <div className="preview-devices">
        {DEVICES.map((d) => (
          <figure key={d.id} className={`preview-${d.id}`}>
            <Frame
              src={src}
              title={`${p.title}, live ${d.label.toLowerCase()} preview`}
              width={d.width}
              height={d.height}
            />
            {d.id === "desktop" && <div className="laptop-base" aria-hidden="true" />}
            <figcaption className="mt-1 text-xs text-ink/70">{d.label}</figcaption>
          </figure>
        ))}
      </div>
    </li>
  );
}
