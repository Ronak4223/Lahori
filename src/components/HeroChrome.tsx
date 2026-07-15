import { motion } from "framer-motion";

export function ScrollIndicator({ label = "SCROLL TO EXPLORE" }: { label?: string }) {
  return (
    <div className="pointer-events-none absolute bottom-6 left-6 z-20 flex items-center gap-3 md:left-16">
      <div className="flex h-8 w-5 items-start justify-center rounded-full border border-foreground/60 pt-1.5">
        <motion.span
          className="h-1.5 w-1.5 rounded-full bg-primary"
          animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <span className="text-[0.6rem] font-medium tracking-[0.35em] text-foreground/80">{label}</span>
    </div>
  );
}

