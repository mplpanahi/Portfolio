import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-[var(--text-muted)] sm:flex-row sm:px-6 lg:px-8">
        <p>
          © {new Date().getFullYear()} {PROFILE.name}. Built with Next.js, TypeScript &amp; Tailwind CSS.
        </p>
        <div className="flex items-center gap-5">
          <a href="#work" className="hover:text-[var(--text)]">
            Live Demos
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--text)]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--text)]"
          >
            LinkedIn
          </a>
          <a href={`mailto:${PROFILE.email}`} className="hover:text-[var(--text)]">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
