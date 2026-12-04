import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { useSite } from "@/lib/site-store";
import { Logo } from "./Brand";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  const { data } = useSite();
  const c = data.contact;
  const col = "text-sm text-muted-foreground transition-colors hover:text-foreground";
  return (
    <footer className="border-t border-border bg-sidebar">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">{data.settings.footerAbout}</p>
          <div className="mt-6"><SocialLinks /></div>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-widest">Quick Links</h4>
          <ul className="space-y-2.5">
            <li><Link to="/about" className={col}>About Us</Link></li>
            <li><Link to="/gallery" className={col}>Gallery</Link></li>
            <li><Link to="/faq" className={col}>FAQs</Link></li>
            <li><Link to="/privacy" className={col}>Privacy Policy</Link></li>
            <li><Link to="/terms" className={col}>Terms & Conditions</Link></li>
            <li><Link to="/admin/login" className={col}>Admin Login</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-widest">Sports & Esports</h4>
          <ul className="space-y-2.5">
            {data.sports.slice(0, 3).map((s) => <li key={s.id}><Link to="/sports" className={col}>{s.title}</Link></li>)}
            {data.esports.slice(0, 2).map((s) => <li key={s.id}><Link to="/sports" className={col}>{s.title}</Link></li>)}
            <li><Link to="/events" className={col}>Events & Tournaments</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-widest">Contact</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 text-primary" /><a href={`tel:${c.phone.replace(/\s/g, "")}`} className="hover:text-foreground">{c.phone}</a></li>
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0 text-primary" /><a href={`mailto:${c.email}`} className="break-all hover:text-foreground">{c.email}</a></li>
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-primary" /><span>{c.address}</span></li>
          </ul>
          <p className="mt-3 text-xs text-muted-foreground/70">Contact details are placeholders until real details are added.</p>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 pr-24 text-xs text-muted-foreground md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} CRIDA ESPORTS AND EVENTS PRIVATE LIMITED. All rights reserved.</p>
          <p>Designed and development by SOSynch Ai Tech</p>
        </div>
      </div>
    </footer>
  );
}
