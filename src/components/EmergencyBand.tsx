import { Phone, Clock, Zap } from "lucide-react";
import Reveal from "./Reveal";
import { PHONE, PHONE_HREF } from "../lib/data";

export default function EmergencyBand() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-copper-deep via-copper to-copper-2" />
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, #fff 0 1px, transparent 1px 22px)",
        }}
      />
      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-10 px-5 py-20 text-center lg:flex-row lg:justify-between lg:px-8 lg:text-left">
        <Reveal>
          <div className="flex items-center justify-center gap-2 lg:justify-start">
            <Zap size={16} className="text-ink" />
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-ink/80">
              Plumbing Emergency?
            </p>
          </div>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            Water where it shouldn't be?
            <span className="block italic">Call now — day or night.</span>
          </h2>
          <p className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-ink/75 lg:justify-start">
            <Clock size={15} /> Emergency services available 24 hours a day, 7 days a week.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <a
            href={PHONE_HREF}
            className="pulse-ring relative inline-flex items-center gap-4 rounded-full bg-ink px-9 py-5 text-lg font-semibold text-white shadow-2xl shadow-ink/40 transition-transform hover:scale-[1.03]"
          >
            <span className="grid h-11 w-11 place-items-center rounded-full bg-copper text-ink">
              <Phone size={20} />
            </span>
            <span className="text-left leading-tight">
              <span className="block text-[11px] font-medium uppercase tracking-[0.24em] text-copper-2">
                One tap to call
              </span>
              {PHONE}
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
