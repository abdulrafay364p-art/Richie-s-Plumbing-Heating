import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, CircleCheck, Zap, ChevronDown } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import EmergencyBand from "../components/EmergencyBand";
import { SERVICES, PHONE_HREF } from "../lib/data";

export default function Services() {
  const [openId, setOpenId] = useState<string | null>(SERVICES[0].id);

  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Every job,"
        titleAccent="done properly."
        description="From a dripping tap to a full heating repair at midnight — one call covers everything plumbing, heating and water in your home."
      />

      {/* image intro strip */}
      <section className="border-b border-line/50">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-5 py-14 sm:grid-cols-4 lg:px-8">
          {[
            { img: "/images/tools.jpg", label: "Pipe work" },
            { img: "/images/boiler.jpg", label: "Heating" },
            { img: "/images/water-filter.jpg", label: "Filtration" },
            { img: "/images/radiator.jpg", label: "Radiators" },
          ].map((t, i) => (
            <Reveal key={t.label} delay={i * 0.08}>
              <div className="group relative overflow-hidden rounded-2xl">
                <img
                  src={t.img}
                  alt={t.label}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                <p className="absolute bottom-3 left-4 text-xs font-semibold uppercase tracking-[0.2em] text-white">
                  {t.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* accordion service cards */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <div className="space-y-4">
            {SERVICES.map((s, i) => {
              const open = openId === s.id;
              return (
                <Reveal key={s.id} delay={Math.min(i * 0.05, 0.3)}>
                  <div
                    className={`overflow-hidden rounded-3xl border transition-colors duration-300 ${
                      open
                        ? "border-copper/40 bg-gradient-to-br from-ink-2 to-ink-3/60"
                        : "border-line/60 bg-ink-2/50 hover:border-line"
                    }`}
                  >
                    <button
                      onClick={() => setOpenId(open ? null : s.id)}
                      className="flex w-full items-center gap-5 px-6 py-6 text-left sm:px-9 sm:py-7"
                      aria-expanded={open}
                    >
                      <span
                        className={`hidden font-display text-2xl italic sm:block ${
                          open ? "text-copper-2" : "text-line"
                        }`}
                      >
                        {s.index}
                      </span>
                      <span className="flex-1">
                        <span className="flex flex-wrap items-center gap-3">
                          <span className="font-display text-2xl font-medium text-white sm:text-3xl">
                            {s.title}
                          </span>
                          {s.emergency && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-copper/30 bg-copper/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-copper-2">
                              <Zap size={10} /> 24/7 Emergency
                            </span>
                          )}
                        </span>
                        <span className="mt-1.5 block text-sm text-slatex">{s.short}</span>
                      </span>
                      <motion.span
                        animate={{ rotate: open ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border ${
                          open ? "border-copper bg-copper text-ink" : "border-line text-slatex"
                        }`}
                      >
                        <ChevronDown size={17} />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <div className="grid gap-8 border-t border-line/50 px-6 py-8 sm:px-9 lg:grid-cols-[1.2fr_1fr]">
                            <div>
                              <p className="text-sm leading-relaxed text-mist/85">
                                {s.description}
                              </p>
                              <a
                                href={PHONE_HREF}
                                className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-copper px-6 py-3 text-sm font-semibold text-ink shadow-lg shadow-copper/20 transition-all hover:bg-copper-2"
                              >
                                <Phone size={15} /> Call about {s.title.toLowerCase()}
                              </a>
                            </div>
                            <div className="rounded-2xl border border-line/50 bg-ink/60 p-6">
                              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-copper-2">
                                What you get
                              </p>
                              <ul className="mt-4 space-y-3">
                                {s.benefits.map((b) => (
                                  <li key={b} className="flex items-start gap-2.5 text-sm text-mist">
                                    <CircleCheck size={16} className="mt-0.5 shrink-0 text-copper" />
                                    {b}
                                  </li>
                                ))}
                              </ul>
                              {s.emergency && (
                                <p className="mt-5 flex items-center gap-2 rounded-xl bg-copper/10 px-4 py-2.5 text-xs font-medium text-copper-2">
                                  <Zap size={13} /> Available for emergency callouts, day or night
                                </p>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <EmergencyBand />
    </>
  );
}
