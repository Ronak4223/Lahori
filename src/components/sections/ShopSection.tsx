import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Leaf, ShieldCheck, Zap, Smile } from "lucide-react";
import { products, type Product } from "@/data/products";
import shopBg from "@/assets/shop.png";
import { useGsapScope } from "@/lib/use-gsap-scroll";

export default function ShopSection() {
  const promoRef = useRef<HTMLDivElement | null>(null);

  useGsapScope(promoRef, ({ gsap }) => {
    // Stock-Up reveal — clip-path + subtle scale, scroll-linked
    gsap.fromTo(
      ".stockup-panel",
      { clipPath: "inset(0% 0% 100% 0%)", scale: 1.06, opacity: 0.4 },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        scale: 1,
        opacity: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: promoRef.current,
          start: "top 80%",
          end: "top 30%",
          scrub: 0.6,
        },
      }
    );
    // Bottle artwork parallax on scroll
    gsap.fromTo(
      ".stockup-bottle",
      { yPercent: 6 },
      {
        yPercent: -6,
        ease: "none",
        scrollTrigger: {
          trigger: promoRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      }
    );
  });

  return (
    <section id="shop" className="relative w-full bg-background text-foreground">
      {/* Dark promo band */}
      <div ref={promoRef} className="stockup-panel relative overflow-hidden bg-[#050505] will-change-transform">
        {/* Ambient depth */}
        <div
          aria-hidden
          className="absolute inset-0 z-[1]"
          style={{
            background:
              "radial-gradient(ellipse at 80% 50%, rgba(143,209,27,0.10) 0%, rgba(5,5,5,0) 55%)",
          }}
        />

        {/* Desktop bottle artwork */}
        <div className="pointer-events-none absolute inset-y-0 right-0 z-[2] hidden w-[55%] items-center justify-end md:flex lg:w-[52%]">
          <img
            src={shopBg}
            alt=""
            aria-hidden
            className="stockup-bottle h-[95%] w-auto max-w-none object-contain object-right will-change-transform"
            style={{ filter: "drop-shadow(0 30px 60px rgba(0,0,0,0.55))" }}
          />
        </div>
        <div
          aria-hidden
          className="absolute inset-0 z-[2]"
          style={{
            background:
              "radial-gradient(circle at 70% 60%, rgba(143,209,27,0.14) 0%, rgba(5,5,5,0) 50%)",
          }}
        />


        <div className="relative z-10 grid grid-cols-12 items-center gap-8 px-6 py-20 md:min-h-[70vh] md:gap-6 md:py-24 md:px-[7vw]">
          <div className="col-span-12 flex max-w-[520px] flex-col items-start gap-5 md:col-span-5 md:gap-6">

            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-primary" />
              <span className="text-xs font-medium tracking-[0.4em] text-primary">SHOP</span>
            </div>
            <h2
              className="flex flex-col font-serif italic leading-[0.95] tracking-[-0.02em]"
              style={{ fontSize: "clamp(2.5rem, 8vw, 6rem)" }}
            >
              <span className="text-foreground">Because</span>
              <span className="text-primary">you gotta</span>
              <span className="text-primary">stock up!</span>
            </h2>
            <p className="font-serif italic text-foreground/80">
              Pick up our punchy pack of 24. Khud piyo auro ko bhee pilao — life me tadka lagao.
            </p>
          </div>
          {/* Mobile bottle in normal flow */}
          <div className="col-span-12 flex items-center justify-center md:hidden">
            <img
              src={shopBg}
              alt=""
              aria-hidden
              className="h-auto w-[80%] max-w-[360px] object-contain"
              style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.55))" }}
            />
          </div>
        </div>

      </div>



      {/* Bundle showcase (light) */}
      <div className="relative bg-[#FAFAF7] px-6 py-24 text-neutral-900 md:px-[7vw]">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-4 lg:col-span-3">
            <h3
              className="font-serif italic leading-none tracking-tight text-neutral-900"
              style={{ fontSize: "clamp(3rem, 5vw, 4.5rem)" }}
            >
              Bundle
              <br />
              Up!
            </h3>
            <div className="mt-6 flex items-end gap-3">
              <span
                className="font-serif italic text-primary"
                style={{ fontSize: "clamp(4rem, 7vw, 6rem)", lineHeight: 1 }}
              >
                24
              </span>
              <span className="pb-3 font-serif italic text-neutral-700">
                Pet Bottle
                <br />
                Family Pack
              </span>
            </div>
            <div className="mt-4 h-px w-16 bg-primary" />
            <div className="mt-8 space-y-1">
              <p className="text-sm font-semibold tracking-wide text-neutral-900">CONTAINS FRUIT JUICE</p>
              <p className="text-xs tracking-[0.15em] text-neutral-500">QUANTITY: 300 ML X 24 BOTTLES</p>
            </div>
            <button
              type="button"
              className="group mt-8 inline-flex items-center gap-4 rounded-full border border-primary/70 py-2 pl-6 pr-2 text-neutral-900 transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
            >
              <span className="text-xs font-medium tracking-[0.25em]">VIEW ALL DETAILS</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>
          </div>
          <div className="col-span-12 md:col-span-8 lg:col-span-9">
            <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
              {products.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Feature strip */}
      <div
        className="relative overflow-hidden px-6 py-16 text-white md:px-[7vw]"
        style={{ background: "linear-gradient(135deg, #22361B 0%, #1A2A12 55%, #22361B 100%)" }}
      >
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <Feature icon={<Leaf className="h-5 w-5" />} title="NATURAL INGREDIENTS" text="Made with real jeera & natural lemon" />
          <Feature icon={<ShieldCheck className="h-5 w-5" />} title="NO ARTIFICIAL COLOURS" text="Pure taste, no compromise" />
          <Feature icon={<Zap className="h-5 w-5" />} title="REFRESHING & PUNCHY" text="The ultimate desi refreshment" />
          <Feature icon={<Smile className="h-5 w-5" />} title="LOVED BY EVERYONE" text="Sabka yaar, har mood ke liye" />
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.34, 1.56, 0.64, 1] }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl p-4 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.15)] transition-shadow duration-500 hover:shadow-[0_25px_50px_-20px_rgba(0,0,0,0.25)]"
      style={{ backgroundColor: product.backgroundColor }}
    >
      <div className="flex aspect-[3/4] items-center justify-center overflow-hidden">
        <img
          src={product.image}
          alt={`${product.name} bottle`}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:-translate-y-2"
          style={{ filter: "drop-shadow(0 20px 25px rgba(0,0,0,0.15))" }}
        />
      </div>
      <div className="mt-4 text-center">
        <h4 className="font-sans text-sm font-bold tracking-[0.2em]" style={{ color: product.themeColor }}>
          {product.name}
        </h4>
        <p className="mt-1 font-serif text-sm italic text-neutral-700">{product.subtitle}</p>
        <p className="mt-2 text-xs leading-relaxed text-neutral-500">{product.description}</p>
      </div>
    </motion.article>
  );
}


function Feature({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/60 text-white">
        {icon}
      </div>
      <div className="min-w-0">
        <h4 className="text-xs font-bold tracking-[0.2em] text-white">{title}</h4>
        <p className="mt-1 text-xs leading-relaxed text-white/70">{text}</p>
      </div>
    </div>
  );
}
