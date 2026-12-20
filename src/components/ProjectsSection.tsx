import Link from "next/link";
import { ArrowUpRight, BookOpen, Play } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { ProjectPreview } from "./ProjectPreview";

export function ProjectsSection() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-[var(--accent)]">Selected Live Projects</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            Interactive demos you can test right now
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)] sm:text-base">
            Every project below is a working client-side application hosted on the edge — click any
            preview to launch the live demo with zero login or wait time.
          </p>
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {PROJECTS.map((project) => (
          <article
            key={project.slug}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition hover:border-[var(--accent)] hover:shadow-lg"
          >
            {/* Clickable Live Demo Preview */}
            <Link
              href={project.demoPath}
              className="relative block h-48 overflow-hidden border-b border-[var(--border)]"
              aria-label={`Launch ${project.title} live demo`}
            >
              <ProjectPreview type={project.previewType} />
              <div className="absolute inset-0 flex items-center justify-center bg-slate-950/0 transition group-hover:bg-slate-950/35">
                <span className="inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-900 opacity-0 shadow-md transition group-hover:translate-y-0 group-hover:opacity-100">
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Launch Live Demo
                </span>
              </div>
            </Link>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent)]">
                  {project.category}
                </span>
                <Link
                  href={project.demoPath}
                  className="text-xs font-medium text-[var(--text-muted)] transition hover:text-[var(--accent)]"
                >
                  Interactive ↗
                </Link>
              </div>

              <h3 className="mt-3 text-lg font-bold tracking-tight">{project.title}</h3>
              <p className="text-xs font-medium text-[var(--text-muted)]">{project.subtitle}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">
                {project.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border)] bg-[var(--surface-muted)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-[var(--border)] pt-4">
                <Link
                  href={project.demoPath}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[var(--accent-hover)]"
                >
                  Live Demo
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/projects/${project.slug}/`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Case Study
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
