import { createFileRoute, Link } from "@tanstack/react-router";
import { useSite } from "@/lib/site-store";

export const Route = createFileRoute("/admin/")({ component: Overview });

function Overview() {
  const { data } = useSite();
  const stats = [
    { label: "Events", n: data.events.filter((e) => e.kind === "event").length, s: "events" },
    { label: "Tournaments", n: data.events.filter((e) => e.kind === "tournament").length, s: "tournaments" },
    { label: "Inquiries", n: data.inquiries.length, s: "inquiries" },
    { label: "Gallery images", n: data.gallery.length, s: "gallery" },
    { label: "Sports", n: data.sports.length, s: "sports" },
    { label: "Esports", n: data.esports.length, s: "esports" },
  ];
  return (
    <div>
      <h1 className="text-3xl font-bold">Dashboard Overview</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((s) => (
          <Link key={s.label} to="/admin/$section" params={{ section: s.s }} className="rounded-2xl glass p-6 hover:border-primary">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className="mt-2 font-display text-4xl font-bold text-gradient">{s.n}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
