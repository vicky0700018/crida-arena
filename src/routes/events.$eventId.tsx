import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CalendarDays, MapPin, Tag } from "lucide-react";
import { formatDate, useSite } from "@/lib/site-store";
import { pageHead } from "@/lib/seo";
import { InquiryForm } from "@/components/site/InquiryForm";
import { EventCard } from "@/components/site/Cards";

export const Route = createFileRoute("/events/$eventId")({
  head: () => pageHead("Event Details", "Sample event details from CRIDA Esports & Events."),
  component: EventDetail,
});

function EventDetail() {
  const { eventId } = Route.useParams();
  const { data } = useSite();
  const ev = data.events.find((e) => e.id === eventId);

  if (!ev) {
    return (
      <div className="mx-auto max-w-xl px-5 pt-40 pb-24 text-center">
        <h1 className="text-3xl font-bold">Event not found</h1>
        <p className="mt-3 text-muted-foreground">This event may have been removed.</p>
        <Link to="/events" className="mt-6 inline-flex rounded-full bg-gradient-primary px-6 py-3 text-sm font-bold text-primary-foreground">Back to events</Link>
      </div>
    );
  }
  const related = data.events.filter((e) => e.id !== ev.id).slice(0, 3);

  return (
    <>
      <section className="relative flex min-h-[60vh] items-end overflow-hidden pt-28 pb-14">
        <img src={ev.image} alt={ev.title} className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative mx-auto w-full max-w-7xl px-5 animate-fade-up">
          <Link to="/events" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" />All events</Link>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">Sample event</span>
            <span className="rounded-full glass px-3 py-1 text-xs font-bold">{ev.kind === "tournament" ? "Tournament" : "Event"} · {ev.status === "upcoming" ? "Upcoming" : "Past"}</span>
          </div>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold md:text-6xl">{ev.title}</h1>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold">About this event</h2>
          <p className="mt-4 text-muted-foreground md:text-lg">{ev.description}</p>
          <p className="mt-6 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm">This is a sample event for demo purposes. Dates, venues and formats are illustrative and not confirmed.</p>
          <div id="register" className="mt-12 rounded-3xl glass p-6 md:p-8">
            <h2 className="mb-6 text-2xl font-bold">{ev.status === "upcoming" ? "Register your interest" : "Ask about similar events"}</h2>
            <InquiryForm eventTitle={ev.title} defaultSubject={`Registration: ${ev.title}`} />
          </div>
        </div>
        <aside className="h-fit space-y-4 rounded-3xl glass p-7 lg:sticky lg:top-28">
          <p className="flex items-center gap-3"><CalendarDays className="h-5 w-5 text-primary" />{formatDate(ev.date)}</p>
          <p className="flex items-center gap-3"><MapPin className="h-5 w-5 text-primary" />{ev.venue}</p>
          <p className="flex items-center gap-3"><Tag className="h-5 w-5 text-primary" />{ev.category}</p>
          {ev.status === "upcoming" && (
            <a href="#register" className="block rounded-full bg-gradient-accent px-6 py-3.5 text-center text-sm font-bold text-accent-foreground shadow-glow">Register Interest</a>
          )}
        </aside>
      </section>
      <section className="mx-auto max-w-7xl px-5 pb-24">
        <h2 className="mb-8 text-2xl font-bold">More events</h2>
        <div className="grid gap-6 md:grid-cols-3">{related.map((e) => <EventCard key={e.id} ev={e} />)}</div>
      </section>
    </>
  );
}
