import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProjectPreview } from "@/components/ProjectPreview";
import { PROJECTS } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-muted)] transition hover:text-[var(--text)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent)]">
              {project.category}
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              {project.title}
            </h1>
            <p className="mt-1 text-base text-[var(--text-muted)]">{project.subtitle}</p>
          </div>
          <Link
            href={project.demoPath}
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--accent-hover)]"
          >
            Launch Live Demo
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <Link
          href={project.demoPath}
          className="mt-8 block h-64 overflow-hidden rounded-2xl border border-[var(--border)] shadow-md sm:h-72"
        >
          <ProjectPreview type={project.previewType} />
        </Link>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-center"
            >
              <p className="text-2xl font-bold text-[var(--accent)]">{metric.value}</p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">{metric.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <h2 className="text-lg font-bold">The Challenge</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
              {project.problem}
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <h2 className="text-lg font-bold">The Solution</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
              {project.solution}
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-lg font-bold">Key Features Built</h2>
          <ul className="mt-4 space-y-3 text-sm text-[var(--text-muted)]">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border)] pt-5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1 text-xs font-medium text-[var(--text)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
