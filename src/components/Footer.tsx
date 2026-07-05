import { Link } from "react-router-dom";
import { Phone, Clock, MapPin, Facebook, Instagram, Star, Droplets, ArrowUpRight } from "lucide-react";
import { PHONE, PHONE_HREF, ADDRESS_LINES, GOOGLE_REVIEW_URL } from "../lib/data";

export default function Footer() {
  return (
    <footer className="relative border-t border-line/60 bg-ink-2">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-copper/40 bg-ink text-copper">
                <Droplets size={19} />
              </span>
              <span className="leading-tight">
                <span className="block font-display text-lg font-semibold text-white">Richie's</span>
                <span className="block text-[10px] uppercase tracking-[0.28em] text-slatex">
                  Plumbing &amp; Heating
                </span>
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slatex">
              Reliable plumbing, heating and emergency repairs across Kilkenny and surrounding
              areas. Honest work, done properly, day or night.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="grid h-9 w-9 place-items-center rounded-full border border-line text-slatex transition-colors hover:border-copper hover:text-copper-2"
              >
                <Facebook size={15} />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="grid h-9 w-9 place-items-center rounded-full border border-line text-slatex transition-colors hover:border-copper hover:text-copper-2"
              >
                <Instagram size={15} />
              </a>
              <a
                href={GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Google Reviews"
                className="grid h-9 w-9 place-items-center rounded-full border border-line text-slatex transition-colors hover:border-copper hover:text-copper-2"
              >
                <Star size={15} />
              </a>
            </div>
          </div>

          {/* quick links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-copper-2">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { to: "/", label: "Home" },
                { to: "/about", label: "About Richie" },
                { to: "/services", label: "Services" },
                { to: "/reviews", label: "Reviews" },
                { to: "/faq", label: "FAQ" },
                { to: "/contact", label: "Contact & Service Area" },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="group inline-flex items-center gap-1.5 text-slatex transition-colors hover:text-white"
                  >
                    {l.label}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-copper-2">
              Emergency Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-slatex">
              <li className="flex items-start gap-3">
                <Phone size={16} className="mt-0.5 shrink-0 text-copper" />
                <a href={PHONE_HREF} className="font-medium text-mist hover:text-copper-2">
                  {PHONE}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-copper" />
                <address className="not-italic leading-relaxed">
                  {ADDRESS_LINES.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </li>
            </ul>
          </div>

          {/* hours & rating */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-copper-2">
              Business Hours
            </h3>
            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-line bg-ink px-4 py-3.5">
              <Clock size={18} className="text-copper" />
              <div>
                <p className="text-sm font-semibold text-white">Open 24 Hours</p>
                <p className="text-xs text-slatex">7 days a week, all year round</p>
              </div>
            </div>
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex items-center gap-3 rounded-2xl border border-copper/30 bg-copper/10 px-4 py-3.5 transition-colors hover:bg-copper/20"
            >
              <span className="font-display text-2xl font-semibold text-copper-2">5.0</span>
              <div>
                <p className="text-sm text-copper-2">★★★★★</p>
                <p className="text-xs text-slatex">Google Rating</p>
              </div>
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line/50 pt-8 text-xs text-slatex/70 sm:flex-row">
          <p>© {new Date().getFullYear()} Richie's Plumbing &amp; Heating · Kilkenny, Ireland</p>
          <p>Fully insured · 24/7 Emergency Plumbing · R95 YX43</p>
        </div>
      </div>
    </footer>
  );
}
