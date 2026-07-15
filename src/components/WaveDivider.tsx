import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/use-gsap-scroll";

type Props = {
  /** Flip the wave vertically. */
  flip?: boolean;
  /** Stroke color — defaults to the brand primary green. */
  color?: string;
  /** Height in px. */
  height?: number;
  /** Optional filled base (matches page bg) for section transitions. */
  fill?: string;
};

/**
 * Scroll-drawn wave divider.
 * The stroke path uses stroke-dasharray + dashoffset animated by
 * GSAP ScrollTrigger (scrubbed) so it draws in as the divider scrolls
 * into view — no license-restricted DrawSVG plugin needed.
 */
export default function WaveDivider({
  flip = false,
  color = "rgba(143,209,27,0.8)",
  height = 90,
  fill,
}: Props) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const path = pathRef.current;
    const wrap = wrapRef.current;
    if (!path || !wrap) return;

    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

    const trig = ScrollTrigger.create({
      trigger: wrap,
      start: "top 90%",
      end: "bottom 40%",
      scrub: 0.6,
      animation: gsap.to(path, { strokeDashoffset: 0, ease: "none" }),
    });

    return () => {
      trig.kill();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className="relative block w-full"
      style={{ height, transform: flip ? "scaleY(-1)" : undefined }}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        {fill ? (
          <path
            fill={fill}
            d="M0,64 C240,120 480,0 720,40 C960,80 1200,120 1440,60 L1440,120 L0,120 Z"
          />
        ) : null}
        <path
          ref={pathRef}
          d="M0,64 C240,120 480,0 720,40 C960,80 1200,120 1440,60"
          fill="none"
          stroke={color}
          strokeWidth={5}
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
