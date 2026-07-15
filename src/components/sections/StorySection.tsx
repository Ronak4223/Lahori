import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import storyBg from "@/assets/story.png";
import { useGsapScope } from "@/lib/use-gsap-scroll";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function StorySection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGsapScope(sectionRef, ({ gsap, ScrollTrigger }) => {
    // Zoom rhythm on the background — scrub linked to scroll (no idle loop)
    gsap.fromTo(
      ".story-bg",
      { scale: 1.02 },
      {
        scale: 1.18,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      }
    );

    // Foreground text parallax — small counter-motion for depth
    gsap.fromTo(
      ".story-fg",
      { yPercent: 8 },
      {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      }
    );

    ScrollTrigger.refresh();
  });

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-background text-foreground"
    >
      {/* Full-section background artwork (scrub-zoomed by GSAP) */}
      <img
          src={storyBg}
          alt=""
          aria-hidden
          className="story-bg absolute inset-0 z-[1] h-full w-full object-cover object-center will-change-transform"
        />
      {/* Left-side dark gradient for text legibility */}
      <div
        aria-hidden
        className="absolute inset-0 z-[2]"
        style={{
          background:
            "linear-gradient(90deg, rgba(5,5,5,0.88) 0%, rgba(5,5,5,0.65) 35%, rgba(5,5,5,0.2) 65%, rgba(5,5,5,0) 100%)",
        }}
      />
      {/* Bottom fade */}
      <div
        aria-hidden
        className="absolute inset-0 z-[2]"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,5,5,0) 60%, rgba(9,9,9,0.6) 100%)",
        }}
      />
      {/* Soft green ambient glow */}
      <div
        aria-hidden
        className="absolute inset-0 z-[2]"
        style={{
          background:
            "radial-gradient(ellipse at 75% 55%, rgba(143,209,27,0.14) 0%, rgba(5,5,5,0) 55%)",
        }}
      />

      <div className="relative z-10 flex w-full items-center px-6 py-24 md:px-[7vw]">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } } }}
          className="story-fg flex w-full max-w-[560px] flex-col items-start gap-6 will-change-transform"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-3">
            <span className="h-px w-8 bg-primary" />
            <span className="text-xs font-medium tracking-[0.4em] text-primary">OUR STORY</span>
            <span className="h-px w-8 bg-primary" />
          </motion.div>
          <motion.p
            variants={fadeUp}
            className="font-serif text-lg italic leading-relaxed text-foreground/90 md:text-xl"
          >
            Dumdaar, mazedaar and sabka yaar
            <br />
            Most popular; loved &amp; has a crazy fan following
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="flex items-center gap-4 font-serif italic leading-[0.95] tracking-[-0.02em]"
            style={{ fontSize: "clamp(4rem, 10vw, 9rem)" }}
          >
            <span className="text-foreground">Hero</span>
            <span className="text-primary">No.1</span>
          </motion.h2>
          <motion.div variants={fadeUp} className="h-px w-12 bg-primary" />
          <motion.p variants={fadeUp} className="max-w-[520px] text-base font-light leading-relaxed text-foreground/80">
            Hamara Lahori Zeera is smart, funny, fizzy &amp; tangy,
            <br />
            koi bhee mahaul ho, kaisa bhee khana ho,
            <br />
            <span className="font-serif italic text-primary">ye apna jalwa dikhata hai har jagah!</span>
          </motion.p>
          <motion.div variants={fadeUp} className="mt-4">
            <button
              type="button"
              onClick={() => document.getElementById("flavours")?.scrollIntoView({ behavior: "smooth" })}
              className="group inline-flex items-center gap-4 rounded-full border border-primary/70 py-2 pl-8 pr-2 text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
            >
              <span className="text-xs font-medium tracking-[0.3em]">EXPLORE OUR WORLD</span>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
