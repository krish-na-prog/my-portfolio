import { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowDownRight, FiGithub, FiLinkedin, FiDownload } from "react-icons/fi";
import { profile, contact } from "../data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

// per-word animation for the headline
const word = {
  hidden: { opacity: 0, y: "60%", rotate: 6 },
  show: { opacity: 1, y: 0, rotate: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const float = ["React", "Next.js", "Supabase", "Tailwind", "Chakra UI", "Razorpay"];

export default function Hero() {
  const greeting = "Hi, I'm".split(" ");
  const [imgOk, setImgOk] = useState(Boolean(profile.photo));

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto grid w-full max-w-6xl gap-12 px-6 lg:grid-cols-[1.5fr_1fr] lg:items-center"
      >
        <div>
          {/* mobile-only avatar — the full orb (below) is desktop-only */}
          <motion.div variants={item} className="mb-6 lg:hidden">
            <div className="relative h-24 w-24">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-[var(--accent)] to-[var(--accent-2)] opacity-60 blur-md" />
              <div className="relative h-full w-full overflow-hidden rounded-full border border-[var(--line)] bg-[var(--bg-soft)]">
                {imgOk ? (
                  <img
                    src={profile.photo}
                    alt={profile.name}
                    onError={() => setImgOk(false)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="grid h-full w-full place-items-center font-display text-3xl font-bold text-gradient">
                    {profile.name.charAt(0)}
                  </span>
                )}
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={item}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-1.5 text-sm text-[var(--muted)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-2)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-2)]" />
            </span>
            Available for new opportunities
          </motion.div>

          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
            <span className="flex flex-wrap gap-x-4 overflow-hidden pb-2">
              {greeting.map((w, i) => (
                <span key={i} className="inline-block overflow-hidden">
                  <motion.span variants={word} className="inline-block">
                    {w}
                  </motion.span>
                </span>
              ))}
              <span className="inline-block overflow-hidden">
                <motion.span variants={word} className="inline-block text-gradient">
                  {profile.name}
                </motion.span>
              </span>
            </span>
            <motion.span variants={item} className="mt-1 block">
              {profile.role}.
            </motion.span>
          </h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-xl text-lg leading-relaxed text-[var(--muted)]"
          >
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--text)] px-6 py-3 font-semibold text-[var(--bg)] transition-transform hover:scale-105"
            >
              View my work
              <FiArrowDownRight className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="rounded-full border border-[var(--line-strong)] px-6 py-3 font-semibold transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Get in touch
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] px-6 py-3 font-semibold transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <FiDownload className="transition-transform group-hover:translate-y-0.5" />
              Resume
            </a>
            <div className="ml-1 flex items-center gap-3">
              {[
                { icon: <FiGithub />, href: contact.github, label: "GitHub" },
                { icon: <FiLinkedin />, href: contact.linkedin, label: "LinkedIn" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="rounded-full border border-[var(--line)] p-3 text-lg transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* floating glass orb with rotating tech chips */}
        <motion.div variants={item} className="relative hidden h-80 lg:block">
          <div className="animate-float absolute inset-0 grid place-items-center">
            <div className="relative grid h-56 w-56 place-items-center overflow-hidden rounded-full border border-[var(--line)] bg-[var(--surface)] backdrop-blur-xl">
              {/* gradient ring glow */}
              <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-[var(--accent)] to-[var(--accent-2)] opacity-60 blur-md" />
              <div className="absolute inset-1 overflow-hidden rounded-full bg-[var(--bg-soft)]">
                {imgOk ? (
                  <img
                    src={profile.photo}
                    alt={profile.name}
                    onError={() => setImgOk(false)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="grid h-full w-full place-items-center font-display text-6xl font-bold text-gradient">
                    {profile.name.charAt(0)}
                  </span>
                )}
              </div>
              {/* rotating dashed ring on top */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute inset-[-10px] rounded-full border border-dashed border-[var(--line-strong)]"
              />
            </div>
          </div>
          {float.map((t, i) => {
            const angle = (i / float.length) * Math.PI * 2;
            const x = Math.cos(angle) * 140;
            const y = Math.sin(angle) * 120;
            return (
              <motion.span
                key={t}
                animate={{ y: [y, y - 12, y] }}
                transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
                style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-[var(--line)] bg-[var(--bg-soft)] px-3 py-1.5 text-xs font-medium text-[var(--muted)] shadow-lg"
              >
                {t}
              </motion.span>
            );
          })}
        </motion.div>
      </motion.div>

      {/* scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="block"
        >
          Scroll
        </motion.span>
      </div>
    </section>
  );
}
