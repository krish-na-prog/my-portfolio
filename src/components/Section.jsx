import Reveal from "./Reveal";

// Standard section shell: id anchor, padding, and an animated heading.
export default function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32">
      {(eyebrow || title) && (
        <Reveal className="mb-14">
          {eyebrow && (
            <p className="mb-3 flex items-center gap-3 font-display text-sm font-medium uppercase tracking-[0.3em] text-[var(--accent)]">
              <span className="h-px w-8 bg-[var(--accent)]" />
              {eyebrow}
            </p>
          )}
          {title && (
            <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
              {title}
            </h2>
          )}
        </Reveal>
      )}
      {children}
    </section>
  );
}
