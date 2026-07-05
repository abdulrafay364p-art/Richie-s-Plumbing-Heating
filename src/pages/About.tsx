import { Link } from "react-router-dom";
import {
  Phone,
  ArrowRight,
  Clock,
  Sparkles,
  MessageSquareText,
  CalendarCheck,
  Siren,
  BadgeEuro,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import Counter from "../components/Counter";
import EmergencyBand from "../components/EmergencyBand";
import { PHONE, PHONE_HREF } from "../lib/data";

const PRINCIPLES = [
  {
    icon: Sparkles,
    title: "Professional Workmanship",
    text: "Neat pipe runs, quality fittings, dust sheets down and boots covered. Richie treats every home like it's his own — and it shows in the finish.",
  },
  {
    icon: Siren,
    title: "Fast Response",
    text: "When water is pouring through a ceiling, speed matters. Emergency calls are answered directly and prioritised — typically on-site within the hour.",
  },
  {
    icon: BadgeEuro,
    title: "Transparent Pricing",
    text: "Every job is priced honestly and agreed with you before work begins. No hidden charges, no inflated 'emergency rates' sprung on you afterwards.",
  },
  {
    icon: CalendarCheck,
    title: "Weekend Availability",
    text: "Saturdays and Sundays are working days here. Many of Richie's five-star reviews come from weekend jobs other plumbers wouldn't take.",
  },
  {
    icon: Siren,
    title: "Emergency Callouts",
    text: "Genuine 24/7 cover — including the 11 PM leak under the sink that was fixed within the hour. If it's urgent, the phone gets answered.",
  },
  {
    icon: MessageSquareText,
    title: "Clear Communication",
    text: "You'll always know what's wrong, what it takes to fix it, and what it costs — explained in plain English, not trade jargon.",
  },
];

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="A plumber who"
        titleAccent="keeps his word."
        description="Behind every callout is a simple promise: turn up when promised, do the job properly, and charge a fair price. That's the whole business plan — and it works."
      />

      {/* story split */}
      <section className="relative py-24 lg:py-36">
        <div className="mx-auto grid max-w-7xl items-start gap-14 px-5 lg:grid-cols-[1fr_1fr] lg:gap-20 lg:px-8">
          <Reveal>
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] rounded-tl-[6rem] border border-line/50">
                <img
                  src="/images/about-plumber.jpg"
                  alt="Richie at work on a plumbing repair"
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-8 left-6 flex items-center gap-5 rounded-2xl border border-line/70 bg-ink-2 px-7 py-5 shadow-2xl">
                <p className="font-display text-4xl font-semibold text-copper-2">
                  <Counter to={15} suffix="+" />
                </p>
                <p className="text-xs leading-snug text-slatex">
                  years of hands-on
                  <br />
                  plumbing experience
                </p>
              </div>
            </div>
          </Reveal>

          <div className="lg:pt-8">
            <Reveal>
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-copper-2">
                <span className="h-px w-10 bg-copper" /> The story
              </p>
              <h2 className="mt-6 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
                Built on callbacks, referrals and{" "}
                <span className="italic text-copper-2">word of mouth</span>.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-7 space-y-5 text-base leading-relaxed text-slatex">
                <p>
                  Richie's Plumbing &amp; Heating started the way most good trades businesses do —
                  one job at a time, done well enough that the customer told a neighbour. Based on
                  Bleach Road in Dunmore, just outside Kilkenny city, Richie has spent over a
                  decade working on every kind of plumbing and heating system an Irish home can
                  throw at him.
                </p>
                <p>
                  Too many people have a story about a plumber who never showed up, quoted one
                  price and charged another, or left the job half-finished. Richie built his
                  reputation by being the opposite of that story — the plumber who answers his own
                  phone at 11 PM, arrives in twenty minutes, and explains exactly what he's doing
                  and why.
                </p>
                <p>
                  Today, every single Google review sits at five stars. Not because the jobs were
                  easy — but because they were done right, communicated clearly, and priced
                  fairly. That's the standard, every time.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-3 rounded-full bg-copper px-7 py-3.5 text-sm font-semibold text-ink shadow-lg shadow-copper/20 transition-all hover:bg-copper-2"
                >
                  <Phone size={16} /> Call {PHONE}
                </a>
                <Link
                  to="/reviews"
                  className="group inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 text-sm font-semibold text-mist transition-colors hover:border-copper/50 hover:text-copper-2"
                >
                  Read the reviews
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* principles */}
      <section className="border-t border-line/50 bg-ink-2/40 py-24 lg:py-36">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-copper-2">
              <span className="h-px w-10 bg-copper" /> Why customers trust Richie
            </p>
            <h2 className="mt-6 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Six things that <span className="italic text-copper-2">never change</span>, whatever
              the job.
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line/60 bg-line/40 sm:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <div className="group h-full bg-ink p-8 transition-colors hover:bg-ink-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl border border-copper/30 bg-copper/10 text-copper-2 transition-colors group-hover:bg-copper group-hover:text-ink">
                    <p.icon size={19} />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-medium text-white">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slatex">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* local band */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-copper-2">
              <span className="h-px w-10 bg-copper" /> Rooted in Kilkenny
            </p>
            <h2 className="mt-6 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Local knowledge <span className="italic text-copper-2">matters</span> in old Irish
              homes.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slatex">
              Kilkenny homes come with character — and characterful plumbing. Stone walls, aged
              copper, private wells, gravity-fed tanks and heating systems installed decades ago.
              Knowing how these systems actually behave saves hours of guesswork and euros on your
              bill.
            </p>
            <div className="mt-8 flex items-center gap-3 rounded-2xl border border-line bg-ink-2 px-5 py-4">
              <Clock size={20} className="shrink-0 text-copper" />
              <p className="text-sm text-mist">
                <span className="font-semibold text-white">Open 24 hours, 7 days a week</span> —
                because pipes don't check the calendar before bursting.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="overflow-hidden rounded-[2rem] rounded-br-[6rem] border border-line/50">
              <img
                src="/images/irish-home.jpg"
                alt="Traditional Irish countryside home"
                className="aspect-[16/11] w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <EmergencyBand />
    </>
  );
}
