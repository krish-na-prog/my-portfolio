import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import Section from "./Section";
import Reveal from "./Reveal";
import { projects } from "../data";

function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  // 3D tilt driven by spring-smoothed pointer position
  const rotateX = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 150, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-8, 8]), { stiffness: 150, damping: 18 });

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    mx.set(px);
    my.set(py);
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <Reveal delay={index * 0.08}>
      <motion.article
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformPerspective: 1000 }}
        className="card glow-border group relative h-full overflow-hidden rounded-3xl p-7 shadow-[var(--card-shadow)] [transform-style:preserve-3d]"
      >
        {/* spotlight */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx) var(--my), var(--glow), transparent 45%)",
          }}
        />

        <div className="relative" style={{ transform: "translateZ(40px)" }}>
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl font-semibold">{project.name}</h3>
              {project.subtitle && (
                <p className="mt-1 text-sm italic text-[var(--accent)]">{project.subtitle}</p>
              )}
            </div>
            <div className="flex gap-2">
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Repository"
                  className="rounded-full border border-[var(--line)] p-2 text-[var(--muted)] transition-colors hover:text-[var(--text)]"
                >
                  <FiGithub />
                </a>
              )}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Live link"
                  className="rounded-full border border-[var(--line)] p-2 text-[var(--muted)] transition-colors hover:text-[var(--text)]"
                >
                  <FiArrowUpRight />
                </a>
              )}
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[var(--muted)]">{project.summary}</p>

          <ul className="mt-4 grid gap-1.5">
            {project.points.slice(0, 3).map((pt, i) => (
              <li key={i} className="flex gap-2 text-sm text-[var(--muted)]">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-2)]" />
                {pt}
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-md bg-[var(--accent)]/12 px-2.5 py-1 text-xs font-medium text-[var(--accent)]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Things I've built">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.name} project={p} index={i} />
        ))}
      </div>
    </Section>
  );
}
