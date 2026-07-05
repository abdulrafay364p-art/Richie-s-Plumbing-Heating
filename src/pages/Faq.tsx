import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Phone } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import EmergencyBand from "../components/EmergencyBand";
import { FAQS, PHONE, PHONE_HREF } from "../lib/data";

const CATEGORIES = ["All", "Emergency", "Heating", "Leaks", "Water Filters", "Availability", "Pricing"];

export default function Faq() {
  const [category, setCategory] = useState("All");
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const filtered = useMemo(
    () => (category === "All" ? FAQS : FAQS.filter((f) => f.category === category)),
    [category]
  );

  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title="Straight answers to"
        titleAccent="honest questions."
        description="The things people actually ask — about emergencies, heating, leaks, filters, weekends and pricing."
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16 lg:px-8">
          {/* sidebar */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-copper-2">
                Browse by topic
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5 lg:flex-col lg:items-start">
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    onClick={() => {
                      setCategory(c);
                      setOpenIdx(0);
                    }}
                    className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all ${
                      category === c
                        ? "border-copper bg-copper text-ink"
                        : "border-line text-slatex hover:border-copper/40 hover:text-mist"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <div className="mt-10 hidden rounded-3xl border border-copper/25 bg-copper/10 p-7 lg:block">
                <p className="font-display text-xl font-medium text-white">
                  Can't find your answer?
                </p>
                <p className="mt-2 text-sm text-slatex">
                  Just ring — Richie answers the phone himself, 24/7.
                </p>
                <a
                  href={PHONE_HREF}
                  className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-copper px-6 py-3 text-sm font-semibold text-ink transition-all hover:bg-copper-2"
                >
                  <Phone size={15} /> {PHONE}
                </a>
              </div>
            </Reveal>
          </div>

          {/* questions */}
          <div className="space-y-3.5">
            <AnimatePresence mode="popLayout">
              {filtered.map((f, i) => {
                const open = openIdx === i;
                return (
                  <motion.div
                    key={f.q}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, delay: i * 0.04 }}
                    className={`overflow-hidden rounded-3xl border transition-colors ${
                      open ? "border-copper/40 bg-ink-2" : "border-line/60 bg-ink-2/50"
                    }`}
                  >
                    <button
                      onClick={() => setOpenIdx(open ? null : i)}
                      className="flex w-full items-center gap-5 px-6 py-6 text-left sm:px-8"
                      aria-expanded={open}
                    >
                      <span className="flex-1">
                        <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.24em] text-copper-2">
                          {f.category}
                        </span>
                        <span className="font-display text-lg font-medium text-white sm:text-xl">
                          {f.q}
                        </span>
                      </span>
                      <motion.span
                        animate={{ rotate: open ? 45 : 0 }}
                        transition={{ duration: 0.3 }}
                        className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border ${
                          open ? "border-copper bg-copper text-ink" : "border-line text-slatex"
                        }`}
                      >
                        <Plus size={16} />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <p className="border-t border-line/50 px-6 py-6 text-sm leading-relaxed text-slatex sm:px-8">
                            {f.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <EmergencyBand />
    </>
  );
}
