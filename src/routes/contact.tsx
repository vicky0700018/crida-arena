import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useSite } from "@/lib/site-store";
import { img } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { InquiryForm } from "@/components/site/InquiryForm";
import { PageHero } from "@/components/site/Reveal";
import { SocialLinks } from "@/components/site/SocialLinks";
import { WhatsAppIcon } from "@/components/site/BrandIcons";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact Us", "Get in touch with CRIDA Esports & Events for tournaments, sports and live events."),
  component: Contact,
});

function Contact() {
  const c = useSite().data.contact;
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Let's create something unforgettable" text="Send us your requirements, or reach us on WhatsApp or email." image={img.corporateEvent} />
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-3xl glass p-7">
            <h2 className="text-xl font-bold">Company details</h2>
            <p className="mt-1 text-sm text-muted-foreground">CRIDA ESPORTS AND EVENTS PRIVATE LIMITED</p>
            <ul className="mt-6 space-y-4 text-sm">
              <li className="flex gap-3"><Phone className="h-5 w-5 shrink-0 text-primary" />{c.phone}</li>
              <li className="flex gap-3"><Mail className="h-5 w-5 shrink-0 text-primary" /><span className="break-all">{c.email}</span></li>
              <li className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-primary" />{c.address}</li>
              <li className="flex gap-3"><Clock className="h-5 w-5 shrink-0 text-primary" />{c.hours}</li>
            </ul>
            <p className="mt-5 text-xs text-muted-foreground/70">These are editable placeholders until real company details are provided.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <a href={`https://wa.me/${c.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-chart-4 px-5 py-3.5 text-sm font-bold text-accent-foreground transition-transform hover:-translate-y-0.5">
              <WhatsAppIcon /> WhatsApp us
            </a>
            <a href={`mailto:${c.email}`} className="flex items-center justify-center gap-2 rounded-full bg-gradient-primary px-5 py-3.5 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5">
              <Mail className="h-5 w-5" /> Email us
            </a>
          </div>
          <div className="rounded-3xl glass p-7">
            <h3 className="mb-4 font-bold">Follow us</h3>
            <SocialLinks />
          </div>
        </div>
        <div className="rounded-3xl glass p-6 md:p-10 lg:col-span-3">
          <h2 className="mb-6 text-2xl font-bold">Send an inquiry</h2>
          <InquiryForm />
        </div>
      </section>
    </>
  );
}
