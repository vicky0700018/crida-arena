import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSite } from "@/lib/site-store";
import { img } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { PageHero } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/gallery")({
  head: () => pageHead("Gallery", "Photos of sports activities, esports competitions, gaming arenas and event highlights."),
  component: Gallery,
});

function Gallery() {
  const { data } = useSite();
  const [cat, setCat] = useState("All");
  const [idx, setIdx] = useState<number | null>(null);
  const cats = useMemo(() => ["All", ...Array.from(new Set(data.gallery.map((g) => g.category)))], [data.gallery]);
  const items = cat === "All" ? data.gallery : data.gallery.filter((g) => g.category === cat);
  const current = idx === null ? undefined : items[idx];

  useEffect(() => {
    if (idx === null) return;
    const on = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") setIdx((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setIdx((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [idx, items.length]);

  return (
    <>
      <PageHero eyebrow="Gallery" title="Highlights from the action" text="Sports, esports, arenas, entertainment and community moments." image={img.gamingSetup} />
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="mb-10 flex flex-wrap gap-2">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}
              className={cn("rounded-full border px-5 py-2 text-sm font-semibold transition-all", cat === c ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground")}>
              {c}
            </button>
          ))}
        </div>
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {items.map((g, i) => (
            <button key={g.id} onClick={() => setIdx(i)} aria-label={`Open ${g.title}`}
              className="group relative mb-4 block w-full overflow-hidden rounded-2xl break-inside-avoid animate-page-in">
              <img src={g.image} alt={g.title} loading="lazy" className={cn("w-full object-cover transition-transform duration-700 group-hover:scale-105", i % 3 === 1 ? "aspect-[3/4]" : "aspect-[4/3]")} />
              <div className="absolute inset-0 flex items-end bg-gradient-hero p-5 text-left opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="flex w-full items-center justify-between gap-2">
                  <div><p className="font-bold">{g.title}</p><p className="text-xs text-muted-foreground">{g.category}</p></div>
                  <ZoomIn className="h-5 w-5 shrink-0" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>
      {current && idx !== null && (
        <div role="dialog" aria-modal="true" aria-label={current.title} className="fixed inset-0 z-[60] grid place-items-center bg-background/95 p-4 backdrop-blur-md animate-page-in" onClick={() => setIdx(null)}>
          <button className="absolute right-4 top-4 rounded-full glass p-3" aria-label="Close" onClick={() => setIdx(null)}><X /></button>
          <button className="absolute left-3 rounded-full glass p-3" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setIdx((idx - 1 + items.length) % items.length); }}><ChevronLeft /></button>
          <figure onClick={(e) => e.stopPropagation()} className="max-w-5xl">
            <img src={current.image} alt={current.title} className="max-h-[80vh] w-auto rounded-2xl object-contain" />
            <figcaption className="mt-4 text-center"><span className="font-bold">{current.title}</span> <span className="text-muted-foreground">· {current.category}</span></figcaption>
          </figure>
          <button className="absolute right-3 rounded-full glass p-3" aria-label="Next" onClick={(e) => { e.stopPropagation(); setIdx((idx + 1) % items.length); }}><ChevronRight /></button>
        </div>
      )}
    </>
  );
}
