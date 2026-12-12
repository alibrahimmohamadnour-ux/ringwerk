// Zentrale Platzhalter-Daten für das Beispielprojekt.
// ALLE Angaben sind fiktiv. Vor einem echten Einsatz ersetzen.

export const site = {
  name: "RINGWERK",
  fullName: "Ringwerk Boxgym",
  tagline: "Boxen mit Plan.",
  city: "Köln",
  address: "[Beispieladresse]",
  postalCode: "[PLZ]",
  phone: "[Telefon]",
  email: "[E-Mail]",
  disclaimer: "Beispielprojekt – fiktiver Boxclub. Alle Angaben sind Platzhalter.",
};

// Strukturierte Daten (JSON-LD) – bewusst als Beispiel gekennzeichnet
export const gymSchema = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: "RINGWERK Boxgym (Beispielprojekt)",
  disambiguatingDescription: site.disclaimer,
  description: "Fiktives Boxgym in Köln für Einsteiger und Fortgeschrittene. Alle Angaben sind Platzhalter.",
  sport: "Boxing",
  url: "https://ringwerk.vercel.app/",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address,
    postalCode: site.postalCode,
    addressLocality: "Köln",
    addressCountry: "DE",
  },
  telephone: site.phone,
};

// Alle Seiten (für Navigation-Prüfungen und sitemap.xml)
export const pages = [
  "/",
  "/probetraining",
  "/trainingsplan",
  "/preise",
  "/trainer",
  "/das-gym",
  "/kontakt",
  "/impressum",
  "/datenschutz",
];

export const nav = [
  { href: "/probetraining", label: "Probetraining" },
  { href: "/trainingsplan", label: "Trainingsplan" },
  { href: "/preise", label: "Preise" },
  { href: "/trainer", label: "Trainer" },
  { href: "/das-gym", label: "Das Gym" },
  { href: "/kontakt", label: "Kontakt" },
];

export type Group = "Einsteiger" | "Frauen" | "Jugend" | "Fitnessboxen" | "Fortgeschrittene";

export interface Session {
  day: string;
  time: string;
  title: string;
  group: Group;
}

// Beispielzeiten – nicht real
export const schedule: Session[] = [
  { day: "Montag", time: "18:00–19:15", title: "Boxen Grundlagen", group: "Einsteiger" },
  { day: "Montag", time: "19:30–21:00", title: "Technik & Sparring", group: "Fortgeschrittene" },
  { day: "Dienstag", time: "17:00–18:15", title: "Jugendboxen", group: "Jugend" },
  { day: "Dienstag", time: "18:30–19:30", title: "Fitnessboxen", group: "Fitnessboxen" },
  { day: "Mittwoch", time: "18:00–19:15", title: "Frauenboxen", group: "Frauen" },
  { day: "Mittwoch", time: "19:30–21:00", title: "Boxen Grundlagen", group: "Einsteiger" },
  { day: "Donnerstag", time: "17:00–18:15", title: "Jugendboxen", group: "Jugend" },
  { day: "Donnerstag", time: "19:30–21:00", title: "Technik & Sparring", group: "Fortgeschrittene" },
  { day: "Freitag", time: "18:00–19:00", title: "Fitnessboxen", group: "Fitnessboxen" },
  { day: "Samstag", time: "10:00–11:30", title: "Offenes Training", group: "Einsteiger" },
];

export const days = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];

export interface Plan {
  name: string;
  price: string;
  term: string;
  fee: string;
  features: string[];
  highlight?: boolean;
}

// Beispielpreise – nicht real
export const plans: Plan[] = [
  {
    name: "Flex",
    price: "59 €",
    term: "ohne Bindung, monatlich kündbar",
    fee: "Aufnahme 29 €",
    features: ["Alle Gruppenkurse", "Leihhandschuhe inklusive"],
  },
  {
    name: "Jahr",
    price: "45 €",
    term: "12 Monate Laufzeit",
    fee: "Aufnahme entfällt",
    features: ["Alle Gruppenkurse", "Offenes Training am Samstag"],
    highlight: true,
  },
  {
    name: "Jugend",
    price: "35 €",
    term: "bis 17 Jahre, monatlich kündbar",
    fee: "Aufnahme 19 €",
    features: ["Jugendkurse", "Elterninfo vor dem Start"],
  },
];
