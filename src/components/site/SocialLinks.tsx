import { useSite } from "@/lib/site-store";
import { FacebookIcon, InstagramIcon, LinkedinIcon, XIcon, YoutubeIcon } from "./BrandIcons";

export function SocialLinks() {
  const s = useSite().data.social;
  const items = [
    { href: s.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: s.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: s.youtube, label: "YouTube", Icon: YoutubeIcon },
    { href: s.x, label: "X", Icon: XIcon },
    { href: s.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  ].filter((i) => i.href);
  return (
    <div className="flex flex-wrap gap-2">
      {items.map(({ href, label, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
          className="grid h-10 w-10 place-items-center rounded-full border border-border bg-secondary text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:text-foreground">
          <Icon className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}
