import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import ingredientsVideo from "@/assets/desi.mp4";
import drinkImage from "@/assets/drink.jpeg";
import { ingredients, type Ingredient } from "@/data/ingredients";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function ExperienceSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.pause();
          video.currentTime = 0;
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="experience"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#050505] text-foreground"
    >
      {/* warm spotlight */}
      <div
        aria-hidden
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at 75% 55%, rgba(227,166,66,0.14) 0%, rgba(5,5,5,0) 55%)",
        }}
      />

      <div className="relative z-10 grid w-full grid-cols-12 items-center gap-8 px-6 pt-28 md:px-[7vw] md:pt-32 md:pb-16">
        {/* LEFT */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } }}
          className="col-span-12 flex flex-col gap-8 md:col-span-6"
        >
          <motion.h2
            variants={fadeUp}
            className="font-serif italic leading-[1.05] tracking-[-0.01em]"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
          >
            <span className="block text-foreground">Desi Punch in this</span>
            <span className="block text-foreground">New Age Drink</span>
            <span className="block text-primary">Natural Ingredients</span>
          </motion.h2>

          <motion.div
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } }}
            className="grid grid-cols-3 gap-5 md:max-w-[420px]"
          >
            {ingredients.map((ing) => (
              <IngredientBadge key={ing.id} ingredient={ing} />
            ))}
          </motion.div>

          <motion.div variants={fadeUp} className="mt-2">
            <h3
              className="font-serif text-primary"
              style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)" }}
            >
              Blockbuster Cast
            </h3>
            <p className="mt-3 max-w-[520px] text-sm font-light leading-relaxed text-foreground/70">
              Every flavour is a star, ek bhee nahi miss karna yaar,
              <br />
              be it Zeera, Shikanji or Nimboo, peeyo inhe baar baar !
            </p>
          </motion.div>
        </motion.div>

        {/* RIGHT — glass hero */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative col-span-12 flex items-center justify-center md:col-span-6"
        >
          <video
            ref={videoRef}
            src={ingredientsVideo}
            muted
            playsInline
            preload="auto"
            aria-label="Lahori Zeera drink"
            className="w-full max-w-[640px] select-none object-contain"
            style={{ filter: "drop-shadow(0 40px 60px rgba(0,0,0,0.6))" }}
          />
        </motion.div>
      </div>
    </section>
  );
}

const badgePop = {
  hidden: { opacity: 0, scale: 0.6, y: 12 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.34, 1.56, 0.64, 1] as const },
  },
};

function IngredientBadge({ ingredient }: { ingredient: Ingredient }) {
  return (
    <motion.div
      variants={badgePop}
      whileHover={{ y: -4, scale: 1.06 }}
      transition={{ type: "spring", stiffness: 300, damping: 18 }}
      className="group flex aspect-square flex-col items-center justify-center rounded-full border border-foreground/25 bg-black/30 p-3 text-center backdrop-blur-sm transition-colors hover:border-primary/70 hover:shadow-[0_0_20px_rgba(143,209,27,0.25)]"
    >
      <IngredientIcon name={ingredient.icon} />
      <p className="mt-1 text-[0.55rem] font-medium tracking-[0.2em] text-foreground/90 group-hover:text-primary">
        {ingredient.name}
      </p>
    </motion.div>
  );
}

function IngredientIcon({ name }: { name: Ingredient["icon"] }) {
  const common = "h-7 w-7 text-foreground/90 group-hover:text-primary transition-colors";
  switch (name) {
    case "cumin":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.5">
          <ellipse cx="8" cy="14" rx="2" ry="5" transform="rotate(-20 8 14)" />
          <ellipse cx="16" cy="14" rx="2" ry="5" transform="rotate(20 16 14)" />
          <path d="M8 9v10M16 9v10" />
        </svg>
      );
    case "lemon":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="8" />
          <path d="M12 4v16M4 12h16M6.5 6.5l11 11M17.5 6.5l-11 11" opacity="0.6" />
        </svg>
      );
    case "ginger":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M5 14c1-3 3-4 5-3s3 3 2 5-4 3-6 2-2-2-1-4z" />
          <path d="M13 9c1-2 3-2 4-1s2 3 0 4-3 0-4-1z" />
          <path d="M9 17l-1 2M15 15l1 2" />
        </svg>
      );
    case "pepper":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="currentColor">
          {[...Array(16)].map((_, i) => (
            <circle key={i} cx={5 + (i % 4) * 4.5} cy={6 + Math.floor(i / 4) * 4} r="1.1" />
          ))}
        </svg>
      );
    case "tamarind":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 12c2-4 6-6 10-4s6 6 4 10-6 4-9 2-6-4-5-8z" />
          <circle cx="10" cy="12" r="1" fill="currentColor" />
          <circle cx="14" cy="14" r="1" fill="currentColor" />
          <circle cx="12" cy="9" r="1" fill="currentColor" />
        </svg>
      );
  }
}
