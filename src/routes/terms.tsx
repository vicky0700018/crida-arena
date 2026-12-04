import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => pageHead("Terms & Conditions", "Terms & Conditions — CRIDA Esports & Events."),
  component: Page,
});

const ITEMS: { q: string; a: string }[] = [
  { q: "Use of this website", a: "This website is a demo. Content, events and figures are illustrative and may change." },
  { q: "Event participation", a: "Participation in any real event will be governed by the specific rules and terms shared for that event." },
  { q: "Liability", a: "Information on this site is provided as-is for preview purposes." },
];

function Page() {
  return (
    <section className="mx-auto max-w-3xl px-5 pt-36 pb-24">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-accent">CRIDA Esports & Events</p>
      <h1 className="text-4xl font-bold md:text-5xl">Terms & Conditions</h1>
      <p className="mt-4 text-sm text-muted-foreground">Placeholder terms for the demo website. Replace with reviewed terms before launch.</p>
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
