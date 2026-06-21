import { motion } from "framer-motion";
import { FiAward } from "react-icons/fi";
import Section from "./Section";
import Reveal from "./Reveal";
import { education } from "../data";

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Background">
      <div className="grid gap-6 sm:grid-cols-2">
        {education.map((e, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <motion.div
              whileHover={{ y: -5 }}
              className="card flex h-full items-start gap-5 rounded-2xl p-7 shadow-[var(--card-shadow)]"
            >
              <div className="grid place-items-center rounded-xl bg-[var(--accent)]/12 p-3 text-2xl text-[var(--accent)]">
                <FiAward />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold">{e.degree}</h3>
                <p className="mt-1 text-[var(--muted)]">{e.school}</p>
                <p className="mt-2 text-sm text-[var(--accent)]">{e.year}</p>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
