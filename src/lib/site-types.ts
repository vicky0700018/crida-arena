export type Activity = { id: string; title: string; description: string; image: string };
export type EventKind = "event" | "tournament";
export type EventItem = {
  id: string;
  kind: EventKind;
  title: string;
  category: string;
  date: string;
  venue: string;
  description: string;
  image: string;
  status: "upcoming" | "past";
  featured: boolean;
};
export type Inquiry = {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  eventTitle: string;
  status: "new" | "contacted" | "closed";
  createdAt: string;
};
export type GalleryItem = { id: string; title: string; category: string; image: string };
export type Testimonial = { id: string; name: string; role: string; quote: string };
export type About = {
  overview: string;
  vision: string;
  mission: string;
  values: string;
  philosophy: string;
  different: string;
};
export type Contact = { phone: string; whatsapp: string; email: string; address: string; hours: string };
export type Social = { instagram: string; facebook: string; youtube: string; x: string; linkedin: string };
export type Settings = {
  heroTitle: string;
  heroSubtitle: string;
  ctaTitle: string;
  ctaText: string;
  footerAbout: string;
};
export type SiteData = {
  about: About;
  sports: Activity[];
  esports: Activity[];
  events: EventItem[];
  inquiries: Inquiry[];
  gallery: GalleryItem[];
  testimonials: Testimonial[];
  contact: Contact;
  social: Social;
  settings: Settings;
};
export const GALLERY_CATEGORIES = ["Sports", "Esports", "Gaming Arenas", "Event Highlights", "Entertainment", "Community"];
