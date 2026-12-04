import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/faq")({
  head: () => pageHead("Frequently Asked Questions", "Frequently Asked Questions — CRIDA Esports & Events."),
  component: Page,
});

const ITEMS: { q: string; a: string }[] = [
  { q: "What kind of events does CRIDA organise?", a: "Sports tournaments, esports competitions, gaming community events, recreational programs, corporate sports days and live entertainment events." },
  { q: "Can you organise an event for our company or school?", a: "Yes. Share your requirements through the contact form and the team will get back to you." },
  { q: "Are the events listed on this website confirmed?", a: "No. This is a demo website and all listed events are sample events for preview." },
  { q: "How do I register for a tournament?", a: "Open an event page and use the Register Interest form. In this demo, submissions are stored only in your browser." },
];

function Page() {
  return (
    <section className="mx-auto max-w-3xl px-5 pt-36 pb-24">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-accent">CRIDA Esports & Events</p>
      <h1 className="text-4xl font-bold md:text-5xl">Frequently Asked Questions</h1>
      <p className="mt-4 text-sm text-muted-foreground">Sample answers — editable placeholder content.</p>
      <div className="mt-10 space-y-4">
        {ITEMS.map((i) => (
          <div key={i.q} className="rounded-2xl glass p-6">
            <h2 className="text-lg font-bold">{i.q}</h2>
            <p className="mt-2 text-muted-foreground">{i.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
