import { motion } from "framer-motion";
import Section from "./Section";
import Reveal from "./Reveal";
import { skills } from "../data";

function Marquee() {
  const all = skills.flatMap((g) => g.items);
  const row = [...all, ...all];
  return (
    <div className="relative mb-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-3">
        {row.map((s, i) => (
          <span
            key={i}
            className="whitespace-nowrap rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 py-2 text-sm text-[var(--muted)]"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Tools I build with">
      <Marquee />
      <div className="grid gap-6 md:grid-cols-3">
        {skills.map((group, gi) => (
          <Reveal key={group.title} delay={gi * 0.1}>
            <motion.div
              whileHover={{ y: -6 }}
              className="card glow-border group h-full rounded-2xl p-7 shadow-[var(--card-shadow)] transition-colors hover:border-[var(--accent)]"
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-[var(--accent)]/15 font-display font-bold text-[var(--accent)]">
                  {gi + 1}
                </span>
                <h3 className="font-display text-xl font-semibold">{group.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {group.items.map((item, i) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: gi * 0.1 + i * 0.04 }}
                    whileHover={{ y: -3 }}
                    className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-sm text-[var(--muted)] transition-colors hover:text-[var(--text)]"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
