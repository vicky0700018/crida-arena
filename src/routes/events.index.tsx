import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useSite } from "@/lib/site-store";
import { img } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { EventCard } from "@/components/site/Cards";
import { InquiryForm } from "@/components/site/InquiryForm";
import { PageHero, SectionHeading } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/events/")({
  head: () => pageHead("Events & Tournaments", "Upcoming events, featured tournaments and past events by CRIDA Esports & Events."),
  component: Events,
});

function Events() {
  const { data } = useSite();
  const [cat, setCat] = useState("All");
  const cats = useMemo(() => ["All", ...Array.from(new Set(data.events.map((e) => e.category)))], [data.events]);
  const f = (list: typeof data.events) => (cat === "All" ? list : list.filter((e) => e.category === cat));
  const upcoming = f(data.events.filter((e) => e.status === "upcoming" && e.kind === "event"));
  const tournaments = f(data.events.filter((e) => e.kind === "tournament" && e.status === "upcoming"));
  const past = f(data.events.filter((e) => e.status === "past"));

  const Grid = ({ title, eyebrow, items }: { title: string; eyebrow: string; items: typeof data.events }) => (
    <div className="mb-20">
      <SectionHeading eyebrow={eyebrow} title={title} />
      {items.length ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{items.map((e) => <EventCard key={e.id} ev={e} />)}</div>
      ) : (
        <p className="rounded-2xl glass p-8 text-center text-muted-foreground">No events in this category yet.</p>
      )}
    </div>
  );

  return (
    <>
      <PageHero eyebrow="Events & Tournaments" title="Tournaments, championships & live events" text="All listings are sample events for demo purposes — no confirmed registrations or partnerships." image={img.eventCrowd} />
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="mb-14 flex flex-wrap gap-2" role="tablist" aria-label="Event categories">
          {cats.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
              className={cn("rounded-full border px-5 py-2 text-sm font-semibold transition-all", cat === c ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground")}>
              {c}
            </button>
          ))}
        </div>
        <Grid eyebrow="Featured Tournaments" title="Compete for the crown" items={tournaments} />
        <Grid eyebrow="Upcoming Events" title="Save the date" items={upcoming} />
        <Grid eyebrow="Past Events" title="Recently wrapped" items={past} />
        <div id="inquiry" className="grid gap-10 rounded-3xl glass p-6 md:p-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <SectionHeading eyebrow="Event Inquiry" title="Host or join an event" text="Share your requirements for a tournament, corporate sports day or gaming event." />
          </div>
          <div className="lg:col-span-3"><InquiryForm defaultSubject="Event inquiry" /></div>
        </div>
      </section>
    </>
  );
}
