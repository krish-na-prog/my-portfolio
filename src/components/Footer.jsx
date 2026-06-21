import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-sm text-[var(--muted)] sm:flex-row">
        <p className="shimmer font-display">
          © {profile.name} — {profile.role}
        </p>
        <p>Built with React, Tailwind CSS &amp; Framer Motion.</p>
      </div>
    </footer>
  );
}
