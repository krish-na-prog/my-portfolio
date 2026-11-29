import { motion } from "framer-motion";
import Reveal from "./Reveal";

const words = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const wordItem = {
  hidden: { y: "110%", opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

// Standard section shell: id anchor, padding, and an animated heading.
export default function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl px-6 py-16 sm:py-20">
      {(eyebrow || title) && (
        <Reveal className="mb-10">
          {eyebrow && (
            <p className="mb-3 flex items-center gap-3 font-display text-sm font-medium uppercase tracking-[0.3em] text-[var(--accent)]">
              <motion.span
                initial={{ width: 0 }}
                whileInView={{ width: 32 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="h-px bg-[var(--accent)]"
              />
              {eyebrow}
            </p>
          )}
          {title && (
            <motion.h2
              variants={words}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="flex flex-wrap gap-x-[0.28em] font-display text-4xl font-bold tracking-tight sm:text-5xl"
            >
              {title.split(" ").map((w, i) => (
                <span key={i} className="inline-block overflow-hidden pb-1">
                  <motion.span variants={wordItem} className="inline-block">
                    {w}
                  </motion.span>
                </span>
              ))}
            </motion.h2>
          )}
        </Reveal>
      )}
      {children}
    </section>
  );
}
