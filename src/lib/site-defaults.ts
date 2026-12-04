import { img } from "./images";
import type { SiteData } from "./site-types";

export const defaultData: SiteData = {
  about: {
    overview:
      "CRIDA ESPORTS AND EVENTS PRIVATE LIMITED is a sports, esports, entertainment and event management company. We plan and run sports activities, gaming competitions, recreational programs and live events for communities, institutions and companies. (Editable demo content.)",
    vision:
      "To become a trusted name for sports, esports and entertainment experiences that bring people together. (Editable demo content.)",
    mission:
      "To design well-organised, safe and exciting events that make competitive play and recreation accessible to everyone. (Editable demo content.)",
    values: "Fair play\nProfessional execution\nCommunity first\nSafety and inclusion\nInnovation in experiences",
    philosophy:
      "We believe sport and play build confidence, teamwork and joy. Whether on a field or behind a screen, every participant deserves a well-run, memorable experience. (Editable demo content.)",
    different:
      "One team for sports, esports and live events\nEnd-to-end planning, from concept to closing ceremony\nExperiences for every age and skill level\nAttention to detail, safety and audience experience",
  },
  sports: [
    { id: "sp1", title: "Indoor Sports", description: "Badminton, table tennis, basketball and more in well-equipped indoor venues.", image: img.indoorSports },
    { id: "sp2", title: "Outdoor Sports", description: "Football, athletics and field games organised with complete on-ground management.", image: img.stadium },
    { id: "sp3", title: "Competitive Sports", description: "Structured leagues and knockout championships with fair scheduling and officiating.", image: img.cricket },
    { id: "sp4", title: "Team Sports", description: "Cricket, football, volleyball and team challenges that build real team spirit.", image: img.teamCelebration },
    { id: "sp5", title: "Recreational Sports", description: "Fun, low-pressure activities for families, schools and corporate teams.", image: img.corporateEvent },
  ],
  esports: [
    { id: "es1", title: "Esports Tournaments", description: "Stage-ready tournaments with brackets, casting, screens and live audiences.", image: img.esportsTournament },
    { id: "es2", title: "Competitive Gaming", description: "Ranked formats and skill-based competitions for serious players.", image: img.heroArena },
    { id: "es3", title: "Online Gaming Competitions", description: "Remote tournaments with organised check-ins, rules and result tracking.", image: img.gamingSetup },
    { id: "es4", title: "Gaming Community Events", description: "Meetups, LAN sessions and fan events for local gaming communities.", image: img.communityGaming },
    { id: "es5", title: "Console and PC Gaming Experiences", description: "Hands-on zones with consoles and PC rigs for events and activations.", image: img.gamingSetup },
  ],
  events: [
    { id: "ev1", kind: "tournament", title: "CRIDA Esports Championship (Sample)", category: "Esports", date: "2027-02-14", venue: "Venue to be announced", description: "A sample multi-title esports championship with group stages, playoffs and a live grand final.", image: img.esportsTournament, status: "upcoming", featured: true },
    { id: "ev2", kind: "tournament", title: "Inter-Corporate Cricket League (Sample)", category: "Sports", date: "2027-03-06", venue: "Venue to be announced", description: "A sample T10 cricket league for corporate teams with weekend fixtures.", image: img.cricket, status: "upcoming", featured: true },
    { id: "ev3", kind: "event", title: "Community Gaming Night (Sample)", category: "Gaming", date: "2027-01-24", venue: "Venue to be announced", description: "A sample evening of casual console gaming, mini-challenges and community fun.", image: img.communityGaming, status: "upcoming", featured: false },
    { id: "ev4", kind: "event", title: "Corporate Sports Day (Sample)", category: "Corporate", date: "2027-04-10", venue: "Venue to be announced", description: "A sample day of relays, team games and friendly competition for workplaces.", image: img.corporateEvent, status: "upcoming", featured: true },
    { id: "ev5", kind: "tournament", title: "Five-a-Side Football Cup (Sample)", category: "Sports", date: "2026-10-18", venue: "Sample venue", description: "A sample past football tournament shown for layout preview.", image: img.teamCelebration, status: "past", featured: false },
    { id: "ev6", kind: "event", title: "Live Entertainment Fest (Sample)", category: "Entertainment", date: "2026-08-30", venue: "Sample venue", description: "A sample past entertainment evening with music and fan activities.", image: img.eventCrowd, status: "past", featured: false },
  ],
  inquiries: [],
  gallery: [
    { id: "g1", title: "Esports arena", category: "Gaming Arenas", image: img.heroArena },
    { id: "g2", title: "Tournament stage", category: "Esports", image: img.esportsTournament },
    { id: "g3", title: "Stadium night", category: "Sports", image: img.stadium },
    { id: "g4", title: "Indoor courts", category: "Sports", image: img.indoorSports },
    { id: "g5", title: "Crowd energy", category: "Entertainment", image: img.eventCrowd },
    { id: "g6", title: "Gaming lounge", category: "Gaming Arenas", image: img.gamingSetup },
    { id: "g7", title: "Corporate sports day", category: "Event Highlights", image: img.corporateEvent },
    { id: "g8", title: "Victory moment", category: "Community", image: img.teamCelebration },
    { id: "g9", title: "Cricket action", category: "Sports", image: img.cricket },
    { id: "g10", title: "Community gaming", category: "Community", image: img.communityGaming },
  ],
  testimonials: [
    { id: "t1", name: "Sample Participant", role: "Esports player (demo)", quote: "Well-run brackets, great screens and an amazing atmosphere. This is demo testimonial text." },
    { id: "t2", name: "Sample HR Manager", role: "Corporate client (demo)", quote: "Our team loved the sports day — smooth from start to finish. This is demo testimonial text." },
    { id: "t3", name: "Sample Parent", role: "Community member (demo)", quote: "A safe, fun and organised event for the whole family. This is demo testimonial text." },
  ],
  contact: {
    phone: "+91 00000 00000",
    whatsapp: "910000000000",
    email: "info@example.com",
    address: "Company address to be added",
    hours: "Mon – Sat, 10:00 – 19:00 (placeholder)",
  },
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    youtube: "https://youtube.com/",
    x: "https://x.com/",
    linkedin: "https://linkedin.com/",
  },
  settings: {
    heroTitle: "Where Sports, Esports & Entertainment Come Alive.",
    heroSubtitle:
      "CRIDA creates sports tournaments, esports competitions, recreational programs and live events that bring players, fans and communities together.",
    ctaTitle: "Planning a tournament or event?",
    ctaText: "Tell us what you have in mind and our team will help you shape it into an unforgettable experience.",
    footerAbout: "Sports, esports, recreation and live events — planned and delivered by one dedicated team.",
  },
};
