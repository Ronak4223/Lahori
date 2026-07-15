import type { Variants, Easing } from "framer-motion";

// Signature eases
export const easeOutSoft: Easing = [0.22, 1, 0.36, 1];
export const easeOvershoot: Easing = [0.34, 1.56, 0.64, 1];

// Scale-pop entrance — used site-wide for cards (Bundle, Safety, Footer)
export const scalePop: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.92 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: easeOvershoot },
  },
};

// Container to stagger children (cards, hero text)
export const staggerContainer = (stagger = 0.12, delay = 0.05): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

// Choreographed hero text step
export const heroLine: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: easeOutSoft },
  },
};

// Clip-path zoom reveal (for Stock-Up / Experience-style product panels)
export const revealFromZoom: Variants = {
  hidden: {
    opacity: 0,
    scale: 1.12,
    clipPath: "inset(0% 0% 100% 0%)",
  },
  show: {
    opacity: 1,
    scale: 1,
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 1.1, ease: easeOutSoft },
  },
};

// Small helper for hover lifts
export const hoverLift = {
  y: -4,
  transition: { duration: 0.3, ease: easeOutSoft },
};
