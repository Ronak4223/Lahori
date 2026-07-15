import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import drinkImage from "@/assets/drink.jpeg";
import { products } from "@/data/products";

export default function FlavoursSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = products[activeIndex] ?? products[0];

  return (
    <section
      id="flavours"
      className="relative flex min-h-screen w-full flex-col items-center overflow-hidden bg-[#050505] text-foreground"
    >
      {/* subtle green glow */}
      <div
        aria-hidden
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 90%, rgba(143,209,27,0.18) 0%, rgba(5,5,5,0) 55%)",
        }}
      />

      {/* bottles photograph — the hero image */}
      <motion.img
        src={drinkImage}
        alt="Lahori Zeera drink"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute bottom-0 left-1/2 z-[2] w-[100vw] max-w-none -translate-x-1/2 select-none object-contain object-bottom"
      />


      {/* top gradient for text legibility */}
      <div
        aria-hidden
        className="absolute inset-0 z-[3]"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.45) 40%, rgba(0,0,0,0) 65%)",
        }}
      />

      <div className="relative z-10 grid w-full flex-1 grid-cols-12 items-start gap-6 px-5 pt-24 pb-40 sm:px-6 sm:pt-28 md:gap-8 md:px-[7vw] md:pt-32 md:pb-24">

        {/* LEFT — editorial heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-12 md:col-span-5"
        >
          <h2
            className="font-serif leading-[0.95] tracking-[-0.02em] text-primary"
            style={{ fontSize: "clamp(2.25rem, 5.5vw, 5rem)" }}
          >
            DRINK
            <br />
            SOMETHING
            <br />
            BETTER
          </h2>
        </motion.div>

        {/* CENTER — floating info card (tab crossfade) */}
        <div className="col-span-12 flex justify-center md:col-span-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-[280px] rounded-[28px] border border-primary/60 bg-black/30 p-6 text-center backdrop-blur-md"
            >
              <p className="text-[0.65rem] font-medium tracking-[0.3em] text-primary/90">
                ACTIVE CULTURES
                <br />
                BOTANICAL BLEND FIBER
              </p>
              <p
                className="mt-4 font-serif text-primary"
                style={{ fontSize: "clamp(2rem, 3.5vw, 2.75rem)" }}
              >
                $12.00
              </p>
              <button
                type="button"
                className="mt-5 w-full rounded-full border border-primary/70 py-3 text-xs font-medium tracking-[0.3em] text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
              >
                ADD TO CART
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* RIGHT — circular button + copy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-12 flex flex-col items-start gap-5 md:col-span-3"
        >
          <div className="relative h-24 w-24">
            <motion.svg
              viewBox="0 0 100 100"
              className="absolute inset-0 h-full w-full text-primary/80"
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              aria-hidden
            >
              <defs>
                <path id="flavCircle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text fill="currentColor" fontSize="8" letterSpacing="3" fontFamily="Fira Sans">
                <textPath href="#flavCircle">
                  DRINK BETTER · LAHORI ZEERA · DRINK BETTER ·
                </textPath>
              </text>
            </motion.svg>
            <button
              type="button"
              aria-label="Play"
              className="absolute inset-3 flex items-center justify-center rounded-full border border-primary/70 bg-black/60 text-primary transition-all hover:bg-primary hover:text-primary-foreground"
            >
              <Play className="h-4 w-4 fill-current" />
              <ArrowUpRight className="ml-1 h-3 w-3" />
            </button>
          </div>
          <p className="max-w-[240px] text-sm font-light leading-relaxed text-primary/90">
            Bright flavors, natural ingredients, and refreshing sparkle — the perfect drink for
            moments that deserve something better.
          </p>
        </motion.div>
      </div>

      {/* Bottle chips selector */}
      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3">
        {products.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setActiveIndex(i)}
            aria-label={p.name}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === activeIndex ? "w-8 bg-primary" : "w-2 bg-foreground/40 hover:bg-primary/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
