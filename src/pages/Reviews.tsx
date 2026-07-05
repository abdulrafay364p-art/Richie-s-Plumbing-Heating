import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, PenLine, X, Send, CheckCircle2, Star } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import Stars from "../components/Stars";
import EmergencyBand from "../components/EmergencyBand";
import { GOOGLE_REVIEWS, GOOGLE_REVIEW_URL } from "../lib/data";
import { loadWebsiteReviews, saveWebsiteReview, type WebsiteReview } from "../lib/reviews";

export default function Reviews() {
  const [websiteReviews, setWebsiteReviews] = useState<WebsiteReview[]>(() => loadWebsiteReviews());
  const [formOpen, setFormOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", rating: 5, text: "" });

  const allReviews = useMemo(
    () => [...websiteReviews, ...GOOGLE_REVIEWS],
    [websiteReviews]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.text.trim()) return;
    const review: WebsiteReview = {
      name: form.name.trim(),
      email: form.email.trim(),
      rating: form.rating,
      text: form.text.trim(),
      source: "website",
      date: new Date().toLocaleDateString("en-IE", { day: "numeric", month: "short", year: "numeric" }),
    };
    setWebsiteReviews(saveWebsiteReview(review));
    setSubmitted(true);
    setForm({ name: "", email: "", rating: 5, text: "" });
    setTimeout(() => {
      setSubmitted(false);
      setFormOpen(false);
    }, 2200);
  };

  return (
    <>
      <PageHeader
        eyebrow="Reviews"
        title="Five stars,"
        titleAccent="every time."
        description="Real reviews from real Kilkenny homeowners. No cherry-picking needed — every Google review is five stars."
      />

      {/* rating summary + actions */}
      <section className="border-b border-line/50 bg-ink-2/40">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-5 py-14 lg:flex-row lg:px-8">
          <Reveal>
            <div className="flex items-center gap-6">
              <p className="font-display text-7xl font-semibold text-copper-2">5.0</p>
              <div>
                <Stars rating={5} size={20} />
                <p className="mt-2 text-sm text-slatex">
                  Overall Google Rating · {allReviews.length} reviews
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-copper px-7 py-3.5 text-sm font-semibold text-ink shadow-lg shadow-copper/20 transition-all hover:bg-copper-2"
              >
                <ExternalLink size={15} /> Leave a Google Review
              </a>
              <button
                onClick={() => setFormOpen(true)}
                className="inline-flex items-center gap-2.5 rounded-full border border-line px-7 py-3.5 text-sm font-semibold text-mist transition-colors hover:border-copper/50 hover:text-copper-2"
              >
                <PenLine size={15} /> Send Website Review
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* reviews masonry-ish grid */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
            {allReviews.map((r, i) => (
              <Reveal key={`${r.name}-${i}`} delay={Math.min(i * 0.06, 0.4)}>
                <figure className="break-inside-avoid rounded-3xl border border-line/60 bg-ink-2/60 p-8 transition-colors hover:border-copper/30">
                  <div className="flex items-center justify-between">
                    <Stars rating={r.rating} />
                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-widest ${
                        r.source === "google"
                          ? "bg-copper/10 text-copper-2"
                          : "bg-line/50 text-slatex"
                      }`}
                    >
                      {r.source === "google" ? "Google" : "Website"}
                    </span>
                  </div>
                  <blockquote className="mt-5 font-display text-lg leading-relaxed text-mist/90">
                    “{r.text}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-copper/15 font-display text-base font-semibold text-copper-2">
                      {r.name.charAt(0)}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-white">{r.name}</span>
                      <span className="block text-[11px] text-slatex">
                        {r.date ? r.date : "Verified customer"}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* review form modal */}
      <AnimatePresence>
        {formOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 grid place-items-center bg-ink/80 p-4 backdrop-blur-sm"
            onClick={() => setFormOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-lg rounded-3xl border border-line bg-ink-2 p-8 shadow-2xl sm:p-10"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setFormOpen(false)}
                className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-line text-slatex transition-colors hover:border-copper hover:text-copper-2"
                aria-label="Close"
              >
                <X size={16} />
              </button>

              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 size={52} className="mx-auto text-copper-2" />
                  <h3 className="mt-5 font-display text-2xl font-semibold text-white">
                    Thank you!
                  </h3>
                  <p className="mt-2 text-sm text-slatex">
                    Your review has been added to the website.
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="font-display text-2xl font-semibold text-white">
                    Share your experience
                  </h3>
                  <p className="mt-2 text-sm text-slatex">
                    Your review will appear on this page right away.
                  </p>
                  <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="block">
                        <span className="text-xs font-semibold uppercase tracking-wider text-slatex">
                          Name *
                        </span>
                        <input
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="mt-2 w-full rounded-xl border border-line bg-ink px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slatex/50 focus:border-copper"
                          placeholder="Your name"
                        />
                      </label>
                      <label className="block">
                        <span className="text-xs font-semibold uppercase tracking-wider text-slatex">
                          Email
                        </span>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="mt-2 w-full rounded-xl border border-line bg-ink px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slatex/50 focus:border-copper"
                          placeholder="you@example.com"
                        />
                      </label>
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-slatex">
                        Rating
                      </span>
                      <div className="mt-2 flex gap-1.5">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <button
                            key={n}
                            type="button"
                            onClick={() => setForm({ ...form, rating: n })}
                            className="transition-transform hover:scale-110"
                            aria-label={`${n} stars`}
                          >
                            <Star
                              size={26}
                              className={
                                n <= form.rating
                                  ? "fill-copper-2 text-copper-2"
                                  : "fill-transparent text-line"
                              }
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                    <label className="block">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slatex">
                        Review *
                      </span>
                      <textarea
                        required
                        rows={4}
                        value={form.text}
                        onChange={(e) => setForm({ ...form, text: e.target.value })}
                        className="mt-2 w-full resize-none rounded-xl border border-line bg-ink px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slatex/50 focus:border-copper"
                        placeholder="Tell us about the job…"
                      />
                    </label>
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-copper px-7 py-3.5 text-sm font-semibold text-ink shadow-lg shadow-copper/20 transition-all hover:bg-copper-2"
                    >
                      <Send size={15} /> Submit Review
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <EmergencyBand />
    </>
  );
}
