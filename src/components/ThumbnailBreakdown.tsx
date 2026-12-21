import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { Layers, Play, RotateCcw } from "lucide-react";

const final = "/work/fortnite-1-hp.webp";
const sky = "/breakdown/landscape.webp";
const wall = "/breakdown/wall.webp";

// Each outline follows the uploaded artwork in its original 1672 by 941 coordinates.
const layers = [
  { id: "sky", src: sky, x: 630, y: 105, scale: .28 },
  { id: "wall", src: wall, x: 655, y: 470, scale: .37 },
  { id: "enemy", x: 174, y: -273, scale: .91,
    outline: "M1030 490L1134 482L1102 446L1147 471L1132 435L1177 479L1198 480L1200 451L1219 454L1222 474L1262 481Q1252 401 1291 373Q1355 379 1373 443L1400 404L1406 425L1427 416L1412 442L1451 430L1431 455L1497 462L1462 480L1506 505L1476 501L1506 536L1485 531L1501 566L1482 551L1455 647L1487 656L1504 727L1490 737L1547 797L1410 826L1345 835L1337 807L1324 839L1194 857L1261 755L1236 760L1286 700L1307 691L1306 621L1289 609Q1222 631 1203 595L1209 548L1193 531L1182 506L1134 550L1148 518Z" },
  { id: "hero", x: 40, y: 195, scale: .59,
    outline: "M0 253Q62 170 172 230L247 243L298 273L347 282Q305 221 328 187L344 174L300 53L336 64L354 0H790L777 58L822 75L802 130L783 127Q788 200 739 279L717 286L705 344L666 427L697 436Q788 422 810 501Q926 515 937 705L890 827L905 941H0Z" },
  { id: "headline", x: 454, y: 609, scale: .68,
    outline: "M1056 269L1080 138L1095 136L1082 114L1091 69L1198 10L1252 7L1273 34L1452 10L1469 37L1501 22Q1664 -36 1654 99Q1641 202 1552 205L1545 267Z" },
  { id: "health", x: 457, y: 635, scale: .68,
    outline: "M1063 271H1595Q1630 271 1630 309V324Q1630 357 1595 357H1063Q1032 357 1032 324V304Q1032 271 1063 271Z" },
];

function Scene({ progress }: { progress: number }) {
  return (
    <svg viewBox="0 0 1672 941" aria-hidden="true" className="w-full h-full pointer-events-none">
      <defs>
        <pattern id="hp-grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.6" fill="#555960" />
        </pattern>
        {layers.map(layer => layer.outline && (
          <clipPath key={layer.id} id={"hp-" + layer.id}><path d={layer.outline} /></clipPath>
        ))}
      </defs>
      <rect width="100%" height="100%" fill="url(#hp-grid)" />
      {layers.map((layer, i) => {
        const t = Math.max(0, Math.min(1, (progress - i * .07) / .56));
        const remaining = 1 - t * t * (3 - 2 * t);
        const transform = "translate(" + layer.x * remaining + " " + layer.y * remaining + ") scale(" +
          (1 - (1 - layer.scale) * remaining) + ")";
        return <g key={layer.id} transform={transform}>
          <image href={layer.src ?? final} width="1672" height="941"
            clipPath={layer.outline ? "url(#hp-" + layer.id + ")" : undefined} />
        </g>;
      })}
      <image href={final} width="1672" height="941" opacity={Math.max(0, Math.min(1, (progress - .86) / .14))} />
    </svg>
  );
}

export default function ThumbnailBreakdown() {
  const section = useRef<HTMLElement>(null);
  const visible = useInView(section, { once: true, margin: "500px 0px" });
  const reduced = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const animation = useRef<{ stop: () => void } | null>(null);
  const drag = useRef<{ start: number; initial: number; moved: boolean } | null>(null);
  const ignoreClick = useRef(false);

  useEffect(() => () => animation.current?.stop(), []);

  function play(target: number, from = progress) {
    animation.current?.stop();
    if (reduced || target === from) return setProgress(target);
    animation.current = animate(from, target, {
      duration: Math.max(.2, Math.abs(target - from) * 1.45),
      ease: "linear", onUpdate: setProgress, onComplete: () => setProgress(target),
    });
  }

  const label = progress === 1 ? "Show assets" : "Build thumbnail";
  const toggle = () => play(progress === 1 ? 0 : 1);
  return (
    <section ref={section} id="breakdown" className="mx-auto max-w-6xl px-4 sm:px-8 lg:px-16 pt-6 pb-16 md:pb-24">
      <div className="text-center mb-6">
        <p className="text-primary uppercase text-xs tracking-[0.2em] font-bold">Fortnite · 1 HP</p>
        <h2 className="mt-3 font-bold text-3xl md:text-5xl">Behind the <span className="text-gradient">thumbnail</span></h2>
        <p className="text-muted-foreground mt-3">Tap the artwork or drag the slider to see how the six layers fit together.</p>
      </div>
      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <button type="button" aria-label={label + " on canvas"}
          className="block w-full aspect-video bg-[#101216] touch-pan-y select-none cursor-ew-resize focus-visible:ring-2 focus-visible:ring-inset ring-primary"
          onPointerDown={e => {
            if (!e.isPrimary || e.button !== 0) return;
            animation.current?.stop();
            e.currentTarget.setPointerCapture(e.pointerId);
            ignoreClick.current = false;
            drag.current = { start: e.clientX, initial: progress, moved: false };
          }}
          onPointerMove={e => {
            const d = drag.current;
            if (!d || !e.isPrimary) return;
            const distance = e.clientX - d.start;
            if (!d.moved && Math.abs(distance) < 5) return;
            d.moved = true;
            setProgress(Math.max(0, Math.min(1, d.initial + distance / (e.currentTarget.clientWidth * .65))));
          }}
          onPointerUp={e => {
            const d = drag.current;
            if (!d || !e.isPrimary) return;
            drag.current = null;
            if (d.moved) {
              ignoreClick.current = true;
              play(e.clientX > d.start ? 1 : 0);
            }
          }}
          onPointerCancel={() => { drag.current = null; }}
          onClick={e => {
            if (!ignoreClick.current || e.detail === 0) toggle();
            ignoreClick.current = false;
          }}>
          {visible && <Scene progress={progress} />}
        </button>
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-7 py-4 px-5">
          <div className="flex gap-3 items-center w-full text-sm">
            <button onClick={() => play(0)} className="flex gap-1 items-center py-2 hover:text-primary"><Layers size={16} />Assets</button>
            <input type="range" min="0" max="1000" step="10" value={Math.round(progress * 100) * 10}
              aria-label="Thumbnail assembly" aria-valuetext={Math.round(progress * 100) + "% assembled"}
              className="flex-1 min-w-0 w-full accent-primary cursor-pointer h-9"
              onPointerDown={() => animation.current?.stop()}
              onChange={e => { animation.current?.stop(); setProgress(e.target.valueAsNumber / 1000); }} />
            <button onClick={() => play(1)} className="py-2 hover:text-primary">Final</button>
          </div>
          <button onClick={toggle} className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-primary text-primary-foreground rounded-lg font-bold whitespace-nowrap w-full sm:w-52 shrink-0">
            {progress === 1 ? <RotateCcw size={16} /> : <Play size={16} fill="currentColor" />}{label}
          </button>
        </div>
      </div>
    </section>
  );
}
