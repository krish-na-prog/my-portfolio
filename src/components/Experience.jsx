import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Section from "./Section";
import Reveal from "./Reveal";
import { experience } from "../data";

export default function Experience() {
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <div ref={listRef} className="relative pl-8">
        {/* faint track + scroll-linked fill */}
        <span className="absolute left-0 top-0 h-full w-px bg-[var(--line)]" />
        <motion.span
          style={{ scaleY: lineScale }}
          className="absolute left-0 top-0 h-full w-px origin-top bg-gradient-to-b from-[var(--accent)] to-[var(--accent-2)]"
        />
        {experience.map((job, i) => (
          <Reveal key={i} delay={i * 0.1} className="relative mb-12 last:mb-0">
            <span className="absolute -left-[2.6rem] top-1.5 flex h-4 w-4 items-center justify-center">
              <span className="absolute h-4 w-4 animate-ping rounded-full bg-[var(--accent)]/40" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
            </span>

            <motion.div
              whileHover={{ x: 6 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="card glow-border rounded-2xl p-6 shadow-[var(--card-shadow)]"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-semibold">{job.role}</h3>
                <span className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[var(--muted)]">
                  {job.duration}
                </span>
              </div>
              <p className="mt-1 text-[var(--accent)]">{job.company}</p>

              <ul className="mt-4 space-y-2">
                {job.points.map((pt, j) => (
                  <li key={j} className="flex gap-3 text-[var(--muted)]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-2)]" />
                    {pt}
                  </li>
                ))}
              </ul>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
