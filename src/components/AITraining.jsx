import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Handshake, Target, Layers, Scale, Presentation, ChartColumn } from "lucide-react";
import Eyebrow from "../components/Eyebrow";
import Reveal from "../components/Reveal";

// ---------------------------------------------------------------------------
// AI Training — standalone page at /ai-training
// Same palette, type and components as the home page, in its own layout.
// ---------------------------------------------------------------------------

const ease = [0.22, 1, 0.36, 1];

/* ======================================================================== */
/* Content                                                                  */
/* ======================================================================== */

const DELIVERABLES = [
  {
    n: "01",
    title: "Case framing",
    body: "Realistic, self-contained scenarios that mirror a live mandate — with the context, data and instructions a model needs to solve them.",
    points: ["Company & deal context", "Clear task prompts", "Data packs & assumptions"],
  },
  {
    n: "02",
    title: "Financial models",
    body: "Fully linked Excel models built to banking standards — formula-driven, traceable and easy to audit. The gold-standard answer for every task.",
    points: ["DCF & WACC", "LBO & returns analysis", "Trading comps & precedents"],
  },
  {
    n: "03",
    title: "Pitch decks",
    body: "Client-ready slides that turn the analysis into a clear equity story and a confident recommendation.",
    points: ["Situation overview", "Valuation summary & football field", "Process & next steps"],
  },
  {
    n: "04",
    title: "Rubrics & evaluation",
    body: "Structured, weighted rubrics that make model outputs objectively gradable — capturing the judgement a senior banker applies in review.",
    points: ["Weighted criteria", "Reference answers", "Grading & feedback"],
  },
];

const WORKFLOWS = [
  {
    title: "Sell-side M&A",
    icon: Handshake,
    body: "Information memoranda, valuation perspectives, buyer universes and process materials.",
    tags: ["CIM", "Buyer universe", "Process letters"],
  },
  {
    title: "Buy-side & acquisitions",
    icon: Target,
    body: "Target screening, investment theses, accretion / dilution and offer analysis.",
    tags: ["Screening", "Accretion / dilution", "Offer value"],
  },
  {
    title: "Leveraged buyouts",
    icon: Layers,
    body: "Sponsor-style LBO models, debt structuring, returns and sensitivity analysis.",
    tags: ["Debt schedule", "IRR & MoM", "Sensitivities"],
  },
  {
    title: "Valuation",
    icon: Scale,
    body: "DCF, trading comparables and precedent transactions, brought together in a football field.",
    tags: ["DCF", "Comps", "Precedents"],
  },
  {
    title: "Pitch materials",
    icon: Presentation,
    body: "Pitch books, company profiles, market overviews and share price performance analysis.",
    tags: ["Pitch books", "Profiles", "Market maps"],
  },
  {
    title: "Financial analysis",
    icon: ChartColumn,
    body: "Three-statement models, quality of earnings perspectives and sector benchmarking.",
    tags: ["3-statement", "QoE", "Benchmarking"],
  },
];

const STEPS = [
  { title: "Frame the case", body: "We define the scenario, the deliverable and the data a model must work with.", out: "Case brief & data pack" },
  { title: "Build the model", body: "We build the reference Excel model — the gold-standard answer.", out: "Reference Excel model" },
  { title: "Design the deck", body: "We turn the analysis into a polished, client-ready pitch deck.", out: "Client-ready pitch deck" },
  { title: "Write the rubric", body: "We set weighted criteria and grade outputs against the reference.", out: "Rubric & graded outputs" },
];

const WHY = [
  {
    k: "Practitioners",
    title: "Real deal experience",
    body: "Founded by two Chartered Accountants and CFA candidates with hands-on exposure to sell-side processes, LBO and DCF valuation.",
  },
  {
    k: "Quality",
    title: "Reviewed before it ships",
    body: "Every task is reviewed before delivery, with two revision rounds included as standard.",
  },
  {
    k: "Engagement",
    title: "Flexible by design",
    body: "Fixed fee per deliverable, a discounted pilot for new clients, white-label delivery and NDAs where required.",
  },
];

const TERMS = ["DCF", "LBO", "WACC", "Trading comps", "Precedents", "CIM", "Football field", "IRR & MoM", "Accretion / dilution", "Rubrics"];

/* ======================================================================== */
/* Hero — light page header over a misty skyline video                     */
/* ======================================================================== */

const TITLE = [
  { text: "AI", italic: false },
  { text: "training", italic: false },
  { text: "for", italic: false },
  { text: "investment", italic: true },
  { text: "banking.", italic: false },
];

// Same word-by-word flip as the home page headline, so the two pages connect.
function TitleWord({ word, index }) {
  return (
    <span className="inline-block overflow-hidden pb-2 -mb-2" style={{ perspective: 400 }}>
      <motion.span
        className={`inline-block ${word.italic ? "italic text-amber-2 font-normal" : ""}`}
        initial={{ y: "100%", rotateX: 45, opacity: 0 }}
        animate={{ y: "0%", rotateX: 0, opacity: 1 }}
        transition={{ duration: 0.75, delay: 0.25 + index * 0.09, ease }}
        style={{ transformOrigin: "bottom" }}
      >
        {word.text}
      </motion.span>
    </span>
  );
}

/** True on tablet/desktop widths (>= 768px). Updates on resize. */
function useIsDesktop() {
  const query = "(min-width: 768px)";
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : true
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = (e) => setIsDesktop(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return isDesktop;
}

function Hero() {
  const isDesktop = useIsDesktop();

  return (
    <section id="top" className="relative bg-paper text-graphite overflow-hidden">
      {/* background video — desktop/tablet only. On phones it isn't rendered
          at all, so it never downloads; a soft amber glow is used instead. */}
      {isDesktop ? (
        <>
          <motion.video
            aria-hidden="true"
            className="absolute inset-y-0 right-0 h-full w-[85%] object-cover"
            src="/media/ai-training-hero.mp4"
            poster="/media/ai-training-hero.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
          />
          {/* solid paper on the left, fading out across the middle */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-paper from-25% via-paper/75 via-50% to-transparent to-75%"
          />
        </>
      ) : (
        <motion.div
          aria-hidden="true"
          className="absolute -right-32 -top-24 h-[26rem] w-[26rem] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(232,163,61,0.22), transparent 65%)" }}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease }}
        />
      )}
      {/* soft lift + bottom fade into the next (white) section */}
      <div aria-hidden="true" className="absolute inset-0 bg-paper/15" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-paper to-transparent" />

      <div className="relative max-w-content mx-auto px-6 md:px-10 min-h-[60vh] md:min-h-[66vh] flex items-center pt-28 md:pt-32 pb-16 md:pb-20">
        <div className="max-w-2xl">
          <h1 className="font-display font-bold text-[2.6rem] leading-[1.06] md:text-7xl md:leading-[1.02] tracking-tight text-ink">
            {TITLE.map((w, i) => (
              <span key={w.text}>
                <TitleWord word={w} index={i} />{" "}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.9, ease }}
            className="mt-6 text-graphite text-base md:text-lg leading-relaxed max-w-xl font-medium"
          >
            We help AI teams train and evaluate models on real sell-side, buy-side and
            valuation work — framing the case, building the model, designing the pitch deck
            and writing the rubric.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.15, ease }}
            className="mt-9 flex flex-wrap items-center gap-6"
          >
            <motion.a
              href="/#contact"
              whileHover={{ scale: 1.035, boxShadow: "0 10px 30px -8px rgba(212,163,74,0.55)" }}
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-full bg-amber px-6 text-sm font-medium text-ink"
            >
              <span className="relative z-10">Discuss a pilot task</span>
              <ArrowUpRight size={16} className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                initial={{ x: "-120%" }}
                whileHover={{ x: "120%" }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
              />
            </motion.a>
            <a
              href="#deliverables"
              className="group relative inline-flex items-center gap-1.5 text-sm font-semibold text-ink"
            >
              See what we deliver
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-ink/60 transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          </motion.div>
        </div>
      </div>

    </section>
  );
}

/* ======================================================================== */
/* Deliverables — sticky counter that flips as you scroll the cards         */
/* ======================================================================== */

function DeliverableCard({ d, index, active, onActive }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <motion.article
      ref={ref}
      // Orbit entrance: the card rotates around a pivot far to its left,
      // so it sweeps in along a curved arc rather than sliding straight up.
      initial={{ opacity: 0, rotate: 14, x: 40 }}
      whileInView={{ opacity: 1, rotate: 0, x: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1, ease }}
      style={{ transformOrigin: "-70% 50%" }}
      className="relative"
    >
      <motion.div
        animate={{ opacity: active ? 1 : 0.55, scale: active ? 1 : 0.98 }}
        transition={{ duration: 0.5, ease }}
        className={`relative rounded-2xl border bg-paper p-6 md:p-8 overflow-hidden transition-shadow duration-500 ${
          active ? "border-graphite/20 shadow-[0_18px_44px_-20px_rgba(15,26,40,0.35)]" : "border-rule"
        }`}
      >
        <motion.span
          aria-hidden="true"
          className="absolute left-0 top-0 h-full w-1 bg-amber origin-top"
          animate={{ scaleY: active ? 1 : 0 }}
          transition={{ duration: 0.6, ease }}
        />
        <div className="flex items-baseline gap-4 mb-3">
          <span className="font-mono text-xs text-amber-2">{d.n}</span>
          <h3 className="font-display font-bold text-2xl md:text-3xl text-graphite leading-tight">{d.title}</h3>
        </div>
        <p className="text-graphite/90 leading-relaxed max-w-xl">{d.body}</p>
        <div className="flex flex-wrap gap-1.5 mt-5">
          {d.points.map((p, i) => (
            <motion.span
              key={p}
              initial={{ opacity: 0, scale: 0.6, rotate: -12 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: 0.55 + i * 0.1, type: "spring", stiffness: 320, damping: 20 }}
              style={{ transformOrigin: "left bottom" }}
              className="text-xs px-2.5 py-1 rounded-full border border-rule text-graphite font-semibold bg-white"
            >
              {p}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </motion.article>
  );
}

function Deliverables() {
  const [active, setActive] = useState(0);
  const onActive = useCallback((i) => setActive(i), []);
  const current = DELIVERABLES[active];

  return (
    <section id="deliverables" className="bg-paper-2 border-t border-rule overflow-x-clip">
      <div className="max-w-content mx-auto px-6 md:px-10 pt-14 md:pt-16 pb-12 md:pb-16 grid md:grid-cols-[0.85fr_1.15fr] gap-10 md:gap-16">
        <div className="md:sticky md:top-28 self-start">
          <Reveal>
            <Eyebrow>What we deliver</Eyebrow>
            <h2 className="font-display font-bold text-3xl md:text-5xl leading-[1.05] mt-4 mb-4">
              Four components of a complete training task.
            </h2>
            <p className="text-graphite/90 leading-relaxed max-w-md">
              Every task mirrors a real mandate — the same inputs, outputs and quality bar an
              analyst works to on a live deal.
            </p>
          </Reveal>

          {/* flip counter */}
          <div className="hidden md:flex items-end gap-5 mt-8">
            <div className="relative h-[7rem] w-[8.5rem] overflow-hidden font-display text-[7rem] leading-none text-ink">
              <AnimatePresence initial={false}>
                <motion.span
                  key={active}
                  className="absolute inset-0"
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.55, ease }}
                >
                  {current.n}
                </motion.span>
              </AnimatePresence>
            </div>
            <div className="pb-3">
              <span className="block font-mono text-xs text-graphite/60">/ 04</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={active}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="block text-sm font-semibold text-graphite"
                >
                  {current.title}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
          <div className="hidden md:flex gap-1.5 mt-5 max-w-[16rem]">
            {DELIVERABLES.map((d, i) => (
              <span key={d.n} className="relative h-1 flex-1 rounded-full bg-rule overflow-hidden">
                <motion.span
                  className="absolute inset-0 bg-amber origin-left"
                  animate={{ scaleX: i <= active ? 1 : 0 }}
                  transition={{ duration: 0.5, ease }}
                />
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-6 md:space-y-8 md:pb-[6vh]">
          {DELIVERABLES.map((d, i) => (
            <DeliverableCard key={d.n} d={d} index={i} active={active === i} onActive={onActive} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ======================================================================== */
/* Workflows — rows that sweep open on hover                                */
/* ======================================================================== */

function Workflows() {
  return (
    <section className="bg-ink text-paper">
      <div className="max-w-content mx-auto px-6 md:px-10 pt-8 md:pt-10 pb-12 md:pb-16">
        <Reveal className="mb-8">
          <Eyebrow dark>Workflows covered</Eyebrow>
          <h2 className="font-display text-3xl md:text-5xl max-w-2xl mt-4 mb-3">
            Across the investment banking value chain.
          </h2>
          <p className="text-paper/80 max-w-2xl leading-relaxed">
            From sell-side processes to buy-side diligence, we cover the work AI models are
            increasingly asked to support.
          </p>
        </Reveal>

        <ul className="border-t border-rule-dark">
          {WORKFLOWS.map((w, i) => (
            <motion.li
              key={w.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.06, ease }}
              className="group relative ledger-row-dark"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-left scale-x-0 bg-ink-2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />
              <span
                aria-hidden="true"
                className="absolute left-0 -bottom-px h-px w-full origin-left scale-x-0 bg-amber transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />
              <div className="relative grid grid-cols-[2.25rem_1fr] md:grid-cols-[3.5rem_1fr_1.15fr_auto] gap-x-4 gap-y-2 items-baseline py-5 md:py-6 md:px-4">
                <span className="font-mono text-xs text-paper/60 group-hover:text-amber transition-colors">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-2xl md:text-[2rem] leading-tight transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:translate-x-2">
                  {w.title}
                </h3>
                <div className="col-start-2 md:col-start-auto">
                  <p className="text-paper/75 text-sm leading-relaxed group-hover:text-paper transition-colors">{w.body}</p>
                  <p className="mt-2 flex flex-wrap gap-x-3 font-mono text-[10px] uppercase tracking-wider text-amber/75">
                    {w.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="hidden md:flex self-center h-11 w-11 items-center justify-center rounded-full border border-rule-dark text-paper/55 transition-colors duration-500 group-hover:border-amber/70 group-hover:text-amber"
                >
                  <w.icon size={18} strokeWidth={1.6} />
                </span>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ======================================================================== */
/* Process — a line that draws itself as you scroll                         */
/* ======================================================================== */

function StepNode({ progress, index, total, step }) {
  const start = index / total;
  const fill = useTransform(progress, [start, start + 0.06], [0, 1]);
  const textOpacity = useTransform(progress, [start - 0.04, start + 0.08], [0.35, 1]);

  return (
    <div className="relative pl-14 md:pl-0 md:pt-14 md:pr-6 pb-10 md:pb-0">
      <div className="absolute left-0 top-0 h-9 w-9 rounded-full border border-rule bg-white flex items-center justify-center overflow-hidden">
        <motion.span className="absolute inset-0 rounded-full bg-amber" style={{ scale: fill }} />
        <span className="relative font-mono text-xs text-graphite">0{index + 1}</span>
      </div>
      <motion.div style={{ opacity: textOpacity }}>
        <h3 className="font-display font-bold text-xl md:text-2xl text-graphite mb-2">{step.title}</h3>
        <p className="text-graphite/90 text-sm leading-relaxed">{step.body}</p>
        <p className="mt-3 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-amber-2">
          <span className="h-px w-4 bg-current" />
          {step.out}
        </p>
      </motion.div>
    </div>
  );
}

function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section className="bg-paper">
      <div className="max-w-content mx-auto px-6 md:px-10 pt-8 md:pt-10 pb-12 md:pb-16">
        <Reveal className="mb-10">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="font-display font-bold text-3xl md:text-5xl leading-[1.05] mt-4 max-w-2xl">
            A structured process, built for scale.
          </h2>
        </Reveal>

        <div ref={ref} className="relative grid md:grid-cols-4">
          <span className="hidden md:block absolute left-0 right-0 top-[1.125rem] h-px bg-rule" />
          <motion.span
            className="hidden md:block absolute left-0 right-0 top-[1.125rem] h-[2px] -mt-px bg-amber origin-left"
            style={{ scaleX: progress }}
          />
          <span className="md:hidden absolute top-0 bottom-0 left-[1.125rem] w-px bg-rule" />
          <motion.span
            className="md:hidden absolute top-0 bottom-0 left-[1.125rem] w-[2px] -ml-px bg-amber origin-top"
            style={{ scaleY: progress }}
          />

          {STEPS.map((s, i) => (
            <StepNode key={s.title} step={s} index={i} total={STEPS.length} progress={progress} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ======================================================================== */
/* Why HV — open columns with a rule that draws in                          */
/* ======================================================================== */

function WhyHV() {
  return (
    <section className="bg-white">
      <div className="max-w-content mx-auto px-6 md:px-10 pt-8 md:pt-10 pb-12 md:pb-16">
        <Reveal className="mb-8">
          <Eyebrow>Why HV Consultancy</Eyebrow>
          <h2 className="font-display font-bold text-3xl md:text-5xl leading-[1.05] mt-4 max-w-2xl">
            Practitioners first, built for AI teams.
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-10 md:gap-8">
          {WHY.map((w, i) => (
            <motion.div
              key={w.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: i * 0.12, ease }}
              whileHover={{ y: -4 }}
              className="group relative pt-7"
            >
              <motion.span
                aria-hidden="true"
                className="absolute top-0 left-0 h-[2px] w-full bg-ink origin-left"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.2 + i * 0.12, ease }}
              />
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 h-[2px] w-full bg-amber origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
              />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-2">{w.k}</span>
              <h3 className="font-display font-bold text-2xl text-graphite mt-2 mb-3">{w.title}</h3>
              <p className="text-graphite/90 leading-relaxed">{w.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ======================================================================== */
/* Closing — amber CTA band with a thin terms tape                          */
/* ======================================================================== */

function ClosingCTA() {
  const loop = [...TERMS, ...TERMS];
  return (
    <section className="bg-ink text-paper">
      <div className="relative border-b border-rule-dark py-3.5 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-ink to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-ink to-transparent z-10" />
        <div className="flex w-max animate-[ticker_45s_linear_infinite]">
          {loop.map((t, i) => (
            <span key={i} className="flex items-center gap-6 px-6 shrink-0 font-mono text-xs uppercase tracking-wide text-paper/60">
              {t}
              <span className="text-amber/60">/</span>
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-content mx-auto px-6 md:px-10 pt-8 md:pt-10 pb-12 md:pb-16">
        <Reveal>
          <div className="relative rounded-2xl bg-amber text-ink px-7 py-10 md:px-12 md:py-14 overflow-hidden flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <span
              aria-hidden="true"
              className="absolute -right-24 -bottom-24 h-72 w-72 rounded-full border border-ink/15"
            />
            <span
              aria-hidden="true"
              className="absolute -right-10 -bottom-10 h-44 w-44 rounded-full border border-ink/15"
            />
            <div className="relative max-w-xl">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/70">Start with a pilot</span>
              <h2 className="font-display text-3xl md:text-5xl leading-[1.05] mt-3">
                Ready to train your model on real banking work?
              </h2>
              <p className="text-ink/80 leading-relaxed mt-4">
                Start with a discounted pilot task and see the quality for yourself.
              </p>
            </div>
            <motion.a
              href="/#contact"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="group relative shrink-0 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-7 text-sm font-medium text-paper"
            >
              Get in touch
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ======================================================================== */
/* Page                                                                     */
/* ======================================================================== */

export default function AITraining() {
  useEffect(() => {
    window.scrollTo(0, 0);
    const prev = document.title;
    document.title = "AI Training — HV Consultancy";
    return () => {
      document.title = prev;
    };
  }, []);

  return (
    <main>
      <Hero />
      <Deliverables />
      <Workflows />
      <Process />
      <WhyHV />
      <ClosingCTA />
    </main>
  );
}