import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { formatDate } from "@/lib/site-store";
import type { Activity, EventItem } from "@/lib/site-types";

export function ActivityCard({ item, cta = "Learn More" }: { item: Activity; cta?: string }) {
  return (
    <article className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-primary/50">
      <div className="aspect-[4/3] overflow-hidden">
        <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold">{item.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
        <Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-cyan transition-all group-hover:gap-3">
          {cta} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

export function EventCard({ ev }: { ev: EventItem }) {
  return (
    <Link to="/events/$eventId" params={{ eventId: ev.id }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-primary/50">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img src={ev.image} alt={ev.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <span className="rounded-full glass px-3 py-1 text-xs font-bold">{ev.category}</span>
          <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">Sample</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-bold uppercase tracking-widest text-primary">{ev.kind === "tournament" ? "Tournament" : "Event"} · {ev.status === "upcoming" ? "Upcoming" : "Past"}</p>
        <h3 className="mt-2 text-lg font-bold">{ev.title}</h3>
        <div className="mt-3 space-y-1.5 text-sm text-muted-foreground">
          <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4 shrink-0" />{formatDate(ev.date)}</p>
          <p className="flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0" />{ev.venue}</p>
        </div>
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-cyan transition-all group-hover:gap-3">
          View details <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
