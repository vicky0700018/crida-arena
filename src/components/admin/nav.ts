import { CalendarDays, Gamepad2, Image, Info, LayoutDashboard, MessageSquare, Phone, Quote, Settings, Share2, Trophy, Volleyball } from "lucide-react";

export const ADMIN_NAV = [
  { section: "", label: "Dashboard Overview", Icon: LayoutDashboard },
  { section: "about", label: "About Us", Icon: Info },
  { section: "sports", label: "Sports Activities", Icon: Volleyball },
  { section: "esports", label: "Esports Categories", Icon: Gamepad2 },
  { section: "events", label: "Events", Icon: CalendarDays },
  { section: "tournaments", label: "Tournaments", Icon: Trophy },
  { section: "inquiries", label: "Registrations / Inquiries", Icon: MessageSquare },
  { section: "gallery", label: "Gallery", Icon: Image },
  { section: "testimonials", label: "Testimonials", Icon: Quote },
  { section: "contact", label: "Contact Details", Icon: Phone },
  { section: "social", label: "Social Media Links", Icon: Share2 },
  { section: "settings", label: "Website Settings", Icon: Settings },
] as const;
