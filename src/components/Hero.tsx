import { ArrowRight, ExternalLink, Github, MapPin, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border)]">
      {/* Subtle background grid & glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.14),transparent_60%)]"
      />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-muted)] shadow-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{PROFILE.availability}</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl sm:leading-[1.12]">
              {PROFILE.heroTitle}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              {PROFILE.heroDescription}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[var(--accent)]" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-[var(--accent)]" />
                5+ Years Production Experience
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--accent-hover)]"
              >
                Explore Live Demos
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
              >
                LinkedIn
                <ExternalLink className="h-4 w-4 text-[var(--text-muted)]" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
              >
                <Github className="h-4 w-4 text-[var(--text-muted)]" />
                GitHub
              </a>
            </div>

            {/* Key stats */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[var(--border)] pt-7 sm:max-w-lg">
              <div>
                <p className="text-2xl font-bold tracking-tight">5+</p>
                <p className="text-xs text-[var(--text-muted)] sm:text-sm">Years Experience</p>
              </div>
              <div>
                <p className="text-2xl font-bold tracking-tight">3</p>
                <p className="text-xs text-[var(--text-muted)] sm:text-sm">Live Interactive Demos</p>
              </div>
              <div>
                <p className="text-2xl font-bold tracking-tight">100%</p>
                <p className="text-xs text-[var(--text-muted)] sm:text-sm">TypeScript Ready</p>
              </div>
            </div>
          </div>

          {/* Right Profile Card with LinkedIn Banner & Avatar */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-lg">
              <div className="relative h-32 w-full bg-[var(--surface-muted)] sm:h-36">
                <img
                  src={PROFILE.banner}
                  alt="Building modern web applications with React and Next.js"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="relative px-6 pb-6">
                <div className="-mt-12 mb-4 flex items-end justify-between">
                  <img
                    src={PROFILE.avatar}
                    alt={PROFILE.name}
                    className="h-24 w-24 rounded-2xl border-4 border-[var(--surface)] object-cover shadow-md"
                  />
                  <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                    React · Next.js · TS
                  </span>
                </div>
                <h2 className="text-xl font-bold tracking-tight">{PROFILE.name}</h2>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  SaaS Dashboards, Auditing Platforms &amp; Business Web Applications
                </p>

                <div className="mt-5 space-y-2 border-t border-[var(--border)] pt-4 text-xs text-[var(--text-muted)]">
                  <div className="flex items-center justify-between">
                    <span>Current Role</span>
                    <span className="font-medium text-[var(--text)]">Frontend Dev · Sayan Pajoohan</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Primary Focus</span>
                    <span className="font-medium text-[var(--text)]">Next.js &amp; Data-Driven UI</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Email</span>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-medium text-[var(--accent)] hover:underline"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
