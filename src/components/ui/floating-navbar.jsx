import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// Aceternity "Floating Navbar", adapted for HV Consultancy.
// This is now the site's ONLY navbar: a floating pill visible from the very
// top of the page, with logo left, links middle, Contact right, and a
// mobile menu that opens beneath the pill.
//
// Scrolling behaviour (Aceternity original): the pill slides away while you
// scroll DOWN and glides back as soon as you scroll UP. Set
// HIDE_ON_SCROLL_DOWN = false to keep it pinned at all times.
// ---------------------------------------------------------------------------

const HIDE_ON_SCROLL_DOWN = true;

const isActive = (href) =>
  !href.includes("#") && window.location.pathname.replace(/\/+$/, "") === href;

/** "New" badge: hops every few seconds, with a soft amber pulse behind it. */
function Badge({ children }) {
  return (
    <motion.span
      className="relative inline-flex"
      animate={{ y: [0, -5, 0, -2, 0] }}
      transition={{ duration: 0.9, ease: "easeOut", repeat: Infinity, repeatDelay: 2.2 }}
    >
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-amber"
        animate={{ scale: [1, 1.6], opacity: [0.55, 0] }}
        transition={{ duration: 1.4, ease: "easeOut", repeat: Infinity, repeatDelay: 1.7 }}
      />
      <span className="relative rounded-full bg-amber px-1.5 py-px text-[9px] font-mono font-semibold uppercase tracking-wider text-ink shadow-[0_2px_8px_-2px_rgba(232,163,61,0.8)]">
        {children}
      </span>
    </motion.span>
  );
}

function Resources({ items, hovered, setHovered }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => {
        setOpen(true);
        setHovered("resources");
      }}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="relative isolate inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm text-graphite/85 hover:text-graphite transition-colors"
      >
        {hovered === "resources" && (
          <motion.span layoutId="floating-hover" className="absolute inset-0 -z-10 rounded-full bg-paper-2" />
        )}
        Resources
        <ChevronDown size={14} className={cn("transition-transform duration-200", open && "rotate-180")} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.16 }}
            className="absolute left-1/2 -translate-x-1/2 top-full pt-3"
          >
            <div role="menu" className="min-w-44 rounded-2xl border border-rule bg-paper shadow-[0_16px_40px_-16px_rgba(18,16,14,0.25)] p-1.5">
              {items.map((r) => (
                <a
                  key={r.link}
                  href={r.link}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-2 text-sm text-graphite/85 hover:bg-paper-2 hover:text-graphite transition-colors"
                >
                  {r.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export const FloatingNav = ({ navItems, resources = [], logo, brand, contactHref = "/#contact", className }) => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(current > 24);
    if (!HIDE_ON_SCROLL_DOWN || current < 120 || mobileOpen) {
      setVisible(true);
    } else {
      setVisible(current < previous);
    }
  });

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn("fixed top-3 md:top-4 inset-x-0 z-[55] px-3 pointer-events-none", className)}
    >
      <div
        className={cn(
          "pointer-events-auto mx-auto flex w-full max-w-fit items-center gap-1 md:gap-3 rounded-full border bg-paper md:bg-paper/85 md:backdrop-blur-md pl-2.5 pr-1.5 py-1.5 md:pl-3 md:pr-2 md:py-2 transition-shadow duration-500",
          "max-md:max-w-none max-md:justify-between",
          scrolled
            ? "border-rule shadow-[0_14px_40px_-18px_rgba(14,27,43,0.4)]"
            : "border-rule/70 shadow-[0_8px_24px_-16px_rgba(14,27,43,0.25)]"
        )}
      >
        {/* Logo — left */}
        <a href="/" className="flex items-center gap-2 pl-1 pr-2 md:pr-4 shrink-0">
          <img src={logo} alt={brand} className="h-7 w-7" />
          <span className="font-display text-base tracking-tight text-ink md:hidden lg:block">{brand}</span>
        </a>

        <span className="hidden md:block h-5 w-px bg-rule" />

        {/* Links — middle (desktop) */}
        <nav className="hidden md:flex items-center gap-1" onMouseLeave={() => setHovered(null)}>
          {navItems.map((item) => {
            const active = isActive(item.link);
            return (
              <a
                key={item.link}
                href={item.link}
                aria-current={active ? "page" : undefined}
                onMouseEnter={() => setHovered(item.link)}
                className={cn(
                  "relative isolate inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm transition-colors",
                  active ? "text-ink font-semibold" : "text-graphite/85 hover:text-graphite"
                )}
              >
                {active && <span className="absolute inset-0 -z-20 rounded-full bg-amber/20 ring-1 ring-amber/40" />}
                {hovered === item.link && (
                  <motion.span layoutId="floating-hover" className="absolute inset-0 -z-10 rounded-full bg-paper-2" />
                )}
                {item.name}
                {item.badge && <Badge>{item.badge}</Badge>}
              </a>
            );
          })}
          {resources.length > 0 && <Resources items={resources} hovered={hovered} setHovered={setHovered} />}
        </nav>

        {/* Contact — right (desktop) */}
        <a
          href={contactHref}
          className="group relative ml-2 hidden md:inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2 text-sm font-medium text-paper hover:bg-ink-2 transition-colors"
        >
          Contact us
          <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          <span className="absolute inset-x-0 w-1/2 mx-auto -bottom-px bg-gradient-to-r from-transparent via-amber to-transparent h-px" />
        </a>

        {/* Menu toggle (mobile) */}
        <button
          className="md:hidden flex h-9 w-9 items-center justify-center rounded-full bg-ink text-paper"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile menu — floating card beneath the pill */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden pointer-events-auto mt-2 rounded-3xl border border-rule bg-paper shadow-[0_18px_44px_-20px_rgba(14,27,43,0.45)] px-5 py-5 flex flex-col gap-4"
          >
            {navItems.map((item) => {
              const active = isActive(item.link);
              return (
                <a
                  key={item.link}
                  href={item.link}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cn("inline-flex items-center gap-2 text-sm", active ? "text-ink font-semibold" : "text-graphite/90")}
                >
                  {item.name}
                  {item.badge && <Badge>{item.badge}</Badge>}
                </a>
              );
            })}
            {resources.length > 0 && (
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wide text-graphite/70 mb-2">Resources</p>
                <div className="flex flex-col gap-3 pl-3 border-l border-rule">
                  {resources.map((r) => (
                    <a key={r.link} href={r.link} className="text-sm text-graphite/90" onClick={() => setMobileOpen(false)}>
                      {r.name}
                    </a>
                  ))}
                </div>
              </div>
            )}
            <a
              href={contactHref}
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-paper"
            >
              Contact us <ArrowUpRight size={14} />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.div>
  );
};