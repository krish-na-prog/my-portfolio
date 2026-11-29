import { useEffect, useRef } from "react";
import { useTheme } from "../theme";

// ---- tweakables -------------------------------------------------
const STAR_AREA_PER = 7000; // smaller = MORE stars
const MAX_STARS = 190;
const DRIFT = 0.25; // base drift speed (smaller = calmer)
const REPEL_RADIUS = 150; // cursor push radius
const REPEL_FORCE = 2.4; // cursor push strength
const SHOOT_CHANCE = 0.012; // per-frame chance to spawn a shooting star
const MAX_SHOOTERS = 3;
// ----------------------------------------------------------------

// Global animated background: color-shifting gradient mesh (CSS) +
// a twinkling starfield with shooting stars and cursor-repel (canvas).
export default function BackgroundFX() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let w = 0;
    let h = 0;
    let stars = [];
    let shooters = [];
    let raf = 0;
    const mouse = { x: -9999, y: -9999 };

    const starRGB = theme === "light" ? "120, 90, 60" : "225, 228, 250";
    const shootRGB = theme === "light" ? "194, 65, 12" : "170, 140, 255";
    const starAlpha = theme === "light" ? 0.35 : 1; // keep specks faint on paper

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      init();
    };

    const init = () => {
      const count = Math.min(MAX_STARS, Math.floor((w * h) / STAR_AREA_PER));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * DRIFT,
        vy: (Math.random() - 0.5) * DRIFT,
        r: Math.random() * 1.6 + 0.7,
        tw: Math.random() * Math.PI * 2, // twinkle phase
        tws: Math.random() * 0.03 + 0.008, // twinkle speed
      }));
    };

    const spawnShooter = () => {
      if (shooters.length >= MAX_SHOOTERS) return;
      const fromLeft = Math.random() > 0.5;
      const angle = (Math.random() * 12 + 20) * (Math.PI / 180); // 20–32°
      const speed = Math.random() * 5 + 7;
      shooters.push({
        x: fromLeft ? Math.random() * w * 0.4 : Math.random() * w * 0.4 + w * 0.6,
        y: Math.random() * h * 0.4,
        vx: Math.cos(angle) * speed * (fromLeft ? 1 : -1),
        vy: Math.sin(angle) * speed,
        len: Math.random() * 140 + 90,
        life: 1,
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      // ---- stars ----
      for (const s of stars) {
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < 0) s.x = w;
        if (s.x > w) s.x = 0;
        if (s.y < 0) s.y = h;
        if (s.y > h) s.y = 0;

        // cursor repel
        const dx = s.x - mouse.x;
        const dy = s.y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < REPEL_RADIUS && d > 0.01) {
          const f = (1 - d / REPEL_RADIUS) * REPEL_FORCE;
          s.x += (dx / d) * f;
          s.y += (dy / d) * f;
        }

        // twinkle
        s.tw += s.tws;
        const alpha = 0.5 + 0.5 * ((Math.sin(s.tw) + 1) / 2);

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${starRGB}, ${alpha * starAlpha})`;
        ctx.fill();
      }

      // ---- shooting stars ----
      if (Math.random() < SHOOT_CHANCE) spawnShooter();
      for (let i = shooters.length - 1; i >= 0; i--) {
        const sh = shooters[i];
        sh.x += sh.vx;
        sh.y += sh.vy;
        sh.life -= 0.012;

        const tailX = sh.x - (sh.vx / Math.hypot(sh.vx, sh.vy)) * sh.len;
        const tailY = sh.y - (sh.vy / Math.hypot(sh.vx, sh.vy)) * sh.len;
        const grad = ctx.createLinearGradient(sh.x, sh.y, tailX, tailY);
        grad.addColorStop(0, `rgba(${shootRGB}, ${Math.max(sh.life, 0) * 0.9})`);
        grad.addColorStop(1, `rgba(${shootRGB}, 0)`);

        ctx.beginPath();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // bright head
        ctx.beginPath();
        ctx.arc(sh.x, sh.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${shootRGB}, ${Math.max(sh.life, 0)})`;
        ctx.fill();

        if (sh.life <= 0 || sh.x < -100 || sh.x > w + 100 || sh.y > h + 100) {
          shooters.splice(i, 1);
        }
      }

      raf = requestAnimationFrame(draw);
    };

    const onMouse = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouse);
    window.addEventListener("mouseout", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("mouseout", onLeave);
    };
  }, [theme]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* base tint */}
      <div className="absolute inset-0 bg-[var(--bg)]" />

      {/* color-shifting gradient mesh */}
      <div className="mesh absolute inset-[-20%] opacity-[0.30]" />

      {/* faint grid */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* twinkling starfield + shooting stars */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
