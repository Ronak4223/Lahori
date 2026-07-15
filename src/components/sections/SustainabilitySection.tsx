import { useRef } from "react";
import { motion } from "framer-motion";
import { Play, ArrowRight, Recycle, TrendingUp, Users, Sprout, ShieldCheck, HeartPulse, HandHeart } from "lucide-react";
import waterImg from "@/assets/water.png";
import peopleImg from "@/assets/India.png";
import safetyImg from "@/assets/safety.png";
import bottleImg from "@/assets/Thanda.png";
import WaveDivider from "@/components/WaveDivider";
import { useGsapScope } from "@/lib/use-gsap-scroll";
import {
  waterStats,
  madeByIndiaStats,
  safetyCards,
} from "@/data/sustainability";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const } },
};



function StatIcon({ name }: { name: string }) {
  const cls = "h-5 w-5 text-primary";
  switch (name) {
    case "recycle":
      return <Recycle className={cls} />;
    case "chart":
      return <TrendingUp className={cls} />;
    case "people":
      return <Users className={cls} />;
    case "growth":
      return <Sprout className={cls} />;
    case "shield":
      return <ShieldCheck className={cls} />;
    case "heart":
      return <HeartPulse className={cls} />;
    default:
      return <HandHeart className={cls} />;
  }
}

export default function SustainabilitySection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGsapScope(sectionRef, ({ gsap }) => {
    // Water sphere — scroll-linked Y drift + gentle rotate (no idle loop)
    gsap.fromTo(
      ".sustain-sphere",
      { yPercent: 6, rotate: -2 },
      {
        yPercent: -8,
        rotate: 2,
        ease: "none",
        scrollTrigger: {
          trigger: ".sustain-water-block",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      }
    );
    // People image — subtle parallax (replaces infinite scale loop)
    gsap.fromTo(
      ".sustain-people",
      { yPercent: 4 },
      {
        yPercent: -4,
        ease: "none",
        scrollTrigger: {
          trigger: ".sustain-people-block",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      }
    );
    // Bottle CTA — scroll-linked lift (replaces infinite y loop)
    gsap.fromTo(
      ".sustain-bottle",
      { yPercent: 6 },
      {
        yPercent: -6,
        ease: "none",
        scrollTrigger: {
          trigger: ".sustain-bottle-block",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      }
    );
  });

  return (
    <section
      id="commitment"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#050505] text-foreground"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,5,5,0.75) 0%, rgba(5,5,5,0.55) 50%, rgba(5,5,5,0.9) 100%), radial-gradient(ellipse at 20% 20%, rgba(143,209,27,0.10) 0%, rgba(5,5,5,0) 55%), radial-gradient(ellipse at 80% 80%, rgba(227,166,66,0.08) 0%, rgba(5,5,5,0) 60%)",
        }}
      />


      {/* ================== 1. WATER RETURNS TO NATURE ================== */}
      {/* ================== 1. WATER RETURNS TO NATURE ================== */}
      <div className="sustain-water-block relative z-10 grid w-full grid-cols-12 items-center gap-10 px-6 pt-24 pb-12 md:px-[7vw] md:pt-28 md:pb-16">

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          className="col-span-12 flex flex-col gap-6 md:col-span-5"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-3">
            <span className="text-primary">✦</span>
            <span className="text-[0.65rem] font-medium tracking-[0.35em] text-primary">
              OUR COMMITMENT
            </span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="font-serif leading-[0.95] tracking-[-0.02em]"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3.75rem)" }}
          >
            <span className="block text-foreground">WATER</span>
            <span className="block text-primary">RETURNS</span>
            <span className="block text-foreground">TO NATURE</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="max-w-[500px] text-sm font-light leading-relaxed text-foreground/70"
          >
            Every drop is precious.
            <br />
            Every drop gives back.
          </motion.p>

          <motion.button
            variants={fadeUp}
            type="button"
            className="group flex items-center gap-4 text-left"
          >
            <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-primary/70 bg-black/60 text-primary transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_28px_rgba(143,209,27,0.5)]">
              <Play className="h-4 w-4 fill-current" />
              <span className="absolute inset-0 rounded-full ring-1 ring-primary/40 animate-ping opacity-40" />
            </span>
            <span className="text-[0.7rem] font-medium tracking-[0.3em] text-foreground/90">
              SEE HOW
              <br />
              WE DO IT
            </span>
          </motion.button>

          {/* Stats glass card */}
          <motion.div
            variants={fadeUp}
            className="mt-4 grid max-w-[420px] gap-4 rounded-2xl border border-primary/25 bg-black/40 p-5 backdrop-blur-md sm:grid-cols-2"
          >
            {waterStats.map((s) => (
              <div key={s.label} className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-primary/40">
                  <StatIcon name={s.icon} />
                </span>
                <div className="min-w-0">
                  <p className="font-serif text-xl text-foreground">{s.value}</p>
                  <p className="text-[0.55rem] font-medium tracking-[0.25em] text-foreground/60">
                    {s.label}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Hero image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative col-span-12 flex items-center justify-center md:col-span-7"
        >
          <img
            src={waterImg}
            alt="Water returns to nature — glass sphere over a rice paddy at sunset"
            className="sustain-sphere w-full max-w-[640px] select-none object-contain will-change-transform"
            style={{ filter: "drop-shadow(0 50px 70px rgba(0,0,0,0.7))" }}
          />
        </motion.div>
      </div>

      <WaveDivider />

      {/* ================== 2. MADE BY INDIA ================== */}
      <div className="sustain-people-block relative z-10 grid w-full grid-cols-12 items-center gap-10 px-6 py-16 md:px-[7vw] md:py-20">

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="col-span-12 flex flex-col gap-6 md:col-span-5"
        >
          <motion.p
            variants={fadeUp}
            className="text-[0.65rem] font-medium tracking-[0.35em] text-primary"
          >
            STRONGER TOGETHER
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-serif leading-[0.95] tracking-[-0.02em]"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3.75rem)" }}
          >
            <span className="block text-foreground">MADE BY</span>
            <span className="block text-primary">INDIA</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="max-w-[480px] text-sm font-light leading-relaxed text-foreground/70"
          >
            Empowering local communities.
            <br />
            Growing a stronger tomorrow.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="grid max-w-[440px] grid-cols-2 gap-4 rounded-2xl border border-primary/25 bg-black/40 p-6 backdrop-blur-md"
          >
            {madeByIndiaStats.map((s) => (
              <div key={s.label} className="flex flex-col gap-2">
                <StatIcon name={s.icon} />
                <p className="font-serif text-3xl text-foreground">
                  {s.value}
                  {s.suffix}
                </p>
                <p className="text-[0.55rem] font-medium tracking-[0.25em] text-foreground/60">
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative col-span-12 md:col-span-7"
        >
          <img
            src={peopleImg}
            alt="Lahori Zeera team members at a manufacturing plant at sunset"
            className="sustain-people w-full select-none rounded-2xl object-cover will-change-transform"
            style={{ filter: "drop-shadow(0 30px 60px rgba(0,0,0,0.6))" }}
          />
          {/* green ribbon (static gradient, no idle motion) */}
          <svg
            viewBox="0 0 600 300"
            aria-hidden
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="ribbon" x1="0" x2="1">
                <stop offset="0" stopColor="rgba(143,209,27,0)" />
                <stop offset="0.5" stopColor="rgba(143,209,27,0.55)" />
                <stop offset="1" stopColor="rgba(143,209,27,0)" />
              </linearGradient>
            </defs>
            <path
              d="M0,220 C150,180 300,260 460,200 C560,160 620,220 700,180"
              stroke="url(#ribbon)"
              strokeWidth="14"
              fill="none"
            />
          </svg>
        </motion.div>
      </div>

      <WaveDivider flip />


      {/* ================== 3. SAFETY BEFORE EVERYTHING ================== */}
      <div className="relative z-10 grid w-full grid-cols-12 items-center gap-10 px-6 py-16 md:px-[7vw] md:py-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative col-span-12 md:col-span-6"
        >
          <img
            src={safetyImg}
            alt="Lahori Zeera lab scientist testing product quality"
            className="w-full select-none rounded-2xl object-cover"
            style={{ filter: "drop-shadow(0 30px 60px rgba(0,0,0,0.6))" }}
          />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="col-span-12 flex flex-col gap-6 md:col-span-6"
        >
          <motion.p
            variants={fadeUp}
            className="text-[0.65rem] font-medium tracking-[0.35em] text-primary"
          >
            OUR TOP PRIORITY
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-serif leading-[0.95] tracking-[-0.02em]"
            style={{ fontSize: "clamp(1.75rem, 4vw, 3.25rem)" }}
          >
            <span className="block text-foreground">SAFETY</span>
            <span className="block">
              <span className="text-primary">BEFORE </span>
              <span className="text-foreground">EVERYTHING</span>
            </span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="max-w-[520px] text-sm font-light leading-relaxed text-foreground/70"
          >
            The well-being of our people
            <br />
            is at the heart of everything we do.
          </motion.p>

          <motion.div variants={fadeUp} className="grid max-w-[560px] grid-cols-3 gap-3">
            {safetyCards.map((c) => (
              <motion.div
                key={c.title}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex flex-col items-center gap-3 rounded-2xl border border-primary/25 bg-black/40 p-4 text-center backdrop-blur-md transition-colors hover:border-primary/70 hover:shadow-[0_0_24px_rgba(143,209,27,0.25)]"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full border border-primary/40">
                  <StatIcon name={c.icon} />
                </span>
                <p className="whitespace-pre-line text-[0.6rem] font-medium tracking-[0.25em] text-foreground/90">
                  {c.title}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <WaveDivider />

      {/* ================== 4. APNA DESI THANDA CTA ================== */}
      <div className="sustain-bottle-block relative z-10 grid w-full grid-cols-12 items-center gap-10 px-6 py-16 md:px-[7vw] md:py-20">

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="col-span-12 flex flex-col gap-6 md:col-span-6"
        >
          <motion.p
            variants={fadeUp}
            className="text-[0.65rem] font-medium tracking-[0.35em] text-primary"
          >
            OUR PROMISE
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-serif leading-[0.95] tracking-[-0.02em]"
            style={{ fontSize: "clamp(2.25rem, 5vw, 4.5rem)" }}
          >
            <span className="block text-foreground">APNA DESI</span>
            <span className="block text-primary">THANDA</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="max-w-[440px] text-sm font-light leading-relaxed text-foreground/70"
          >
            Naturally refreshing.
            <br />
            Authentically Indian.
          </motion.p>
          <motion.button
            variants={fadeUp}
            type="button"
            onClick={() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" })}
            className="group inline-flex w-fit items-center gap-3 rounded-full border border-primary/70 px-6 py-3 text-[0.7rem] font-medium tracking-[0.3em] text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_28px_rgba(143,209,27,0.45)]"
          >
            EXPLORE PRODUCTS
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-12 flex items-center justify-center md:col-span-6"
        >
          <img
            src={bottleImg}
            alt="Lahori Zeera bottle with splashing water, lemon and ice"
            className="sustain-bottle w-full max-w-[560px] select-none object-contain will-change-transform"
            style={{ filter: "drop-shadow(0 40px 70px rgba(0,0,0,0.7))" }}
          />
        </motion.div>
      </div>
    </section>
  );
}
