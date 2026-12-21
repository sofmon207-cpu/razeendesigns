import { useRef, useState } from "react";
import { MoveHorizontal, ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { Artwork } from "@/work";

const preview = (src: string) => src.replace("/work/", "/previews/");

function Comparison({ item }: { item: Artwork }) {
  const [split, setSplit] = useState(26);
  return (
    <div className="mx-auto w-full max-w-[96dvh]">
      <div className="relative aspect-video overflow-hidden rounded-lg focus-within:ring-2 ring-primary">
        <img src={item.src} alt={item.title} className="w-full h-full" />
        <img src={item.before} alt="Minecraft artwork before lettering" className="absolute inset-0 w-full h-full"
          style={{ clipPath: "inset(0 " + (100 - split) + "% 0 0)" }} />
        <div aria-hidden="true" className="absolute top-0 bottom-0 w-0.5 bg-white shadow" style={{ left: split + "%" }} />
        <input type="range" min="0" max="100" value={split}
          onChange={event => setSplit(event.target.valueAsNumber)}
          aria-label="Compare Minecraft artwork with final thumbnail"
          aria-valuetext={split + "% original artwork"}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
        <span aria-hidden="true" style={{ left: split + "%" }}
          className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 rounded-full bg-primary text-black px-2 py-1"><MoveHorizontal size={18} /></span>
      </div>
      <div className="flex justify-between text-sm mt-2">
        <button className="text-primary p-1" onClick={() => setSplit(100)}>Original</button>
        <span className="text-muted-foreground p-1">Drag to compare</span>
        <button className="text-primary p-1" onClick={() => setSplit(0)}>Final</button>
      </div>
    </div>
  );
}

export default function WorkGrid({ items, category }: { items: Artwork[]; category: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const active = index === null ? null : items[index];
  const move = (step: number) => setIndex(i => ((i ?? 0) + items.length + step) % items.length);
  const portrait = category === "Posters" || category === "Photo editing";
  const mobile = category === "Mobile UI";
  const wide = ["Thumbnails", "Logos", "Featured"].includes(category);
  return (
    <Dialog open={!!active} onOpenChange={open => { if (!open) setIndex(null); }}>
      <div className={mobile ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4" : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"}>
        {items.map((item, i) => (
          <button key={item.src} type="button" onClick={event => {
            opener.current = event.currentTarget;
            setIndex(i);
          }} className="group text-left self-start rounded-xl focus-visible:ring-2 ring-primary">
            <img loading={category === "Thumbnails" && i < 3 ? "eager" : "lazy"} decoding="async"
              src={preview(item.src)}
              onError={event => {
                const image = event.currentTarget;
                if (image.getAttribute("src") !== item.src) image.src = item.src;
              }} alt=""
              className={`w-full object-contain bg-black/40 rounded-xl ring-1 ring-border group-hover:ring-primary transition-shadow ${mobile ? "aspect-[9/20]" : portrait ? "aspect-[3/4]" : wide ? "aspect-video" : "aspect-[4/3]"}`} />
            <span className="block mt-3 font-medium group-hover:text-primary">{item.title}</span>
            {item.before && <span className="text-sm text-primary">Compare before and after</span>}
          </button>
        ))}
      </div>
      {active && <DialogContent aria-describedby={undefined} onOpenAutoFocus={e => {
          e.preventDefault();
          (e.target as HTMLElement).querySelector<HTMLElement>('[aria-label="Previous design"]')?.focus({ preventScroll: true });
        }}
        onCloseAutoFocus={e => { e.preventDefault(); opener.current?.focus({preventScroll:true}); }}
        onKeyDown={e => {
          if (e.target instanceof HTMLInputElement) return;
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
        className="w-[95vw] max-w-6xl max-h-[94dvh] overflow-auto p-4 pt-12">
        {active.before ? <Comparison item={active} /> : <div className="relative h-[58dvh]">
          <img alt="" src={preview(active.src)} className="absolute inset-0 w-full h-full object-contain" />
          <img key={active.src} src={active.src} alt={active.title}
            className="relative w-full h-full object-contain opacity-0 transition-opacity"
            onLoad={event => event.currentTarget.classList.replace("opacity-0", "opacity-100")} />
        </div>}
        <div className="flex items-center justify-between gap-3">
          <button aria-label="Previous design" className="p-2 hover:text-primary" onClick={() => move(-1)}><ChevronLeft /></button>
          <DialogTitle className="text-center text-base" aria-live="polite">{active.title}</DialogTitle>
          <button aria-label="Next design" className="p-2 hover:text-primary" onClick={() => move(1)}><ChevronRight /></button>
        </div>
        {active.note && <p className="max-w-2xl mx-auto text-center text-sm text-muted-foreground">{active.note}</p>}
      </DialogContent>}
    </Dialog>
  );
}
