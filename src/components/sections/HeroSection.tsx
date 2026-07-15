import { motion } from "framer-motion";
import { Play } from "lucide-react";
import heroBgVideo from "@/assets/hero.webm";
import { ScrollIndicator } from "@/components/HeroChrome";
import { heroLine as fadeUp, staggerContainer } from "@/lib/motion-presets";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-background text-foreground"
    >
      <video
        src={heroBgVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
        className="absolute inset-0 z-[1] h-full w-full object-cover object-[68%_center] md:object-center"
      />
      <div
        className="absolute inset-0 z-[2]"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.3) 45%, rgba(0,0,0,0.2) 70%, rgba(0,0,0,0.5) 100%)",
        }}
      />
      <div
        className="absolute inset-0 z-[2] hidden md:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.3) 40%, rgba(0,0,0,0.1) 75%, rgba(0,0,0,0) 100%)",
        }}
      />

      <div className="absolute inset-0 z-[2] bg-gradient-to-b from-background/20 via-transparent to-background/40" />

      <div className="relative z-10 flex w-full items-center px-5 pt-24 sm:px-6 sm:pt-28 md:px-[7vw] md:pt-32">
        <motion.div
          initial="hidden"
          animate="show"
          variants={staggerContainer(0.18, 0.2)}
          className="flex w-full max-w-[520px] flex-col items-start gap-4 sm:gap-[18px]"
        >
          <motion.p variants={fadeUp} className="text-[0.65rem] font-medium tracking-[0.4em] text-primary sm:text-xs">
            THE ORIGINAL
          </motion.p>
          <motion.h1 variants={fadeUp} className="flex flex-col items-start font-serif leading-[0.95] tracking-[-0.02em]">
            <span className="block text-foreground" style={{ fontSize: "clamp(2.5rem, 12vw, 6.5rem)" }}>
              Pure
            </span>
            <span className="block text-primary" style={{ fontSize: "clamp(2.75rem, 13vw, 7rem)" }}>
              Refreshment.
            </span>
          </motion.h1>
          <motion.div variants={fadeUp} className="h-px w-16 bg-primary" />
          <motion.p variants={fadeUp} className="max-w-[92%] text-sm font-light leading-relaxed text-foreground/80 sm:text-base">
            Crafted with the authentic taste of Lahori Zeera. Bold, fizzy and absolutely refreshing.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-2 sm:mt-4">
            <button
              type="button"
              className="group inline-flex min-h-11 items-center gap-3 rounded-full border border-primary/70 py-2 pl-2 pr-6 text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground sm:gap-4 sm:pr-8"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/70 transition-transform duration-300 group-hover:translate-x-1">
                <Play className="h-4 w-4 fill-current" />
              </span>
              <span className="text-[0.65rem] font-medium tracking-[0.3em] sm:text-xs">EXPLORE MORE</span>
            </button>
          </motion.div>
        </motion.div>
      </div>


      <ScrollIndicator />

    </section>
  );
}
