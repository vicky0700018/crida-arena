import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Eye, Heart, Target } from "lucide-react";
import { lines, useSite } from "@/lib/site-store";
import { img } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { PageHero, Reveal, SectionHeading } from "@/components/site/Reveal";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About Us", "Learn about CRIDA ESPORTS AND EVENTS PRIVATE LIMITED — our vision, mission and values."),
  component: About,
});

function About() {
  const a = useSite().data.about;
  return (
    <>
      <PageHero eyebrow="About Us" title="A modern home for sports, esports & entertainment" text="Who we are, what drives us and how we create experiences." image={img.teamCelebration} />
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2">
        <Reveal>
          <SectionHeading eyebrow="Company Overview" title="CRIDA ESPORTS AND EVENTS PRIVATE LIMITED" />
          <p className="-mt-6 text-muted-foreground md:text-lg">{a.overview}</p>
        </Reveal>
        <Reveal delay={120}>
          <div className="grid grid-cols-2 gap-4">
            <img src={img.esportsTournament} alt="Esports tournament" loading="lazy" className="aspect-[3/4] w-full rounded-2xl object-cover" />
            <img src={img.indoorSports} alt="Indoor sports" loading="lazy" className="mt-10 aspect-[3/4] w-full rounded-2xl object-cover" />
          </div>
        </Reveal>
      </section>
      <section className="mx-auto grid max-w-7xl gap-6 px-5 pb-24 md:grid-cols-3">
        {[
          { Icon: Eye, t: "Our Vision", d: a.vision },
          { Icon: Target, t: "Our Mission", d: a.mission },
          { Icon: Heart, t: "Our Philosophy", d: a.philosophy },
        ].map(({ Icon, t, d }, i) => (
          <Reveal key={t} delay={i * 100}>
            <div className="h-full rounded-2xl glass p-8">
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary text-primary-foreground"><Icon className="h-5 w-5" /></div>
              <h3 className="text-xl font-bold">{t}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{d}</p>
            </div>
          </Reveal>
        ))}
      </section>
      <section className="bg-surface-light py-24 text-surface-light-foreground">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-primary">Our Values</p>
            <h2 className="text-3xl font-bold md:text-4xl">What we stand for</h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {lines(a.values).map((v) => (
                <li key={v} className="flex items-center gap-3 rounded-xl bg-background/5 p-4 font-semibold ring-1 ring-surface-light-foreground/10"><CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />{v}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-primary">Why CRIDA is different</p>
            <h2 className="text-3xl font-bold md:text-4xl">Sports and gaming, under one roof</h2>
            <ul className="mt-8 space-y-3">
              {lines(a.different).map((v, i) => (
                <li key={v} className="flex gap-4 rounded-xl p-4 ring-1 ring-surface-light-foreground/10">
                  <span className="font-display text-2xl font-bold text-primary">0{i + 1}</span><span className="pt-1">{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-24">
        <img src={img.stadium} alt="Floodlit stadium" loading="lazy" className="aspect-[21/9] w-full rounded-3xl object-cover shadow-card" />
      </section>
    </>
  );
}
