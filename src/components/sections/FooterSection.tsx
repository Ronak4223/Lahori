import { motion } from "framer-motion";
import { scalePop } from "@/lib/motion-presets";
import { Phone, Building2, Link2, FileText, Headphones, Mail, ArrowRight, Instagram, Facebook, Youtube, MessageCircle } from "lucide-react";

import {
  manufacturer,
  tradePhones,
  quickLinks,
  certifications,
  contactBlocks,
  socialLinks,
} from "@/data/sustainability";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

function ContactIcon({ name }: { name: string }) {
  const cls = "h-5 w-5 text-primary";
  switch (name) {
    case "doc": return <FileText className={cls} />;
    case "headset": return <Headphones className={cls} />;
    default: return <Mail className={cls} />;
  }
}

function SocialIcon({ name }: { name: string }) {
  const cls = "h-4 w-4";
  switch (name) {
    case "instagram": return <Instagram className={cls} />;
    case "facebook": return <Facebook className={cls} />;
    case "youtube": return <Youtube className={cls} />;
    default: return <MessageCircle className={cls} />;
  }
}

export default function FooterSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer id="footer" className="relative w-full overflow-hidden bg-[#050505] text-foreground">
      {/* background artwork removed */}

      {/* center vignette keeps content readable; edges keep artwork visible */}
      <div
        aria-hidden
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 55% 65% at 50% 50%, rgba(5,15,10,0.85) 0%, rgba(5,15,10,0.55) 45%, rgba(5,15,10,0.15) 80%, rgba(5,15,10,0) 100%)",
        }}
      />
      {/* soft green + amber ambient glow on edges */}
      <div
        aria-hidden
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at 5% 15%, rgba(143,209,27,0.18) 0%, rgba(5,15,10,0) 40%), radial-gradient(ellipse at 95% 85%, rgba(227,166,66,0.14) 0%, rgba(5,15,10,0) 45%)",
        }}
      />



      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col gap-12 px-6 pt-24 pb-10 md:px-[5vw]">
        {/* Hero heading */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="flex flex-col items-center gap-6 text-center"
        >
          <motion.div variants={fadeUp} className="font-serif leading-none tracking-tight">
            <p className="text-2xl text-foreground">LAHORI</p>
            <p className="text-2xl text-foreground">
              ZEERA<sup className="text-[0.5em] text-primary">®</sup>
            </p>
            <p className="mt-1 font-sans text-[0.55rem] font-medium tracking-[0.3em] text-primary">
              APNA DESI THANDA
            </p>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="font-serif leading-[1.05] tracking-[-0.02em]"
            style={{ fontSize: "clamp(2.25rem, 5.5vw, 4.5rem)" }}
          >
            <span className="block text-foreground italic">Crafted with Nature.</span>
            <span className="block text-primary italic">Loved Across India.</span>
          </motion.h2>

          <motion.div variants={fadeUp} className="flex items-center gap-3">
            <span className="h-px w-16 bg-primary/40" />
            <span className="text-primary">✦</span>
            <span className="h-px w-16 bg-primary/40" />
          </motion.div>

          <motion.p variants={fadeUp} className="max-w-[700px] text-sm font-light leading-relaxed text-foreground/70">
            Natural ingredients. Authentic taste. Timeless refreshment.
          </motion.p>
        </motion.div>

        {/* Info cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <GlassCard>
            <CardHead icon={<Building2 className="h-4 w-4 text-primary" />} title="Manufactured by" />
            <div className="mt-4 space-y-2">
              {manufacturer.companies.map((c) => (
                <p key={c} className="text-sm font-medium text-foreground">{c}</p>
              ))}
              <p className="pt-2 text-xs text-foreground/60">{manufacturer.certification}</p>
            </div>
          </GlassCard>

          <GlassCard>
            <CardHead icon={<Phone className="h-4 w-4 text-primary" />} title="For Trade Enquiries" />
            <ul className="mt-4 space-y-3">
              {tradePhones.map((p) => (
                <li key={p.number} className="flex items-center gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-primary/40">
                    <Phone className="h-3.5 w-3.5 text-primary" />
                  </span>
                  <div className="min-w-0 text-sm">
                    <span className="text-foreground">{p.number}</span>
                    <span className="ml-2 text-xs text-foreground/60">({p.region})</span>
                  </div>
                </li>
              ))}
            </ul>
          </GlassCard>

          <GlassCard>
            <CardHead icon={<Link2 className="h-4 w-4 text-primary" />} title="Quick Links" />
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
              {quickLinks.map((l) => (
                <li key={l.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(l.id)}
                    className="group flex items-center gap-2 text-sm text-foreground/85 transition-colors hover:text-primary"
                  >
                    <span className="text-primary">›</span>
                    <span className="group-hover:underline">{l.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>

        {/* Certification strip */}
        <div className="grid grid-cols-2 items-center gap-4 rounded-2xl border border-primary/20 bg-black/40 px-6 py-5 text-center backdrop-blur-md md:grid-cols-4">
          {certifications.map((c) => (
            <div key={c.name} className="text-[0.6rem] font-medium tracking-[0.25em] text-foreground/80">
              {c.label.split("\n").map((line, i) => (
                <p key={i} className={i === 0 ? "text-primary" : ""}>{line}</p>
              ))}
            </div>
          ))}
        </div>

        {/* Contact strip */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {contactBlocks.map((b) => (
            <div
              key={b.label}
              className="flex items-start gap-4 rounded-2xl border border-primary/20 bg-black/40 px-5 py-4 backdrop-blur-md"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-primary/40">
                <ContactIcon name={b.icon} />
              </span>
              <div className="min-w-0">
                <p className="text-[0.6rem] font-medium tracking-[0.3em] text-primary">{b.label}</p>
                <p className="mt-1 whitespace-pre-line text-sm text-foreground/90">{b.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-primary/25 bg-black/40 px-6 py-6 backdrop-blur-md md:grid-cols-[1fr_auto] md:gap-8">
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-primary/40">
              <Mail className="h-4 w-4 text-primary" />
            </span>
            <div className="min-w-0">
              <p className="font-serif text-lg text-foreground">Become Part of the Lahori Family</p>
              <p className="text-xs text-foreground/60">Get updates on new flavours, offers & more.</p>
            </div>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full min-w-0 items-center gap-2 rounded-full border border-primary/40 bg-black/60 p-1.5 transition-all duration-300 focus-within:border-primary focus-within:shadow-[0_0_28px_rgba(143,209,27,0.45)] md:min-w-[380px]"
          >
            <input
              type="email"
              required
              placeholder="Enter your email address"
              className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-foreground placeholder:text-foreground/40 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-medium tracking-[0.2em] text-primary-foreground transition-all hover:shadow-[0_0_20px_rgba(143,209,27,0.5)]"
            >
              Join Us
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>

          <div className="col-span-full flex items-center gap-4 md:col-span-2 md:justify-end">
            <span className="text-[0.65rem] font-medium tracking-[0.3em] text-primary">FOLLOW US</span>
            <div className="flex items-center gap-2">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className="grid h-9 w-9 place-items-center rounded-full border border-primary/40 text-foreground/85 transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_18px_rgba(143,209,27,0.4)]"
                >
                  <SocialIcon name={s.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center gap-3 pt-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-12 bg-primary/30" />
            <span className="text-primary/70">✦</span>
            <span className="h-px w-12 bg-primary/30" />
          </div>
          <p className="text-xs text-foreground/60">
            © {new Date().getFullYear()} Lahori Zeera. All rights reserved.
            <span className="mx-3 text-foreground/30">•</span>
            Made with <span className="text-primary">♥</span> in India
          </p>
        </div>
      </div>
    </footer>
  );
}

function GlassCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-15%" }}
      variants={scalePop}
      whileHover={{ y: -4 }}
      className="rounded-2xl border border-primary/25 bg-black/40 p-6 backdrop-blur-md transition-colors hover:border-primary/60 hover:shadow-[0_0_28px_rgba(143,209,27,0.2)]"
    >
      {children}
    </motion.div>
  );
}

function CardHead({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-8 w-8 place-items-center rounded-full border border-primary/40">
        {icon}
      </span>
      <p className="text-[0.7rem] font-medium tracking-[0.3em] text-primary">{title}</p>
    </div>
  );
}
