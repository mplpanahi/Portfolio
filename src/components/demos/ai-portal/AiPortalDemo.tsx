"use client";

import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { DemoTopBar } from "@/components/DemoTopBar";
import { formatCurrency } from "@/lib/utils";

interface Invoice {
  id: string;
  client: string;
  project: string;
  amount: number;
  status: "Paid" | "Pending" | "In Progress";
  due: string;
}

interface SavedProposal {
  id: string;
  client: string;
  projectType: string;
  budget: string;
  content: string;
  createdAt: string;
}

const INVOICES_KEY = "mp_briefai_invoices_v1";
const PROPOSALS_KEY = "mp_briefai_proposals_v1";

const INITIAL_INVOICES: Invoice[] = [
  {
    id: "INV-2041",
    client: "Northwind Analytics",
    project: "Analytics Dashboard Redesign",
    amount: 3400,
    status: "Paid",
    due: "2026-12-01",
  },
  {
    id: "INV-2042",
    client: "Verge Logistics",
    project: "Next.js Customer Portal MVP",
    amount: 4800,
    status: "In Progress",
    due: "2026-12-28",
  },
  {
    id: "INV-2043",
    client: "Helios Health",
    project: "Performance Audit & Optimization",
    amount: 1650,
    status: "Pending",
    due: "2027-01-05",
  },
];

function buildProposalText(client: string, projectType: string, budget: string, notes: string) {
  return `# Project Proposal: ${projectType}
Prepared for: ${client || "Your Team"}
Prepared by: Mohammad Panahi — React & Next.js Developer

## 1. Executive Summary
Thank you for reaching out regarding your upcoming **${projectType}**. ${
    notes.trim() ||
    "Our goal is to deliver a fast, maintainable, and user-friendly frontend built with React, Next.js, and TypeScript."
  }

## 2. Proposed Scope & Deliverables
- Architecture setup using Next.js (App Router), TypeScript, and Tailwind CSS
- Responsive UI implementation matching your brand & design system (Light/Dark ready)
- Clean data layer, form validation, API integration, and export utilities as needed
- Performance tuning, cross-browser testing, and static/edge deployment guidance

## 3. Estimated Timeline & Investment
- **Target Investment:** ${budget}
- **Phase 1 (Week 1):** Architecture, design tokens, and core layout
- **Phase 2 (Weeks 2–3):** Interactive views, data tables, API integration & QA
- **Phase 3 (Week 4):** Final polish, feedback rounds, and production launch

## 4. Next Steps
Reply to confirm this scope or share your Figma/spec link so we can finalize milestones and kick off Sprint 1 immediately.`;
}

export function AiPortalDemo() {
  const [activeTab, setActiveTab] = useState<"generator" | "invoices">("generator");

  // Generator state
  const [clientName, setClientName] = useState("Acme SaaS Inc.");
  const [projectType, setProjectType] = useState("SaaS Admin Dashboard");
  const [budget, setBudget] = useState("$3,500 – $5,000");
  const [notes, setNotes] = useState(
    "We need a clean React & Next.js dashboard with role-based views, interactive charts, and CSV/PDF reporting."
  );
  const [output, setOutput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [copied, setCopied] = useState(false);
  const [savedProposals, setSavedProposals] = useState<SavedProposal[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Invoices state
  const [invoices, setInvoices] = useState<Invoice[]>(INITIAL_INVOICES);
  const [invClient, setInvClient] = useState("");
  const [invProject, setInvProject] = useState("");
  const [invAmount, setInvAmount] = useState("");

  useEffect(() => {
    try {
      const savedInv = localStorage.getItem(INVOICES_KEY);
      if (savedInv) setInvoices(JSON.parse(savedInv) as Invoice[]);
      const savedProp = localStorage.getItem(PROPOSALS_KEY);
      if (savedProp) setSavedProposals(JSON.parse(savedProp) as SavedProposal[]);
    } catch {
      // Ignore storage errors
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const persistInvoices = (next: Invoice[]) => {
    setInvoices(next);
    try {
      localStorage.setItem(INVOICES_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  const persistProposals = (next: SavedProposal[]) => {
    setSavedProposals(next);
    try {
      localStorage.setItem(PROPOSALS_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (timerRef.current) clearInterval(timerRef.current);

    const fullText = buildProposalText(clientName, projectType, budget, notes);
    const words = fullText.split(" ");
    let idx = 0;
    setOutput("");
    setIsStreaming(true);

    timerRef.current = setInterval(() => {
      idx += 3;
      const chunk = words.slice(0, idx).join(" ");
      setOutput(chunk);
      if (idx >= words.length) {
        if (timerRef.current) clearInterval(timerRef.current);
        setIsStreaming(false);
        const item: SavedProposal = {
          id: `PROP-${Date.now().toString().slice(-4)}`,
          client: clientName,
          projectType,
          budget,
          content: fullText,
          createdAt: new Date().toLocaleDateString("en-US"),
        };
        persistProposals([item, ...savedProposals].slice(0, 6));
      }
    }, 35);
  };

  const handleCopy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const cycleStatus = (id: string) => {
    const order: Invoice["status"][] = ["Pending", "In Progress", "Paid"];
    persistInvoices(
      invoices.map((inv) => {
        if (inv.id !== id) return inv;
        const nextIdx = (order.indexOf(inv.status) + 1) % order.length;
        return { ...inv, status: order[nextIdx] };
      })
    );
  };

  const handleAddInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(invAmount);
    if (!invClient.trim() || !invProject.trim() || !num || num <= 0) return;
    const next: Invoice = {
      id: `INV-${Math.floor(2100 + Math.random() * 800)}`,
      client: invClient.trim(),
      project: invProject.trim(),
      amount: num,
      status: "Pending",
      due: new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10),
    };
    persistInvoices([next, ...invoices]);
    setInvClient("");
    setInvProject("");
    setInvAmount("");
  };

  const paidTotal = invoices
    .filter((i) => i.status === "Paid")
    .reduce((sum, i) => sum + i.amount, 0);
  const outstandingTotal = invoices
    .filter((i) => i.status !== "Paid")
    .reduce((sum, i) => sum + i.amount, 0);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <DemoTopBar
        title="BriefAI Portal"
        badge="AI & Client Demo"
        note="Simulated streaming — no API key needed"
      />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Freelance &amp; Agency Workspace
            </h1>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Draft structured proposals with streaming UX and track client invoices in one place.
            </p>
          </div>

          <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1">
            <button
              type="button"
              onClick={() => setActiveTab("generator")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                activeTab === "generator"
                  ? "bg-violet-600 text-white"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Proposal Generator
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("invoices")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                activeTab === "invoices"
                  ? "bg-violet-600 text-white"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              Client Invoices ({invoices.length})
            </button>
          </div>
        </div>

        {activeTab === "generator" ? (
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleGenerate}
              className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 lg:col-span-5"
            >
              <h2 className="text-base font-bold">Project Brief Inputs</h2>

              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                  Client / Company Name
                </label>
                <input
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 text-sm outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                  Project Type
                </label>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 text-sm outline-none"
                >
                  <option>SaaS Admin Dashboard</option>
                  <option>Next.js Marketing &amp; Product Website</option>
                  <option>E-Commerce Storefront</option>
                  <option>Custom Client Portal MVP</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                  Estimated Budget
                </label>
                <input
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 text-sm outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                  Requirements Summary
                </label>
                <textarea
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3 text-sm outline-none focus:border-violet-500"
                />
              </div>

              <button
                type="submit"
                disabled={isStreaming}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:opacity-60 cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                {isStreaming ? "Streaming Proposal..." : "Generate Proposal Draft"}
              </button>

              {savedProposals.length > 0 && (
                <div className="border-t border-[var(--border)] pt-4">
                  <p className="text-xs font-semibold text-[var(--text-muted)]">Recent Drafts</p>
                  <div className="mt-2 space-y-1.5">
                    {savedProposals.map((draft) => (
                      <button
                        key={draft.id}
                        type="button"
                        onClick={() => setOutput(draft.content)}
                        className="flex w-full items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-left text-xs hover:border-violet-500 cursor-pointer"
                      >
                        <span className="truncate font-medium">
                          {draft.client} · {draft.projectType}
                        </span>
                        <span className="shrink-0 text-[10px] text-[var(--text-muted)]">
                          {draft.createdAt}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </form>

            <div className="flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 lg:col-span-7">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${isStreaming ? "bg-violet-500 animate-pulse" : "bg-emerald-500"}`} />
                  <h2 className="text-base font-bold">Generated Output</h2>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  disabled={!output}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-semibold disabled:opacity-40 hover:border-violet-500 cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? "Copied" : "Copy Markdown"}
                </button>
              </div>

              <div className="mt-4 flex-1 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap sm:text-sm min-h-[340px]">
                {output || (
                  <span className="text-[var(--text-muted)]">
                    Click &quot;Generate Proposal Draft&quot; to preview the streaming client-side AI
                    experience. Ready to connect to OpenAI or Gemini API routes in production.
                  </span>
                )}
                {isStreaming && <span className="ml-1 inline-block h-4 w-2 bg-violet-500 animate-pulse" />}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <p className="text-xs text-[var(--text-muted)]">Paid Invoices</p>
                <p className="mt-1 text-2xl font-bold text-emerald-500">{formatCurrency(paidTotal)}</p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <p className="text-xs text-[var(--text-muted)]">Outstanding Balance</p>
                <p className="mt-1 text-2xl font-bold text-amber-500">{formatCurrency(outstandingTotal)}</p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <p className="text-xs text-[var(--text-muted)]">Total Tracked</p>
                <p className="mt-1 text-2xl font-bold">{formatCurrency(paidTotal + outstandingTotal)}</p>
              </div>
            </div>

            <form
              onSubmit={handleAddInvoice}
              className="grid gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:grid-cols-4"
            >
              <input
                required
                value={invClient}
                onChange={(e) => setInvClient(e.target.value)}
                placeholder="Client name"
                className="h-10 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 text-xs outline-none"
              />
              <input
                required
                value={invProject}
                onChange={(e) => setInvProject(e.target.value)}
                placeholder="Project milestone"
                className="h-10 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 text-xs outline-none"
              />
              <input
                required
                type="number"
                min={1}
                value={invAmount}
                onChange={(e) => setInvAmount(e.target.value)}
                placeholder="Amount (USD)"
                className="h-10 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 text-xs outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-violet-600 px-4 text-xs font-semibold text-white hover:bg-violet-700 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Invoice
              </button>
            </form>

            <div className="overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="border-b border-[var(--border)] bg-[var(--surface-muted)]/60 text-xs uppercase text-[var(--text-muted)]">
                  <tr>
                    <th className="px-4 py-3">Invoice</th>
                    <th className="px-4 py-3">Client &amp; Project</th>
                    <th className="px-4 py-3">Due</th>
                    <th className="px-4 py-3">Amount</th>
                    <th className="px-4 py-3">Status (click to cycle)</th>
                    <th className="px-4 py-3 text-right">Delete</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {invoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-[var(--surface-muted)]/40">
                      <td className="px-4 py-3 font-mono text-xs font-semibold">{inv.id}</td>
                      <td className="px-4 py-3">
                        <div className="font-semibold">{inv.client}</div>
                        <div className="text-xs text-[var(--text-muted)]">{inv.project}</div>
                      </td>
                      <td className="px-4 py-3 text-xs text-[var(--text-muted)]">{inv.due}</td>
                      <td className="px-4 py-3 font-semibold">{formatCurrency(inv.amount)}</td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => cycleStatus(inv.id)}
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                            inv.status === "Paid"
                              ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                              : inv.status === "In Progress"
                              ? "bg-violet-500/15 text-violet-600 dark:text-violet-400"
                              : "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                          }`}
                        >
                          {inv.status === "Paid" ? (
                            <CheckCircle2 className="h-3 w-3" />
                          ) : (
                            <Clock className="h-3 w-3" />
                          )}
                          {inv.status}
                        </button>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => persistInvoices(invoices.filter((x) => x.id !== inv.id))}
                          className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-rose-500/10 hover:text-rose-500 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
