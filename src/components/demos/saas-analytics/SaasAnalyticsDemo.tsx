"use client";

import {
  ArrowUpDown,
  BarChart3,
  Download,
  LayoutDashboard,
  Plus,
  Search,
  Settings,
  Trash2,
  TrendingUp,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DemoTopBar } from "@/components/DemoTopBar";
import { downloadCsv, formatCurrency, formatNumber } from "@/lib/utils";
import {
  ANALYTICS_SERIES,
  type CustomerRecord,
  type CustomerStatus,
  INITIAL_CUSTOMERS,
  type TimeRange,
} from "./data";

const STORAGE_KEY = "mp_pulsemetrics_customers_v1";
type SidebarTab = "overview" | "customers" | "revenue" | "settings";

export function SaasAnalyticsDemo() {
  const [tab, setTab] = useState<SidebarTab>("overview");
  const [range, setRange] = useState<TimeRange>("30D");
  const [customers, setCustomers] = useState<CustomerRecord[]>(INITIAL_CUSTOMERS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | CustomerStatus>("All");
  const [sortDesc, setSortDesc] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  // Form state for adding a customer
  const [company, setCompany] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [plan, setPlan] = useState<CustomerRecord["plan"]>("Pro");
  const [status, setStatus] = useState<CustomerStatus>("Active");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CustomerRecord[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCustomers(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persistCustomers = (next: CustomerRecord[]) => {
    setCustomers(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const activeData = ANALYTICS_SERIES[range];

  const filteredCustomers = useMemo(() => {
    return customers
      .filter((c) => {
        const matchesStatus = statusFilter === "All" || c.status === statusFilter;
        const q = search.trim().toLowerCase();
        const matchesQuery =
          !q ||
          c.company.toLowerCase().includes(q) ||
          c.contact.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q);
        return matchesStatus && matchesQuery;
      })
      .sort((a, b) => (sortDesc ? b.mrr - a.mrr : a.mrr - b.mrr));
  }, [customers, search, statusFilter, sortDesc]);

  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !contact.trim() || !email.trim()) return;
    const planMrr = plan === "Enterprise" ? 1200 : plan === "Pro" ? 390 : 99;
    const newRecord: CustomerRecord = {
      id: `CUS-${Math.floor(200 + Math.random() * 799)}`,
      company: company.trim(),
      contact: contact.trim(),
      email: email.trim(),
      plan,
      mrr: planMrr,
      status,
      joined: new Date().toISOString().slice(0, 10),
    };
    persistCustomers([newRecord, ...customers]);
    setCompany("");
    setContact("");
    setEmail("");
    setShowAddModal(false);
  };

  const handleDeleteCustomer = (id: string) => {
    persistCustomers(customers.filter((c) => c.id !== id));
  };

  const handleResetDemo = () => {
    persistCustomers(INITIAL_CUSTOMERS);
  };

  const handleExportCsv = () => {
    downloadCsv(
      "pulsemetrics-customers.csv",
      filteredCustomers.map((c) => ({
        ID: c.id,
        Company: c.company,
        Contact: c.contact,
        Email: c.email,
        Plan: c.plan,
        MRR_USD: c.mrr,
        Status: c.status,
        Joined: c.joined,
      }))
    );
  };

  const navItems: { id: SidebarTab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "customers", label: "Customers", icon: Users },
    { id: "revenue", label: "Revenue", icon: Wallet },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const statusBadge = (s: CustomerStatus) => {
    if (s === "Active") {
      return "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400";
    }
    if (s === "Trial") {
      return "bg-amber-500/15 text-amber-600 dark:text-amber-400";
    }
    return "bg-rose-500/15 text-rose-600 dark:text-rose-400";
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <DemoTopBar
        title="PulseMetrics"
        badge="SaaS Analytics Demo"
        note="Mock data persisted in localStorage"
      />

      <div className="mx-auto flex max-w-7xl flex-col lg:flex-row">
        {/* Sidebar */}
        <aside className="border-b border-[var(--border)] bg-[var(--surface)] p-4 lg:min-h-[calc(100vh-3.5rem)] lg:w-60 lg:border-b-0 lg:border-r">
          <div className="mb-4 hidden items-center gap-2 px-2 lg:flex">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <BarChart3 className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-bold leading-none">PulseMetrics</p>
              <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">Admin Workspace</p>
            </div>
          </div>

          <nav className="flex gap-1.5 overflow-x-auto lg:flex-col">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`inline-flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition cursor-pointer ${
                    active
                      ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                      : "text-[var(--text-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="mt-6 hidden rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5 lg:block">
            <p className="text-xs font-semibold">Live Customer MRR</p>
            <p className="mt-1 text-lg font-bold text-[var(--accent)]">
              {formatCurrency(
                customers
                  .filter((c) => c.status === "Active")
                  .reduce((sum, c) => sum + c.mrr, 0)
              )}
            </p>
            <p className="mt-1 text-[11px] text-[var(--text-muted)]">
              Calculated from {customers.filter((c) => c.status === "Active").length} active records
            </p>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight capitalize">{tab}</h1>
              <p className="text-sm text-[var(--text-muted)]">
                {activeData.label} · Interactive B2B SaaS reporting panel
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(["7D", "30D", "90D", "1Y"] as TimeRange[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRange(r)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    range === r
                      ? "bg-[var(--accent)] text-white"
                      : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {r}
                </button>
              ))}
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold transition hover:border-[var(--accent)] cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                Export CSV
              </button>
            </div>
          </div>

          {(tab === "overview" || tab === "revenue") && (
            <>
              {/* KPI Cards */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  { label: "Monthly Revenue", value: formatCurrency(activeData.mrr), delta: activeData.mrrDelta },
                  { label: "Active Users", value: formatNumber(activeData.users), delta: activeData.usersDelta },
                  { label: "Net Churn", value: activeData.churn, delta: activeData.churnDelta },
                  { label: "Avg. Revenue / User", value: formatCurrency(activeData.arpu), delta: activeData.arpuDelta },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
                  >
                    <div className="flex items-center justify-between text-xs font-medium text-[var(--text-muted)]">
                      <span>{kpi.label}</span>
                      <TrendingUp className="h-4 w-4 text-emerald-500" />
                    </div>
                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="text-2xl font-bold tracking-tight">{kpi.value}</span>
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                        {kpi.delta}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Charts */}
              <div className="mt-6 grid gap-6 xl:grid-cols-12">
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 xl:col-span-7">
                  <h2 className="text-sm font-bold">Revenue Growth</h2>
                  <p className="text-xs text-[var(--text-muted)]">Recurring revenue trend ({activeData.label})</p>
                  <div className="mt-4 h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={activeData.points}>
                        <defs>
                          <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.35} />
                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                        <YAxis stroke="#94a3b8" fontSize={12} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#0f172a",
                            borderColor: "#334155",
                            borderRadius: "10px",
                            color: "#f8fafc",
                            fontSize: "12px",
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="revenue"
                          stroke="#6366f1"
                          strokeWidth={2.5}
                          fillOpacity={1}
                          fill="url(#revGrad)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 xl:col-span-5">
                  <h2 className="text-sm font-bold">Active Users</h2>
                  <p className="text-xs text-[var(--text-muted)]">Signups &amp; retained accounts</p>
                  <div className="mt-4 h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={activeData.points}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                        <YAxis stroke="#94a3b8" fontSize={12} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#0f172a",
                            borderColor: "#334155",
                            borderRadius: "10px",
                            color: "#f8fafc",
                            fontSize: "12px",
                          }}
                        />
                        <Bar dataKey="users" fill="#10b981" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </>
          )}

          {(tab === "overview" || tab === "customers") && (
            <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] p-4 sm:p-5">
                <div>
                  <h2 className="text-base font-bold">Customer Directory</h2>
                  <p className="text-xs text-[var(--text-muted)]">
                    Showing {filteredCustomers.length} of {customers.length} accounts
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[var(--text-muted)]" />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search company or email..."
                      className="h-9 rounded-lg border border-[var(--border)] bg-[var(--bg)] pl-8 pr-3 text-xs outline-none focus:border-[var(--accent)]"
                    />
                  </div>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as "All" | CustomerStatus)}
                    className="h-9 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 text-xs outline-none focus:border-[var(--accent)]"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Active">Active</option>
                    <option value="Trial">Trial</option>
                    <option value="Churned">Churned</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => setShowAddModal(true)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 text-xs font-semibold text-white transition hover:bg-[var(--accent-hover)] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Customer
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-[var(--border)] bg-[var(--surface-muted)]/60 text-xs uppercase text-[var(--text-muted)]">
                    <tr>
                      <th className="px-4 py-3">Company</th>
                      <th className="px-4 py-3">Contact</th>
                      <th className="px-4 py-3">Plan</th>
                      <th className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => setSortDesc((v) => !v)}
                          className="inline-flex items-center gap-1 hover:text-[var(--text)] cursor-pointer"
                        >
                          MRR
                          <ArrowUpDown className="h-3 w-3" />
                        </button>
                      </th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]">
                    {filteredCustomers.map((c) => (
                      <tr key={c.id} className="hover:bg-[var(--surface-muted)]/40">
                        <td className="px-4 py-3 font-semibold">
                          <div>{c.company}</div>
                          <div className="text-[11px] font-normal text-[var(--text-muted)]">{c.id}</div>
                        </td>
                        <td className="px-4 py-3">
                          <div>{c.contact}</div>
                          <div className="text-[11px] text-[var(--text-muted)]">{c.email}</div>
                        </td>
                        <td className="px-4 py-3">{c.plan}</td>
                        <td className="px-4 py-3 font-semibold">{formatCurrency(c.mrr)}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${statusBadge(c.status)}`}>
                            {c.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => handleDeleteCustomer(c.id)}
                            title="Remove record"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-muted)] transition hover:bg-rose-500/10 hover:text-rose-500 cursor-pointer"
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

          {tab === "settings" && (
            <div className="mt-6 max-w-2xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <h2 className="text-base font-bold">Demo Workspace Settings</h2>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                All customer edits in this demo are saved locally in your browser via{" "}
                <code className="rounded bg-[var(--surface-muted)] px-1.5 py-0.5 text-xs">
                  localStorage
                </code>
                . No external backend or database is used.
              </p>
              <button
                type="button"
                onClick={handleResetDemo}
                className="mt-5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-500 transition hover:bg-rose-500/20 cursor-pointer"
              >
                Reset Sample Data to Defaults
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Add Customer Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Add Customer Account</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--surface-muted)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddCustomer} className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                  Company Name
                </label>
                <input
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Acme Robotics"
                  className="h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 text-sm outline-none focus:border-[var(--accent)]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                  Contact Person
                </label>
                <input
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Alex Morgan"
                  className="h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 text-sm outline-none focus:border-[var(--accent)]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                  Email
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@acmerobotics.io"
                  className="h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 text-sm outline-none focus:border-[var(--accent)]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                    Plan
                  </label>
                  <select
                    value={plan}
                    onChange={(e) => setPlan(e.target.value as CustomerRecord["plan"])}
                    className="h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 text-sm outline-none"
                  >
                    <option value="Starter">Starter ($99/mo)</option>
                    <option value="Pro">Pro ($390/mo)</option>
                    <option value="Enterprise">Enterprise ($1,200/mo)</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as CustomerStatus)}
                    className="h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 text-sm outline-none"
                  >
                    <option value="Active">Active</option>
                    <option value="Trial">Trial</option>
                    <option value="Churned">Churned</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-lg border border-[var(--border)] px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-hover)] cursor-pointer"
                >
                  Save Customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
