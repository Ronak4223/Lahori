import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, Menu, X } from "lucide-react";

const NAV = [
  { label: "HOME", id: "home" },
  { label: "STORY", id: "story" },
  { label: "FLAVOURS", id: "flavours" },
  { label: "EXPERIENCE", id: "experience" },
  { label: "SHOP", id: "shop" },
] as const;

export default function SiteNav({ theme = "dark" }: { theme?: "dark" | "light" }) {
  const [active, setActive] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = NAV.map((n) => document.getElementById(n.id)).filter(
      (el): el is HTMLElement => !!el,
    );
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  // lock body scroll while menu open
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const scrollTo = (id: string) => {
    setOpen(false);
    // slight delay so overlay can start closing before scroll
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const isDark = theme === "dark";
  const textColor = isDark ? "text-foreground/90" : "text-neutral-800";

  return (
    <>
      <header
        className={`absolute inset-x-0 top-0 z-40 flex items-center justify-between px-4 py-3 transition-all duration-500 sm:px-6 sm:py-5 md:px-16 bg-transparent`}
        style={{ paddingTop: "max(env(safe-area-inset-top), 0.75rem)" }}
      >
        <button
          type="button"
          onClick={() => scrollTo("home")}
          className={`text-left font-serif leading-none tracking-tight ${
            isDark ? "text-foreground" : "text-neutral-900"
          }`}
        >
          <span className="block text-base sm:text-lg">LAHORI</span>
          <span className="block text-base sm:text-lg">
            ZEERA<sup className="text-[0.5em] text-primary">®</sup>
          </span>
          <span className="mt-0.5 hidden font-sans text-[0.55rem] font-medium tracking-[0.3em] text-primary sm:block">
            APNA DESI THANDA
          </span>
        </button>

        <nav className="hidden items-center gap-10 md:flex">
          {NAV.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`group relative text-xs font-light tracking-[0.25em] transition-colors hover:text-primary ${
                  isActive ? "!text-primary" : textColor
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-2 left-0 h-px bg-primary transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <IconBtn label="Cart" theme={theme}>
            <ShoppingBag className="h-4 w-4" />
          </IconBtn>
          <IconBtn
            label={open ? "Close menu" : "Open menu"}
            theme={theme}
            className="md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span
                  key="x"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex"
                >
                  <X className="h-4 w-4" />
                </motion.span>
              ) : (
                <motion.span
                  key="m"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex"
                >
                  <Menu className="h-4 w-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </IconBtn>
          <IconBtn label="Menu" theme={theme} className="hidden md:flex">
            <Menu className="h-4 w-4" />
          </IconBtn>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 md:hidden"
            style={{ paddingTop: "max(env(safe-area-inset-top), 0px)" }}
          >
            <div
              aria-hidden
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-xl"
            />
            <motion.nav
              initial="hidden"
              animate="show"
              exit="hidden"
              variants={{
                hidden: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
                show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
              }}
              className="relative flex h-full flex-col items-start justify-center gap-2 px-8 pt-24 pb-16"
            >
              {NAV.map((item) => {
                const isActive = active === item.id;
                return (
                  <motion.button
                    key={item.id}
                    variants={{
                      hidden: { opacity: 0, x: -24 },
                      show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
                    }}
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className={`flex w-full items-baseline justify-between border-b border-white/10 py-4 text-left font-serif leading-none tracking-tight transition-colors ${
                      isActive ? "text-primary" : "text-foreground hover:text-primary"
                    }`}
                  >
                    <span style={{ fontSize: "clamp(2rem, 9vw, 3rem)" }}>{item.label}</span>
                    <span className="text-[0.6rem] font-sans font-medium tracking-[0.3em] text-primary/70">
                      0{NAV.indexOf(item) + 1}
                    </span>
                  </motion.button>
                );
              })}
              <motion.p
                variants={{
                  hidden: { opacity: 0 },
                  show: { opacity: 1, transition: { duration: 0.5, delay: 0.2 } },
                }}
                className="mt-8 text-[0.6rem] font-medium tracking-[0.4em] text-primary"
              >
                APNA DESI THANDA
              </motion.p>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function IconBtn({
  children,
  label,
  theme,
  className = "",
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  theme: "dark" | "light";
  className?: string;
  onClick?: () => void;
}) {
  const base =
    theme === "dark"
      ? "text-foreground hover:bg-primary hover:text-primary-foreground"
      : "text-neutral-800 hover:bg-primary hover:text-primary-foreground";
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`flex h-11 w-11 items-center justify-center rounded-full border border-primary/70 transition-all duration-300 hover:shadow-[0_0_20px_rgba(143,209,27,0.35)] ${base} ${className}`}
    >
      {children}
    </button>
  );
}
