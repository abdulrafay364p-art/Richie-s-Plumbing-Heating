import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Phone,
  Zap,
  ArrowRight,
  ShieldCheck,
  Clock,
  MapPin,
  Wrench,
  Star,
  Droplets,
  Flame,
  Filter,
  CircleCheck,
} from "lucide-react";
import WaterLines from "../components/WaterLines";
import Reveal from "../components/Reveal";
import Counter from "../components/Counter";
import EmergencyBand from "../components/EmergencyBand";
import Stars from "../components/Stars";
import { PHONE, PHONE_HREF, SERVICES, GOOGLE_REVIEWS, WHY_CHOOSE_US } from "../lib/data";

const heroStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const heroItem = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Home() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden">
        <WaterLines />
        <div
          className="pointer-events-none absolute -right-40 top-10 h-[560px] w-[560px] rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, #C6784A 0%, transparent 65%)" }}
        />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-5 pb-24 pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-10 lg:px-8 lg:pb-32 lg:pt-24">
          <motion.div variants={heroStagger} initial="hidden" animate="show">
            <motion.div
              variants={heroItem}
              className="inline-flex items-center gap-2.5 rounded-full border border-copper/30 bg-copper/10 px-4 py-2 text-xs font-medium text-copper-2"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-copper opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-copper-2" />
              </span>
              Available right now · Kilkenny &amp; surrounding areas
            </motion.div>

            <motion.h1
              variants={heroItem}
              className="mt-7 font-display text-[2.9rem] font-semibold leading-[1.02] text-white sm:text-6xl lg:text-[4.6rem]"
            >
              Reliable Plumbing.
              <span className="block italic text-copper-2">Honest Service.</span>
              <span className="block">Available 24/7.</span>
            </motion.h1>

            <motion.p
              variants={heroItem}
              className="mt-7 max-w-lg text-base leading-relaxed text-slatex sm:text-lg"
            >
              Professional plumbing, heating, emergency repairs, water filtration and maintenance
              across Kilkenny and surrounding areas.
            </motion.p>

            <motion.div variants={heroItem} className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={PHONE_HREF}
                className="group inline-flex items-center gap-3 rounded-full bg-copper px-8 py-4 text-sm font-semibold text-ink shadow-xl shadow-copper/25 transition-all hover:bg-copper-2 hover:shadow-copper/40"
              >
                <Phone size={17} className="transition-transform group-hover:rotate-12" />
                Call Now
              </a>
              <a
                href={PHONE_HREF}
                className="group inline-flex items-center gap-3 rounded-full border border-line bg-ink-2/60 px-8 py-4 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-copper/50 hover:text-copper-2"
              >
                <Zap size={17} className="text-copper-2" />
                Emergency Service
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </a>
            </motion.div>

            <motion.div
              variants={heroItem}
              className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-xs text-slatex"
            >
              <span className="flex items-center gap-2">
                <ShieldCheck size={15} className="text-copper" /> Fully insured
              </span>
              <span className="flex items-center gap-2">
                <Clock size={15} className="text-copper" /> Open 24 hours, 7 days
              </span>
              <span className="flex items-center gap-2">
                <Star size={15} className="fill-copper text-copper" /> 5.0 on Google
              </span>
            </motion.div>
          </motion.div>

          {/* hero visual composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] rounded-tr-[6rem] border border-line/60">
                <img
                  src="/images/hero-plumber.jpg"
                  alt="Professional plumber installing copper pipe fittings"
                  className="aspect-[4/5] w-full object-cover sm:aspect-[5/5]"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              </div>

              {/* floating rating card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.7 }}
                className="absolute -left-4 bottom-8 rounded-2xl border border-line/70 bg-ink-2/90 p-4 shadow-2xl backdrop-blur-xl sm:-left-10"
              >
                <Stars rating={5} />
                <p className="mt-1.5 font-display text-2xl font-semibold text-white">5.0</p>
                <p className="text-[11px] text-slatex">Google rating · every review 5 stars</p>
              </motion.div>

              {/* floating response card */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.7 }}
                className="absolute -right-2 top-8 flex items-center gap-3 rounded-2xl border border-copper/40 bg-copper/15 p-4 shadow-2xl backdrop-blur-xl sm:-right-6"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-copper text-ink">
                  <Zap size={17} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">~20 min response</p>
                  <p className="text-[11px] text-copper-2">for local emergencies</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* stats bar */}
        <div className="relative border-y border-line/50 bg-ink-2/60 backdrop-blur">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-line/50 lg:grid-cols-4">
            {[
              { value: 24, suffix: "/7", label: "Emergency availability" },
              { value: 20, suffix: " min", label: "Typical emergency response" },
              { value: 15, suffix: "+ yrs", label: "Hands-on experience" },
              { value: 1200, suffix: "+", label: "Happy customers served" },
            ].map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} className="px-6 py-8 text-center lg:py-10">
                <p className="font-display text-3xl font-semibold text-copper-2 lg:text-4xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-1.5 text-[11px] uppercase tracking-[0.18em] text-slatex">
                  {s.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ INTRO SPLIT ============ */}
      <section className="relative overflow-hidden py-24 lg:py-36">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <Reveal>
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] rounded-bl-[6rem] border border-line/50">
                <img
                  src="/images/copper-pipes.jpg"
                  alt="Copper piping detail"
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -right-4 hidden rounded-2xl border border-line/70 bg-ink-2 px-6 py-5 shadow-2xl sm:block lg:-right-8">
                <p className="font-display text-lg italic text-copper-2">"Fixed right,</p>
                <p className="font-display text-lg italic text-white">the first time."</p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-copper-2">
                <span className="h-px w-10 bg-copper" /> Your local plumber
              </p>
              <h2 className="mt-6 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
                One trusted plumber for{" "}
                <span className="italic text-copper-2">everything water &amp; heat</span> in your
                home.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-base leading-relaxed text-slatex">
                Richie has spent years working in Kilkenny homes — from centuries-old stone
                cottages with temperamental pipework to brand-new builds. When you call, you speak
                directly to the person who'll be doing the work. No call centres, no
                subcontractors, no runaround.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <ul className="mt-8 space-y-4">
                {[
                  "Direct line to Richie — the plumber who actually shows up",
                  "Transparent pricing agreed before any work begins",
                  "Weekend and late-night callouts treated like any other job",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-mist">
                    <CircleCheck size={18} className="mt-0.5 shrink-0 text-copper" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.26}>
              <Link
                to="/about"
                className="group mt-10 inline-flex items-center gap-2 text-sm font-semibold text-copper-2"
              >
                Meet Richie
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1.5" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ SERVICES PREVIEW — editorial list ============ */}
      <section className="relative border-t border-line/50 bg-ink-2/40 py-24 lg:py-36">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-copper-2">
                <span className="h-px w-10 bg-copper" /> What we do
              </p>
              <h2 className="mt-6 max-w-xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
                From midnight emergencies to{" "}
                <span className="italic text-copper-2">planned upgrades</span>.
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <Link
                to="/services"
                className="group inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-semibold text-mist transition-colors hover:border-copper/50 hover:text-copper-2"
              >
                All services
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-16 divide-y divide-line/50 border-y border-line/50">
            {SERVICES.slice(0, 5).map((s, i) => (
              <Reveal key={s.id} delay={i * 0.05}>
                <Link
                  to="/services"
                  className="group grid items-center gap-3 py-7 transition-colors sm:grid-cols-[64px_1fr_auto] sm:gap-8"
                >
                  <span className="font-display text-xl italic text-line transition-colors group-hover:text-copper">
                    {s.index}
                  </span>
                  <span>
                    <span className="font-display text-2xl font-medium text-white transition-colors group-hover:text-copper-2 sm:text-3xl">
                      {s.title}
                    </span>
                    <span className="mt-1 block text-sm text-slatex">{s.short}</span>
                  </span>
                  <span className="hidden items-center gap-3 sm:flex">
                    {s.emergency && (
                      <span className="rounded-full border border-copper/30 bg-copper/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-copper-2">
                        24/7
                      </span>
                    )}
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-line text-slatex transition-all group-hover:border-copper group-hover:bg-copper group-hover:text-ink">
                      <ArrowRight size={16} />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WHY CHOOSE US — asymmetric ============ */}
      <section className="relative overflow-hidden py-24 lg:py-36">
        <WaterLines className="opacity-20" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <Reveal>
                <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-copper-2">
                  <span className="h-px w-10 bg-copper" /> Why choose us
                </p>
                <h2 className="mt-6 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
                  The plumber your neighbours{" "}
                  <span className="italic text-copper-2">already recommend</span>.
                </h2>
                <p className="mt-6 text-base leading-relaxed text-slatex">
                  Every five-star review says the same things: he came when he said he would, he
                  explained everything, and he left the place spotless. That's not luck — it's how
                  the job should be done.
                </p>
                <a
                  href={PHONE_HREF}
                  className="mt-9 inline-flex items-center gap-3 rounded-full bg-copper px-7 py-3.5 text-sm font-semibold text-ink shadow-lg shadow-copper/20 transition-all hover:bg-copper-2"
                >
                  <Phone size={16} /> {PHONE}
                </a>
              </Reveal>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {WHY_CHOOSE_US.map((w, i) => {
                const icons = [Zap, Clock, MapPin, Wrench, ShieldCheck, CircleCheck, Star];
                const Icon = icons[i % icons.length];
                return (
                  <Reveal key={w.title} delay={i * 0.06} className={i === 0 ? "sm:col-span-2" : ""}>
                    <div
                      className={`group h-full rounded-3xl border border-line/60 bg-ink-2/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-copper/40 ${
                        i === 0 ? "bg-gradient-to-br from-copper/15 to-ink-2/70" : ""
                      }`}
                    >
                      <span className="grid h-11 w-11 place-items-center rounded-2xl border border-copper/30 bg-copper/10 text-copper-2 transition-colors group-hover:bg-copper group-hover:text-ink">
                        <Icon size={19} />
                      </span>
                      <h3 className="mt-5 font-display text-xl font-medium text-white">{w.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slatex">{w.text}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIAL MARQUEE ============ */}
      <section className="relative overflow-hidden border-y border-line/50 bg-ink-2/40 py-20 lg:py-28">
        <Reveal className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col items-center gap-3 text-center">
            <Stars rating={5} size={18} />
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Rated <span className="italic text-copper-2">5.0</span> by Kilkenny homeowners
            </h2>
          </div>
        </Reveal>

        <div className="relative mt-14 overflow-hidden" aria-hidden="true">
          <div className="absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
          <div className="absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
          <div className="marquee-track flex w-max gap-6">
            {[...GOOGLE_REVIEWS, ...GOOGLE_REVIEWS].map((r, i) => (
              <figure
                key={i}
                className="w-[320px] shrink-0 rounded-3xl border border-line/60 bg-ink p-7 sm:w-[400px]"
              >
                <Stars rating={r.rating} />
                <blockquote className="mt-4 text-sm leading-relaxed text-mist/85">
                  “{r.text}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-copper/15 font-display text-sm font-semibold text-copper-2">
                    {r.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-white">{r.name}</span>
                    <span className="block text-[11px] text-slatex">Google Review</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <Reveal className="mt-12 text-center">
          <Link
            to="/reviews"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-copper-2"
          >
            Read all reviews
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </section>

      {/* ============ CAPABILITIES STRIP ============ */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Flame,
                img: "/images/boiler.jpg",
                title: "Heating & Boilers",
                text: "Repairs, servicing and maintenance that keep Irish homes warm all winter.",
              },
              {
                icon: Droplets,
                img: "/images/bathroom.jpg",
                title: "Bathrooms & Plumbing",
                text: "Clean, precise plumbing work in kitchens and bathrooms — old and new.",
              },
              {
                icon: Filter,
                img: "/images/water-filter.jpg",
                title: "Water Filtration",
                text: "Well and mains filtration systems installed and serviced across rural Kilkenny.",
              },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 0.1}>
                <Link to="/services" className="group relative block overflow-hidden rounded-3xl">
                  <img
                    src={c.img}
                    alt={c.title}
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-7">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-copper text-ink">
                      <c.icon size={19} />
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-medium text-white">{c.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-mist/75">{c.text}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <EmergencyBand />
    </>
  );
}
