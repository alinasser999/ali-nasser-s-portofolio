"use client";

import { useEffect, useRef } from "react";

/* ─── Types ─────────────────────────────────────────────────── */
interface Star {
  x: number; y: number;
  ox: number; oy: number;      // original position for drift reset
  r: number;                   // radius
  alpha: number;               // current opacity
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  depth: number;               // 0 (far) – 1 (close) → parallax factor
  driftX: number; driftY: number; // cursor-induced drift
}

interface Shooter {
  x: number; y: number;
  vx: number; vy: number;
  life: number;   // 0-1 (1=full)
  maxLen: number;
}

/* ─── Helpers ────────────────────────────────────────────────── */
const rand = (min: number, max: number) => Math.random() * (max - min) + min;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/* ─── Constants ──────────────────────────────────────────────── */
const STAR_COUNT     = 420;
const CURSOR_RADIUS  = 160;   // px — radius within which stars drift
const DRIFT_STRENGTH = 0.12;  // max drift as fraction of CURSOR_RADIUS
const CONSTEL_DIST   = 90;    // px — max distance to draw constellation line
const CONSTEL_COUNT  = 5;     // max lines per frame
const SHOOT_INTERVAL = [9000, 18000] as const;  // ms range

/**
 * Full-viewport cinematic star field.
 *
 * - 420 depth-layered stars with individual twinkling
 * - Scroll parallax (deeper stars move less)
 * - Cursor drift — stars near cursor float gently toward it
 * - Constellation lines — drawn between nearby stars when cursor is close
 * - Occasional shooting stars (every 9-18 s)
 * - Fully GPU-accelerated, pauses when tab hidden, off under reduced motion
 */
export function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0;
    let scrollY = 0;
    let cursorX = -9999, cursorY = -9999;
    let stars: Star[] = [];
    let shooters: Shooter[] = [];
    let shootTimer: ReturnType<typeof setTimeout>;

    /* ── Resize & seed ─────────────────────────── */
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width  = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width  = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedStars();
    };

    const seedStars = () => {
      stars = Array.from({ length: STAR_COUNT }, () => {
        const x  = rand(0, w);
        const y  = rand(0, h);
        const depth = Math.random();              // 0=far, 1=close
        const r  = lerp(0.25, 1.6, depth);        // close stars are bigger
        const ba = lerp(0.04, 0.75, depth * depth); // non-linear brightness
        return {
          x, y, ox: x, oy: y,
          r, depth,
          alpha: ba, baseAlpha: ba,
          twinkleSpeed: rand(0.003, 0.012),
          twinklePhase: rand(0, Math.PI * 2),
          driftX: 0, driftY: 0,
        };
      });
    };

    /* ── Shooting star factory ─────────────────── */
    const spawnShooter = () => {
      // Start from top-left quadrant, move diagonal
      const angle = rand(25, 55) * (Math.PI / 180);
      const speed = rand(6, 11);
      shooters.push({
        x:      rand(0, w * 0.7),
        y:      rand(-20, h * 0.4),
        vx:     Math.cos(angle) * speed,
        vy:     Math.sin(angle) * speed,
        life:   1,
        maxLen: rand(100, 200),
      });
      const delay = rand(SHOOT_INTERVAL[0], SHOOT_INTERVAL[1]);
      shootTimer = setTimeout(spawnShooter, delay);
    };

    /* ── Draw frame ────────────────────────────── */
    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      /* parallax offset per depth layer */
      const scrollFactor = scrollY * 0.06;

      /* ── Stars ── */
      for (const s of stars) {
        s.twinklePhase += s.twinkleSpeed;
        const twinkle = Math.sin(s.twinklePhase);
        s.alpha = Math.max(0, s.baseAlpha + twinkle * s.baseAlpha * 0.55);

        /* cursor drift */
        const screenX = s.ox + s.driftX;
        const screenY = s.oy + s.driftY - s.depth * scrollFactor;
        const dx = cursorX - screenX;
        const dy = cursorY - screenY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CURSOR_RADIUS && dist > 0) {
          const factor = (1 - dist / CURSOR_RADIUS) * DRIFT_STRENGTH * CURSOR_RADIUS;
          s.driftX = lerp(s.driftX, (dx / dist) * factor, 0.06);
          s.driftY = lerp(s.driftY, (dy / dist) * factor, 0.06);
        } else {
          s.driftX = lerp(s.driftX, 0, 0.04);
          s.driftY = lerp(s.driftY, 0, 0.04);
        }

        s.x = s.ox + s.driftX;
        s.y = s.oy + s.driftY - s.depth * scrollFactor;

        /* draw: soft halo + core */
        if (s.alpha > 0.02) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(180, 185, 220, ${s.alpha * 0.08})`;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(220, 225, 245, ${s.alpha})`;
          ctx.fill();
        }
      }

      /* ── Constellation lines (only near cursor) ── */
      if (cursorX > -900) {
        let drawn = 0;
        outer: for (let i = 0; i < stars.length && drawn < CONSTEL_COUNT; i++) {
          const a = stars[i];
          const cdx = cursorX - a.x;
          const cdy = cursorY - a.y;
          if (Math.sqrt(cdx * cdx + cdy * cdy) > CURSOR_RADIUS * 0.9) continue;

          for (let j = i + 1; j < stars.length && drawn < CONSTEL_COUNT; j++) {
            const b = stars[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const d  = Math.sqrt(dx * dx + dy * dy);
            if (d > CONSTEL_DIST) continue;

            const lineAlpha = (1 - d / CONSTEL_DIST) * 0.18 * a.baseAlpha;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(180, 190, 230, ${lineAlpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
            drawn++;
            if (drawn >= CONSTEL_COUNT) break outer;
          }
        }
      }

      /* ── Shooting stars ── */
      for (let i = shooters.length - 1; i >= 0; i--) {
        const s = shooters[i];
        s.life -= 0.018;
        if (s.life <= 0 || s.x > w + 100 || s.y > h + 100) {
          shooters.splice(i, 1);
          continue;
        }
        const tailX = s.x - s.vx * (s.maxLen / 10);
        const tailY = s.y - s.vy * (s.maxLen / 10);
        const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
        grad.addColorStop(0, "rgba(200,205,235,0)");
        grad.addColorStop(0.7, `rgba(220,225,245,${s.life * 0.55})`);
        grad.addColorStop(1, `rgba(235,230,250,${s.life * 0.85})`);

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(s.x, s.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        s.x += s.vx;
        s.y += s.vy;
      }

      raf = requestAnimationFrame(draw);
    };

    /* ── Event listeners ────────────────────────── */
    const onScroll = () => { scrollY = window.scrollY; };
    const onPointer = (e: PointerEvent) => {
      cursorX = e.clientX;
      cursorY = e.clientY;
    };
    const onLeave = () => { cursorX = -9999; cursorY = -9999; };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);
    shootTimer = setTimeout(spawnShooter, rand(3000, 7000));

    window.addEventListener("resize",           resize,    { passive: true });
    window.addEventListener("scroll",           onScroll,  { passive: true });
    window.addEventListener("pointermove",      onPointer, { passive: true });
    document.addEventListener("pointerleave",   onLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(shootTimer);
      window.removeEventListener("resize",           resize);
      window.removeEventListener("scroll",           onScroll);
      window.removeEventListener("pointermove",      onPointer);
      document.removeEventListener("pointerleave",   onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1]"
      style={{ width: "100vw", height: "100vh" }}
    />
  );
}
