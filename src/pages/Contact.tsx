import { Phone, MapPin, Clock, Navigation, Star } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import EmergencyBand from "../components/EmergencyBand";
import {
  PHONE,
  PHONE_HREF,
  ADDRESS_LINES,
  MAPS_EMBED,
  DIRECTIONS_URL,
  GOOGLE_REVIEW_URL,
} from "../lib/data";

const AREAS = [
  "Kilkenny City",
  "Dunmore",
  "Castlecomer",
  "Ballyragget",
  "Freshford",
  "Bennettsbridge",
  "Thomastown",
  "Gowran",
  "Paulstown",
  "Callan",
  "Kells",
  "Johnswell",
];

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Contact & Service Area"
        title="One call."
        titleAccent="Problem solved."
        description="Based in Dunmore, minutes from Kilkenny city — covering the city and surrounding areas 24 hours a day."
      />

      {/* contact cards + map */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:px-8">
          {/* left: details */}
          <div className="space-y-5">
            <Reveal>
              <a
                href={PHONE_HREF}
                className="group flex items-center gap-5 rounded-3xl border border-copper/30 bg-gradient-to-br from-copper/15 to-ink-2 p-7 transition-all hover:border-copper/60"
              >
                <span className="pulse-ring relative grid h-14 w-14 shrink-0 place-items-center rounded-full bg-copper text-ink">
                  <Phone size={22} />
                </span>
                <span>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.24em] text-copper-2">
                    Call now — 24/7
                  </span>
                  <span className="mt-1 block font-display text-2xl font-semibold text-white transition-colors group-hover:text-copper-2 sm:text-3xl">
                    {PHONE}
                  </span>
                </span>
              </a>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex items-start gap-5 rounded-3xl border border-line/60 bg-ink-2/60 p-7">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-copper/30 bg-copper/10 text-copper-2">
                  <MapPin size={20} />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-copper-2">
                    Address
                  </p>
                  <address className="mt-2 text-sm not-italic leading-relaxed text-mist">
                    {ADDRESS_LINES.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <p className="mt-2 text-xs text-slatex">Plus Code: MPCR+Q9 Kilkenny, Ireland</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="flex items-start gap-5 rounded-3xl border border-line/60 bg-ink-2/60 p-7">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-copper/30 bg-copper/10 text-copper-2">
                  <Clock size={20} />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-copper-2">
                    Business hours
                  </p>
                  <p className="mt-2 font-display text-xl font-medium text-white">Open 24 Hours</p>
                  <p className="text-sm text-slatex">7 days a week · including bank holidays</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-2.5 rounded-full bg-copper px-7 py-3.5 text-sm font-semibold text-ink shadow-lg shadow-copper/20 transition-all hover:bg-copper-2"
                >
                  <Phone size={15} /> Call Now
                </a>
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-line px-7 py-3.5 text-sm font-semibold text-mist transition-colors hover:border-copper/50 hover:text-copper-2"
                >
                  <Navigation size={15} /> Get Directions
                </a>
                <a
                  href={GOOGLE_REVIEW_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-line px-7 py-3.5 text-sm font-semibold text-mist transition-colors hover:border-copper/50 hover:text-copper-2"
                >
                  <Star size={15} /> View on Google
                </a>
              </div>
            </Reveal>
          </div>

          {/* right: map */}
          <Reveal delay={0.1}>
            <div className="h-full min-h-[420px] overflow-hidden rounded-[2rem] rounded-tr-[5rem] border border-line/60">
              <iframe
                title="Richie's Plumbing & Heating — Bleach Road, Dunmore, Kilkenny"
                src={MAPS_EMBED}
                className="h-full w-full"
                style={{ border: 0, minHeight: 420, filter: "grayscale(0.2) contrast(1.03)" }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* service area */}
      <section className="border-t border-line/50 bg-ink-2/40 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-copper-2">
              <span className="h-px w-10 bg-copper" /> Service area
            </p>
            <h2 className="mt-6 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Covering Kilkenny and{" "}
              <span className="italic text-copper-2">everywhere around it</span>.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slatex">
              Based in Dunmore, we're minutes from Kilkenny city centre and cover towns and
              townlands across the county. Not sure if you're in range? Just ring — for
              emergencies, we'll travel further.
            </p>
          </Reveal>

          <div className="mt-12 flex flex-wrap gap-3">
            {AREAS.map((a, i) => (
              <Reveal key={a} delay={Math.min(i * 0.04, 0.4)}>
                <span className="inline-flex items-center gap-2 rounded-full border border-line/70 bg-ink px-5 py-2.5 text-sm text-mist transition-colors hover:border-copper/40 hover:text-copper-2">
                  <MapPin size={13} className="text-copper" />
                  {a}
                </span>
              </Reveal>
            ))}
            <Reveal delay={0.45}>
              <span className="inline-flex items-center gap-2 rounded-full border border-copper/40 bg-copper/10 px-5 py-2.5 text-sm font-medium text-copper-2">
                + surrounding areas
              </span>
            </Reveal>
          </div>
        </div>
      </section>

      <EmergencyBand />
    </>
  );
}
