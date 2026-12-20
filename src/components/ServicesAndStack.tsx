import { Code2, Layers, LayoutDashboard, Plug } from "lucide-react";
import { SERVICES, TECH_STACK } from "@/data/portfolio";

const ICONS = [LayoutDashboard, Code2, Layers, Plug];

export function ServicesAndStack() {
  return (
    <section
      id="services"
      className="border-y border-[var(--border)] bg-[var(--surface)]/60 py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-[var(--accent)]">What I Can Help With</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            Services tailored for startups &amp; product teams
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={service.title}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:border-[var(--accent)]"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold leading-snug">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-14">
          <h3 className="text-lg font-bold tracking-tight">Technical Stack &amp; Capabilities</h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_STACK.map((group) => (
              <div
                key={group.group}
                className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {group.group}
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[var(--text-muted)]">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
