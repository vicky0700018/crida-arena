import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Mail, MapPin, Phone, Quote, ShieldCheck, Sparkles, Trophy, Users, Zap } from "lucide-react";
import { useSite } from "@/lib/site-store";
import { img } from "@/lib/images";
import { ActivityCard, EventCard } from "@/components/site/Cards";
import { InquiryForm } from "@/components/site/InquiryForm";
import { Counter, Reveal, SectionHeading } from "@/components/site/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CRIDA Esports & Events — Sports, Esports & Entertainment" },
      { name: "description", content: "Sports tournaments, esports competitions, recreation and live events by CRIDA ESPORTS AND EVENTS PRIVATE LIMITED." },
      { property: "og:title", content: "CRIDA Esports & Events" },
      { property: "og:description", content: "Where Sports, Esports & Entertainment Come Alive." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const WHY = [
  { Icon: Trophy, title: "Competition done right", text: "Clear formats, fair rules and smooth scheduling for every tournament." },
  { Icon: Zap, title: "High-energy production", text: "Lighting, screens, sound and hosting that make every moment feel big." },
  { Icon: ShieldCheck, title: "Safe & well-managed", text: "Planned logistics, crowd flow and on-ground support at every venue." },
  { Icon: Users, title: "Built for everyone", text: "Programs for players, families, schools, communities and companies." },
];

const STATS = [
  { n: 120, s: "+", label: "Events planned" },
  { n: 35, s: "+", label: "Tournaments" },
  { n: 15, s: "K+", label: "Participants" },
  { n: 25, s: "+", label: "Activity formats" },
];

function Index() {
  const { data } = useSite();
  const upcoming = data.events.filter((e) => e.status === "upcoming").slice(0, 3);
  const featured = data.events.filter((e) => e.featured).slice(0, 2);
  const c = data.contact;

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden">
        <img src={img.heroArena} alt="Esports arena packed with fans" className="absolute inset-0 h-full w-full scale-105 object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-32">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] animate-fade-up">
            <Sparkles className="h-3.5 w-3.5 text-accent" /> CRIDA ESPORTS AND EVENTS PRIVATE LIMITED
          </p>
          <h1 className="max-w-4xl text-5xl font-bold leading-[1.02] md:text-7xl animate-fade-up" style={{ animationDelay: "120ms" }}>
            {data.settings.heroTitle.split(" ").slice(0, -2).join(" ")}{" "}
            <span className="text-gradient">{data.settings.heroTitle.split(" ").slice(-2).join(" ")}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base text-muted-foreground md:text-xl animate-fade-up" style={{ animationDelay: "240ms" }}>
            {data.settings.heroSubtitle}
          </p>
          <div className="mt-10 flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: "360ms" }}>
            <Link to="/events" className="inline-flex items-center gap-2 rounded-full bg-gradient-accent px-7 py-4 text-sm font-bold text-accent-foreground shadow-glow transition-transform hover:-translate-y-0.5">
              Explore Our Events <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full glass px-7 py-4 text-sm font-bold transition-colors hover:border-primary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2">
        <Reveal>
          <div className="relative">
            <img src={img.eventCrowd} alt="Event audience celebrating" loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-card" />
            <div className="absolute -bottom-6 -right-2 hidden rounded-2xl glass p-5 sm:block">
              <p className="font-display text-3xl font-bold text-gradient">Sports · Esports · Events</p>
              <p className="text-xs text-muted-foreground">One team, every experience</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <SectionHeading eyebrow="About CRIDA" title="Experiences that bring people together" />
          <p className="-mt-6 text-muted-foreground md:text-lg">{data.about.overview}</p>
          <Link to="/about" className="mt-8 inline-flex items-center gap-2 font-bold text-cyan hover:gap-3 transition-all">Discover our story <ArrowRight className="h-4 w-4" /></Link>
        </Reveal>
      </section>

      {/* Sports */}
      <section className="bg-surface-light py-24 text-surface-light-foreground">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-primary">Our Sports Activities</p>
              <h2 className="max-w-xl text-3xl font-bold md:text-5xl">On the field, on the court, in the game</h2>
            </div>
            <Link to="/sports" className="inline-flex items-center gap-2 font-bold text-primary">All activities <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.sports.slice(0, 3).map((s, i) => (
              <Reveal key={s.id} delay={i * 100}>
                <div className="group overflow-hidden rounded-2xl bg-background text-foreground shadow-card">
                  <div className="aspect-[4/3] overflow-hidden"><img src={s.image} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" /></div>
                  <div className="p-6"><h3 className="text-xl font-bold">{s.title}</h3><p className="mt-2 text-sm text-muted-foreground">{s.description}</p></div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Esports */}
      <section className="mx-auto max-w-7xl px-5 py-24">
        <SectionHeading eyebrow="Esports & Gaming" title="Arena-grade gaming experiences" text="From competitive brackets to community nights, we build gaming events players remember." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {data.esports.slice(0, 4).map((s, i) => (
            <Reveal key={s.id} delay={i * 80}><ActivityCard item={s} /></Reveal>
          ))}
        </div>
      </section>

      {/* Upcoming */}
      <section className="border-y border-border bg-card/40 py-24">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Upcoming Events & Tournaments" title="What's next on the calendar" text="All events below are sample listings for preview." />
            <Link to="/events" className="mb-12 inline-flex items-center gap-2 font-bold text-cyan">View all <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((e, i) => <Reveal key={e.id} delay={i * 100}><EventCard ev={e} /></Reveal>)}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-5 py-24">
        <SectionHeading eyebrow="Featured Events" title="Spotlight experiences" />
        <div className="grid gap-6 lg:grid-cols-2">
          {featured.map((e) => (
            <Reveal key={e.id}>
              <Link to="/events/$eventId" params={{ eventId: e.id }} className="group relative block aspect-[16/10] overflow-hidden rounded-3xl shadow-card">
                <img src={e.image} alt={e.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-hero" />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">Sample · {e.category}</span>
                  <h3 className="mt-3 text-2xl font-bold md:text-3xl">{e.title}</h3>
                  <p className="mt-2 line-clamp-2 max-w-lg text-sm text-muted-foreground">{e.description}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto max-w-7xl px-5 pb-24">
        <SectionHeading eyebrow="Why Choose CRIDA" title="Built for the thrill, planned for the details" center />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map(({ Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 80}>
              <div className="h-full rounded-2xl glass p-7 transition-all hover:-translate-y-1 hover:border-primary/50">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow"><Icon className="h-5 w-5" /></div>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="relative overflow-hidden py-20">
        <img src={img.stadium} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="relative mx-auto max-w-7xl px-5">
          <p className="mb-8 text-center text-xs font-bold uppercase tracking-[0.25em] text-accent">Our Highlights · Demo figures for preview</p>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="rounded-2xl glass p-6 text-center">
                <p className="font-display text-4xl font-bold text-gradient md:text-5xl"><Counter to={s.n} suffix={s.s} /></p>
                <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="mx-auto max-w-7xl px-5 py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Event Gallery" title="Moments from the arena" />
          <Link to="/gallery" className="mb-12 inline-flex items-center gap-2 font-bold text-cyan">Open gallery <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid auto-rows-[180px] grid-cols-2 gap-4 md:grid-cols-4">
          {data.gallery.slice(0, 6).map((g, i) => (
            <Link to="/gallery" key={g.id} className={`group overflow-hidden rounded-2xl ${i === 0 ? "col-span-2 row-span-2" : ""} ${i === 3 ? "md:row-span-2" : ""}`}>
              <img src={g.image} alt={g.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </Link>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-border bg-card/40 py-24">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHeading eyebrow="Testimonials · Demo content" title="What people say" center />
          <div className="grid gap-6 md:grid-cols-3">
            {data.testimonials.map((t, i) => (
              <Reveal key={t.id} delay={i * 100}>
                <figure className="h-full rounded-2xl glass p-7">
                  <Quote className="h-8 w-8 text-accent" />
                  <blockquote className="mt-4 text-muted-foreground">"{t.quote}"</blockquote>
                  <figcaption className="mt-6"><p className="font-bold">{t.name}</p><p className="text-xs text-muted-foreground">{t.role}</p></figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-24">
        <div className="relative overflow-hidden rounded-3xl p-10 md:p-16">
          <img src={img.corporateEvent} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-primary opacity-90" />
          <div className="relative max-w-2xl text-primary-foreground">
            <h2 className="text-3xl font-bold md:text-5xl">{data.settings.ctaTitle}</h2>
            <p className="mt-4 opacity-90 md:text-lg">{data.settings.ctaText}</p>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-background px-7 py-4 text-sm font-bold text-foreground transition-transform hover:-translate-y-0.5">
              Start a conversation <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-24 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <SectionHeading eyebrow="Contact" title="Let's plan your next event" />
          <ul className="-mt-4 space-y-4 text-muted-foreground">
            <li className="flex gap-3"><Phone className="h-5 w-5 text-primary" />{c.phone}</li>
            <li className="flex gap-3"><Mail className="h-5 w-5 text-primary" />{c.email}</li>
            <li className="flex gap-3"><MapPin className="h-5 w-5 text-primary" />{c.address}</li>
          </ul>
          <p className="mt-4 text-xs text-muted-foreground/70">Placeholder details — editable in the admin panel.</p>
        </div>
        <div className="rounded-3xl glass p-6 md:p-8 lg:col-span-3"><InquiryForm /></div>
      </section>
    </>
  );
}

