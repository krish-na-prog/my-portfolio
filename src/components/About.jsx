import { motion } from "framer-motion";
import Section from "./Section";
import Reveal from "./Reveal";
import CountUp from "./CountUp";
import { about } from "../data";

export default function About() {
  return (
    <Section id="about" eyebrow="About me" title="A bit about what I do">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <div className="space-y-5 text-lg leading-relaxed text-[var(--muted)]">
            {about.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {about.highlights.map((h, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5, scale: 1.02 }}
                className="card glow-border rounded-2xl p-6 shadow-[var(--card-shadow)]"
              >
                <div className="font-display text-4xl font-bold text-gradient">
                  <CountUp value={h.value} />
                </div>
                <div className="mt-1 text-sm text-[var(--muted)]">{h.label}</div>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
