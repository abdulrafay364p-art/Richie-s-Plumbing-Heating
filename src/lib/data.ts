export const PHONE = "+353 87 357 5184";
export const PHONE_HREF = "tel:+353873575184";
export const ADDRESS_LINES = ["Bleach Road", "Dunmore", "Kilkenny", "R95 YX43", "Ireland"];
export const GOOGLE_REVIEW_URL = "https://maps.app.goo.gl/qkgc6rgBcCBKWjNE9";
export const MAPS_EMBED =
  "https://www.google.com/maps?q=MPCR%2BQ9%20Kilkenny%2C%20Ireland&z=13&output=embed";
export const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=MPCR%2BQ9+Kilkenny,+Ireland";

export interface Service {
  id: string;
  index: string;
  title: string;
  short: string;
  description: string;
  benefits: string[];
  emergency: boolean;
}

export const SERVICES: Service[] = [
  {
    id: "emergency-plumbing",
    index: "01",
    title: "Emergency Plumbing",
    short: "Burst pipes, flooding, no water — day or night.",
    description:
      "When a pipe bursts at midnight or your home starts flooding on a Sunday, every minute counts. Richie answers the phone himself and gets to you fast — typically within the hour across Kilkenny.",
    benefits: ["Rapid response, typically under 60 minutes", "Genuine 24/7 availability — nights, weekends, holidays", "Damage limited fast, then repaired properly"],
    emergency: true,
  },
  {
    id: "leak-repairs",
    index: "02",
    title: "Leak Repairs",
    short: "Hidden leaks found and fixed at the source.",
    description:
      "From a dripping tap to a hidden leak behind a wall, leaks waste water and quietly damage your home. We trace the source accurately and repair it right the first time — no guesswork, no repeat visits.",
    benefits: ["Accurate leak detection", "Permanent repairs, not patches", "Protects walls, floors and ceilings from damage"],
    emergency: true,
  },
  {
    id: "heating-repairs",
    index: "03",
    title: "Heating Repairs",
    short: "Cold radiators and faulty systems restored.",
    description:
      "A cold house in an Irish winter isn't something you should wait days to fix. We diagnose and repair heating systems, circulation pumps, zone valves and controls — and explain exactly what went wrong.",
    benefits: ["Full system diagnostics", "Circulation pump replacement", "Clear explanation of every repair"],
    emergency: true,
  },
  {
    id: "radiator-installation",
    index: "04",
    title: "Radiator Installation",
    short: "New radiators fitted cleanly, balanced properly.",
    description:
      "Whether you're upgrading old radiators or adding heat to a new room, we supply and fit radiators with clean pipework, proper balancing and zero mess left behind.",
    benefits: ["Supply and fit, or fit-only", "System balanced for even heat", "Tidy, respectful workmanship in your home"],
    emergency: false,
  },
  {
    id: "boiler-maintenance",
    index: "05",
    title: "Boiler Maintenance",
    short: "Annual servicing that keeps boilers safe and efficient.",
    description:
      "Regular servicing keeps your boiler safe, efficient and far less likely to fail in the depths of winter. We service, inspect and tune boilers so small issues never become expensive emergencies.",
    benefits: ["Lower running costs", "Fewer breakdowns", "Longer boiler lifespan"],
    emergency: false,
  },
  {
    id: "water-filters",
    index: "06",
    title: "Water Filters",
    short: "Filtration for wells and mains — cleaner, safer water.",
    description:
      "Hard water and well water can carry sediment, lime and impurities. We install and replace filtration systems for private wells and mains supplies, so every tap in your house runs clean.",
    benefits: ["Well water filtration specialists", "Filter replacement and servicing", "Better tasting, safer water"],
    emergency: true,
  },
  {
    id: "pipe-repairs",
    index: "07",
    title: "Pipe Repairs",
    short: "Burst, frozen or corroded pipes replaced properly.",
    description:
      "Old, corroded or frost-damaged pipework fails without warning. We repair and replace pipe runs in copper and modern materials, with neat work that lasts for decades — not months.",
    benefits: ["Copper and modern pipework", "Frost damage repairs", "Neat, accessible installations"],
    emergency: true,
  },
  {
    id: "general-plumbing",
    index: "08",
    title: "General Plumbing",
    short: "Taps, toilets, tanks, showers — the lot.",
    description:
      "Dripping taps, running toilets, low pressure, new appliance hook-ups — the everyday jobs done right. No job too small, and everything left cleaner than we found it.",
    benefits: ["No job too small", "Honest, upfront pricing", "One call for everything plumbing"],
    emergency: false,
  },
];

export interface Review {
  name: string;
  text: string;
  rating: number;
  source: "google" | "website";
  date?: string;
}

export const GOOGLE_REVIEWS: Review[] = [
  {
    name: "Dave Carr",
    text: "After being let down by several plumbers, Richie came exactly when promised, fixed the heating system, replaced the circulation pump and explained everything clearly. Couldn't recommend him enough.",
    rating: 5,
    source: "google",
  },
  {
    name: "Ellen Hanley",
    text: "Fantastic service. Called at 3:30 PM and Richie arrived around 5 PM to install my radiator. Friendly, professional and tidy. Highly recommended.",
    rating: 5,
    source: "google",
  },
  {
    name: "Soniya Rachel Thomas",
    text: "Richie replaced the water filter for our well, responded quickly even on the weekend and solved the issue immediately. Excellent service.",
    rating: 5,
    source: "google",
  },
  {
    name: "Sean Manicle",
    text: "I called Richie at 11 PM with a leak under the sink. He arrived within 20 minutes and fixed everything quickly. Outstanding emergency service.",
    rating: 5,
    source: "google",
  },
];

export const WHY_CHOOSE_US = [
  { title: "Fast Response", text: "Emergency callouts answered fast — often within 20–60 minutes across Kilkenny." },
  { title: "24/7 Availability", text: "Nights, weekends, bank holidays. If water is going where it shouldn't, we answer." },
  { title: "Experienced Local Plumber", text: "Years of hands-on experience in Kilkenny homes — old stone cottages to new builds." },
  { title: "Clean Workmanship", text: "Dust sheets down, boots covered, everything left cleaner than we found it." },
  { title: "Transparent Communication", text: "Every job explained in plain English before we start. No jargon, no surprises." },
  { title: "Reliable Solutions", text: "Fixed properly the first time, with quality materials that last for decades." },
  { title: "Friendly Service", text: "A plumber you'll actually be glad to have in your home — and call back next time." },
];

export interface Faq {
  q: string;
  a: string;
  category: string;
}

export const FAQS: Faq[] = [
  {
    category: "Emergency",
    q: "How fast can you respond to a plumbing emergency?",
    a: "For emergencies in Kilkenny city and nearby areas, Richie typically arrives within 20–60 minutes — even late at night. One customer called at 11 PM with a leak under the sink and had it fixed within the hour.",
  },
  {
    category: "Emergency",
    q: "What should I do while waiting for an emergency plumber?",
    a: "Turn off your main water stopcock (usually under the kitchen sink or near where the mains enters the house), switch off your water heating, and open cold taps to drain the system. Then call us — we'll talk you through it on the phone if you're unsure.",
  },
  {
    category: "Emergency",
    q: "Are you really available 24 hours a day?",
    a: "Yes — genuinely. The phone is answered day and night, seven days a week, including bank holidays. Burst pipes don't keep office hours, and neither do we.",
  },
  {
    category: "Heating",
    q: "My radiators are cold at the bottom or top — what's wrong?",
    a: "Cold at the top usually means trapped air that needs bleeding. Cold at the bottom often means sludge build-up requiring a system flush. Either way, it's a quick diagnosis — call and we'll sort it.",
  },
  {
    category: "Heating",
    q: "My heating stopped working completely. Can you fix it today?",
    a: "In most cases, yes. Heating failures are treated as priority calls, especially in winter. Common causes — failed circulation pumps, faulty zone valves, airlocks — can usually be repaired on the first visit.",
  },
  {
    category: "Leaks",
    q: "I can hear water but can't see a leak. Can you find it?",
    a: "Yes. Hidden leaks behind walls, under floors or in attics are traced methodically before any repair. Finding the true source first means we fix it once — without unnecessary damage to your home.",
  },
  {
    category: "Leaks",
    q: "Is a small drip really worth calling a plumber for?",
    a: "A dripping tap wastes thousands of litres a year, and a small leak can quietly rot timber and damage plaster. Small fixes now prevent expensive repairs later — and no job is too small for us.",
  },
  {
    category: "Water Filters",
    q: "Do you service water filters for private wells?",
    a: "Yes — well water filtration is a specialty. We install, replace and service filter systems for wells and mains supplies across rural Kilkenny, including weekend callouts when your water can't wait.",
  },
  {
    category: "Water Filters",
    q: "How often should a water filter be replaced?",
    a: "It depends on your water source and usage, but most well filters need attention every 6–12 months. If your water pressure has dropped or the taste has changed, it's usually time.",
  },
  {
    category: "Availability",
    q: "Do you work weekends?",
    a: "Absolutely. Weekends are treated the same as weekdays — full service, no reluctance, and no inflated 'weekend attitude'. Many of our five-star reviews come from Saturday and Sunday callouts.",
  },
  {
    category: "Pricing",
    q: "How does your pricing work?",
    a: "Transparently. You'll get an honest assessment and clear pricing before any work begins — explained in plain English. No hidden charges, no surprises on the bill, ever.",
  },
  {
    category: "Pricing",
    q: "Do you charge extra for night or weekend callouts?",
    a: "Emergency callouts are priced fairly and always agreed with you upfront on the phone before Richie sets out. You'll know exactly where you stand before any work starts.",
  },
];
