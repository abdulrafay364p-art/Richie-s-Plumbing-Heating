import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X, Droplets } from "lucide-react";
import { PHONE, PHONE_HREF } from "../lib/data";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/reviews", label: "Reviews" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* top strip */}
      <div className="relative z-50 flex items-center justify-center gap-2 bg-copper-deep/90 px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-paper sm:text-xs">
        <span className="hidden h-1.5 w-1.5 animate-pulse rounded-full bg-paper sm:inline-block" />
        Open 24 hours · Emergency callouts across Kilkenny —
        <a href={PHONE_HREF} className="underline underline-offset-2 hover:text-white">
          {PHONE}
        </a>
      </div>

      <header
        className={`sticky top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "border-b border-line/60 bg-ink/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link to="/" className="group flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-copper/40 bg-ink-2 text-copper transition-colors group-hover:bg-copper group-hover:text-ink">
              <Droplets size={19} />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-lg font-semibold text-white">Richie's</span>
              <span className="block text-[10px] uppercase tracking-[0.28em] text-slatex">
                Plumbing &amp; Heating
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `relative text-[13px] font-medium tracking-wide transition-colors ${
                    isActive ? "text-copper-2" : "text-mist/70 hover:text-white"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PHONE_HREF}
              className="hidden items-center gap-2 rounded-full bg-copper px-5 py-2.5 text-[13px] font-semibold text-ink shadow-lg shadow-copper/20 transition-all hover:bg-copper-2 hover:shadow-copper/40 sm:flex"
            >
              <Phone size={15} />
              {PHONE}
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="grid h-10 w-10 place-items-center rounded-xl border border-line text-mist lg:hidden"
              aria-label="Toggle menu"
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden border-b border-line bg-ink-2/95 backdrop-blur-xl lg:hidden"
            >
              <div className="flex flex-col px-6 py-4">
                {LINKS.map((l) => (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `border-b border-line/40 py-3.5 text-sm font-medium last:border-0 ${
                        isActive ? "text-copper-2" : "text-mist/80"
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                ))}
                <a
                  href={PHONE_HREF}
                  className="mt-4 flex items-center justify-center gap-2 rounded-full bg-copper px-5 py-3 text-sm font-semibold text-ink"
                >
                  <Phone size={15} /> Call {PHONE}
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
