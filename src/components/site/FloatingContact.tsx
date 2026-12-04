import { Phone } from "lucide-react";
import { useSite } from "@/lib/site-store";
import { InstagramIcon, WhatsAppIcon } from "./BrandIcons";

export function FloatingContact() {
  const { data } = useSite();
  const items = [
    { href: data.social.instagram, label: "Instagram", Icon: InstagramIcon, cls: "bg-gradient-accent text-accent-foreground" },
    { href: `https://wa.me/${data.contact.whatsapp.replace(/\D/g, "")}`, label: "WhatsApp", Icon: WhatsAppIcon, cls: "bg-chart-4 text-accent-foreground" },
    { href: `tel:${data.contact.phone.replace(/\s/g, "")}`, label: "Call us", Icon: Phone, cls: "bg-gradient-primary text-primary-foreground" },
  ];
  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      {items.map(({ href, label, Icon, cls }) => (
        <a key={label} href={href} target={href.startsWith("tel:") ? undefined : "_blank"} rel="noreferrer" aria-label={label}
          className={`group relative grid h-12 w-12 place-items-center rounded-full shadow-card transition-transform duration-300 hover:scale-110 ${cls}`}>
          <Icon className="h-5 w-5" />
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg glass px-3 py-1.5 text-xs font-semibold text-foreground opacity-0 transition-all duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
            {label}
          </span>
        </a>
      ))}
    </div>
  );
}
