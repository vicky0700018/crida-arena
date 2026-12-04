import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => pageHead("Privacy Policy", "Privacy Policy — CRIDA Esports & Events."),
  component: Page,
});

const ITEMS: { q: string; a: string }[] = [
  { q: "Information we collect", a: "When you submit a form we collect the details you enter, such as your name, email, phone and message. In this demo, that data stays in your own browser." },
  { q: "How we use it", a: "To respond to your inquiry and share information about events you ask about." },
  { q: "Your choices", a: "You can ask us to update or delete your information at any time using the contact page." },
];

function Page() {
  return (
    <section className="mx-auto max-w-3xl px-5 pt-36 pb-24">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-accent">CRIDA Esports & Events</p>
      <h1 className="text-4xl font-bold md:text-5xl">Privacy Policy</h1>
      <p className="mt-4 text-sm text-muted-foreground">Placeholder policy for the demo website. Replace with a reviewed policy before launch.</p>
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
