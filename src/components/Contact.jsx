import { motion } from "framer-motion";
import { FiMail, FiPhone, FiGithub, FiLinkedin } from "react-icons/fi";
import Section from "./Section";
import Reveal from "./Reveal";
import { contact } from "../data";

const cleanPhone = (p) => p.replace(/[^\d+]/g, "");

export default function Contact() {
  const cards = [
    { icon: <FiMail />, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { icon: <FiPhone />, label: "Phone", value: contact.phone, href: `tel:${cleanPhone(contact.phone)}` },
    { icon: <FiGithub />, label: "GitHub", value: "View profile", href: contact.github },
    { icon: <FiLinkedin />, label: "LinkedIn", value: "Connect", href: contact.linkedin },
  ];

  return (
    <Section id="contact" eyebrow="Contact">
      <Reveal>
        <div className="card relative overflow-hidden rounded-3xl p-10 shadow-[var(--card-shadow)] sm:p-16">
          <div className="animate-blob pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[var(--accent)] opacity-25 blur-[100px]" />
          <div className="animate-blob pointer-events-none absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-[var(--accent-2)] opacity-20 blur-[110px] [animation-delay:-7s]" />

          <h2 className="relative font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Let's build something <span className="text-gradient">great</span>.
          </h2>
          <p className="relative mt-4 max-w-lg text-lg text-[var(--muted)]">
            Have a project in mind or just want to say hi? My inbox is always open.
          </p>

          <div className="relative mt-10 grid gap-4 sm:grid-cols-2">
            {cards.map((c, i) => (
              <motion.a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="flex items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)]/60 p-5 transition-colors hover:border-[var(--accent)]"
              >
                <span className="rounded-xl bg-[var(--accent)]/12 p-3 text-xl text-[var(--accent)]">
                  {c.icon}
                </span>
                <span className="min-w-0">
                  <span className="block text-xs uppercase tracking-wider text-[var(--muted)]">
                    {c.label}
                  </span>
                  <span className="block truncate font-medium">{c.value}</span>
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
