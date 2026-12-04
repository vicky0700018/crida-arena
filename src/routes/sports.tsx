import { createFileRoute } from "@tanstack/react-router";
import { useSite } from "@/lib/site-store";
import { img } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { ActivityCard } from "@/components/site/Cards";
import { PageHero, Reveal, SectionHeading } from "@/components/site/Reveal";

export const Route = createFileRoute("/sports")({
  head: () => pageHead("Sports & Esports", "Indoor, outdoor and team sports plus esports tournaments and gaming experiences by CRIDA."),
  component: Sports,
});

function Sports() {
  const { data } = useSite();
  return (
    <>
      <PageHero eyebrow="Sports & Esports" title="Every way to play, compete and celebrate" text="Explore our sports activities and esports & gaming categories." image={img.esportsTournament} />
      <section className="mx-auto max-w-7xl px-5 py-24">
        <SectionHeading eyebrow="Sports Activities" title="Get out and play" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.sports.map((s, i) => <Reveal key={s.id} delay={(i % 3) * 100}><ActivityCard item={s} /></Reveal>)}
        </div>
      </section>
      <section className="border-t border-border bg-card/40 py-24">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHeading eyebrow="Esports & Gaming" title="Level up the experience" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.esports.map((s, i) => <Reveal key={s.id} delay={(i % 3) * 100}><ActivityCard item={s} /></Reveal>)}
          </div>
        </div>
      </section>
    </>
  );
}
