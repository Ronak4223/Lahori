import { useEffect, useRef } from "react";

/**
 * Premium Water/Bubble Cursor.
 *
 * Modular architecture (single file, one instance):
 *  - Cursor Controller: spring-lagged droplet that trails the pointer
 *  - Particle Pool:     fixed-size ring of reusable bubble objects (no GC churn)
 *  - Bubble Renderer:   canvas 2D, soft blur + glow, GPU-composited canvas layer
 *  - Ripple System:     expanding click rings
 *  - Water Boost Logic: within #commitment section, emission/glow/ripple boost
 *
 * Performance:
 *  - Single requestAnimationFrame loop
 *  - DPR-aware canvas, GPU-accelerated transform layer
 *  - Auto-disabled on touch / coarse pointer / reduced pointer devices
 *  - Cleans up rAF, listeners, and observers on unmount
 */

type Bubble = {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;    // 0..1 remaining
  decay: number;   // per-frame life drain
  hue: number;     // color variation
  alpha: number;
};

type Ripple = {
  active: boolean;
  x: number;
  y: number;
  r: number;
  maxR: number;
  life: number;
};

const POOL_SIZE = 96;
const RIPPLE_POOL = 8;
const BASE_COLOR = "178, 224, 90"; // brand green

export default function BubbleCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const droplet = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;

    const canvas = canvasRef.current!;
    const dropEl = droplet.current!;
    const ctx = canvas.getContext("2d", { alpha: true })!;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = window.innerWidth;
    let h = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // -------- Pointer / spring droplet --------
    let px = w / 2, py = h / 2;   // raw pointer
    let sx = px, sy = py;         // spring pos
    let lastPx = px, lastPy = py;
    let lastMoveT = performance.now();
    let speed = 0;
    let visible = false;

    // -------- Water boost --------
    let boost = 0;                // 0..1 eased
    let boostTarget = 0;
    const waterEl = document.getElementById("commitment");

    // -------- Pools --------
    const bubbles: Bubble[] = Array.from({ length: POOL_SIZE }, () => ({
      active: false, x: 0, y: 0, vx: 0, vy: 0, r: 0, life: 0, decay: 0, hue: 0, alpha: 0,
    }));
    const ripples: Ripple[] = Array.from({ length: RIPPLE_POOL }, () => ({
      active: false, x: 0, y: 0, r: 0, maxR: 0, life: 0,
    }));

    const spawnBubble = (x: number, y: number, s: number) => {
      const slot = bubbles.find((b) => !b.active);
      if (!slot) return;
      const sizeVar = 0.6 + Math.random() * 1.6;              // natural size variation
      const speedBoost = Math.min(1, s * 0.02);
      slot.active = true;
      slot.x = x + (Math.random() - 0.5) * 6;
      slot.y = y + (Math.random() - 0.5) * 6;
      slot.vx = (Math.random() - 0.5) * (0.6 + speedBoost * 1.4);
      slot.vy = -(0.4 + Math.random() * 1.2 + speedBoost);    // float up
      slot.r = 3 + sizeVar * (4 + boost * 3);
      slot.life = 1;
      slot.decay = 0.008 + Math.random() * 0.014 - boost * 0.003;
      slot.hue = Math.random();
      slot.alpha = 0.35 + Math.random() * 0.35 + boost * 0.15;
    };

    const spawnRipple = (x: number, y: number) => {
      const slot = ripples.find((r) => !r.active);
      if (!slot) return;
      slot.active = true;
      slot.x = x; slot.y = y;
      slot.r = 4;
      slot.maxR = 80 + boost * 60;
      slot.life = 1;
    };

    // -------- Event handlers --------
    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      const dt = Math.max(1, now - lastMoveT);
      const dx = e.clientX - lastPx;
      const dy = e.clientY - lastPy;
      speed = Math.min(60, Math.hypot(dx, dy) / (dt / 16));
      lastPx = e.clientX; lastPy = e.clientY; lastMoveT = now;
      px = e.clientX; py = e.clientY;
      visible = true;
      dropEl.style.opacity = "1";

      // water boost hit-test
      if (waterEl) {
        const rect = waterEl.getBoundingClientRect();
        boostTarget =
          e.clientY >= rect.top && e.clientY <= rect.bottom &&
          e.clientX >= rect.left && e.clientX <= rect.right
            ? 1 : 0;
      }
    };
    const onLeave = () => {
      visible = false;
      dropEl.style.opacity = "0";
      boostTarget = 0;
      speed = 0;
    };
    const onDown = (e: PointerEvent) => {
      spawnRipple(e.clientX, e.clientY);
      // burst of bubbles on click
      const n = 6 + Math.floor(boost * 8);
      for (let i = 0; i < n; i++) spawnBubble(e.clientX, e.clientY, 30);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("resize", resize);

    // -------- Main loop --------
    let raf = 0;
    let emitAccum = 0;

    const frame = () => {
      raf = requestAnimationFrame(frame);

      // Spring the droplet
      const stiffness = 0.22;
      sx += (px - sx) * stiffness;
      sy += (py - sy) * stiffness;

      // Ease boost
      boost += (boostTarget - boost) * 0.08;

      // Reset speed if cursor hasn't moved in a while
      const now = performance.now();
      if (now - lastMoveT > 500) {
        speed = 0;
        emitAccum = 0;
      }

      // Emission based on speed (+ boost) - only when moving
      if (speed > 3 || boost > 0.5) {
        emitAccum += Math.min(2.5, speed * 0.06) + boost * 0.35;
      }
      while (emitAccum >= 1) {
        emitAccum -= 1;
        if (visible && (speed > 3 || boost > 0.5)) spawnBubble(sx, sy, speed);
      }
      // gentle speed decay so bubbles fade when idle
      speed *= 0.9;
      if (speed < 2) {
        emitAccum = 0;
      }

      // Clear
      ctx.clearRect(0, 0, w, h);

      // Draw bubbles (soft blur/glow via layered radial gradient)
      ctx.globalCompositeOperation = "lighter";
      for (const b of bubbles) {
        if (!b.active) continue;
        b.x += b.vx;
        b.y += b.vy;
        b.vy -= 0.02;                       // buoyancy
        b.vx += (Math.random() - 0.5) * 0.05; // gentle wobble
        b.life -= b.decay;
        if (b.life <= 0) { b.active = false; continue; }

        const a = b.alpha * b.life;
        const r = b.r * (1 + (1 - b.life) * 0.4);

        // soft glow
        const grd = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, r * 2.2);
        grd.addColorStop(0, `rgba(${BASE_COLOR}, ${a * 0.85})`);
        grd.addColorStop(0.45, `rgba(${BASE_COLOR}, ${a * 0.35})`);
        grd.addColorStop(1, `rgba(${BASE_COLOR}, 0)`);
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(b.x, b.y, r * 2.2, 0, Math.PI * 2);
        ctx.fill();

        // crisp bubble edge
        ctx.beginPath();
        ctx.arc(b.x, b.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${BASE_COLOR}, ${a * 0.55})`;
        ctx.fill();
        // specular highlight
        ctx.beginPath();
        ctx.arc(b.x - r * 0.35, b.y - r * 0.35, r * 0.25, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${a * 0.55})`;
        ctx.fill();
      }

      // Ripples
      for (const rp of ripples) {
        if (!rp.active) continue;
        rp.r += (rp.maxR - rp.r) * 0.08;
        rp.life -= 0.02;
        if (rp.life <= 0) { rp.active = false; continue; }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${BASE_COLOR}, ${rp.life * (0.4 + boost * 0.3)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";

      // Droplet transform (GPU)
      const glow = 6 + boost * 10;
      dropEl.style.transform = `translate3d(${sx}px, ${sy}px, 0) translate(-50%, -50%)`;
      dropEl.style.boxShadow = `0 0 ${glow}px rgba(${BASE_COLOR}, ${0.55 + boost * 0.35})`;
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[9998]"
        style={{ mixBlendMode: "screen", willChange: "transform" }}
      />
      <div
        ref={droplet}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full opacity-0"
        style={{
          background: `rgba(${BASE_COLOR}, 0.95)`,
          transition: "opacity 200ms ease",
          willChange: "transform, box-shadow, opacity",
          mixBlendMode: "screen",
        }}
      />
    </>
  );
}
