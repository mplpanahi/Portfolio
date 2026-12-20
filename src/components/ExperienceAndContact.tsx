"use client";

import { Briefcase, Check, Copy, Github, GraduationCap, Linkedin, Mail } from "lucide-react";
import { useState } from "react";
import { EDUCATION, EXPERIENCE, PROFILE } from "@/data/portfolio";

export function ExperienceAndContact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section id="experience" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[var(--accent)]">About &amp; Background</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              Practical engineering focused on maintainability
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <div className="flex items-start gap-3">
                <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" />
                <div>
                  <p className="text-sm font-semibold">{EDUCATION.school}</p>
                  <p className="text-xs text-[var(--text-muted)]">{EDUCATION.degree}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[var(--accent)]">Work Experience</p>
            <div className="mt-4 space-y-6">
              {EXPERIENCE.map((job) => (
                <div
                  key={job.company}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                        <Briefcase className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold">{job.role}</h3>
                        <p className="text-sm font-medium text-[var(--text-muted)]">
                          {job.company} · {job.type}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1 text-xs font-medium text-[var(--text-muted)]">
                      {job.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm text-[var(--text-muted)]">
                    {job.highlights.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="border-t border-[var(--border)] bg-[var(--surface)]/70 py-20"
      >
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[var(--accent)]">Let&apos;s Work Together</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Need a reliable React &amp; Next.js developer?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-[var(--text-muted)] sm:text-base">
            I&apos;m open to freelance projects, contract roles, and remote collaboration with
            startups, agencies, and product teams worldwide.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--accent-hover)]"
            >
              <Mail className="h-4 w-4" />
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-500" />
                  Email Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[var(--text-muted)]" />
                  Copy Email
                </>
              )}
            </button>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
            >
              <Linkedin className="h-4 w-4 text-[var(--accent)]" />
              LinkedIn
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
            >
              <Github className="h-4 w-4 text-[var(--accent)]" />
              GitHub
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
