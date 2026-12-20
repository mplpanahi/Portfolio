import {
  BarChart3,
  CheckCircle2,
  FileText,
  ShoppingBag,
  Sparkles,
  TrendingUp,
} from "lucide-react";

export function ProjectPreview({ type }: { type: "analytics" | "storefront" | "ai-portal" }) {
  if (type === "analytics") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-4 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-200">
            <BarChart3 className="h-3.5 w-3.5" />
            PulseMetrics
          </div>
          <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
            +24.8% MRR
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "MRR", val: "$48.2k" },
            { label: "Users", val: "3,842" },
            { label: "Churn", val: "1.4%" },
          ].map((k) => (
            <div key={k.label} className="rounded-lg border border-white/10 bg-white/5 p-2">
              <p className="text-[10px] text-slate-300">{k.label}</p>
              <p className="text-sm font-bold">{k.val}</p>
            </div>
          ))}
        </div>

        <div className="flex items-end gap-1.5 h-16 px-1">
          {[32, 48, 42, 65, 58, 78, 72, 92, 84, 98].map((h, idx) => (
            <div
              key={idx}
              style={{ height: `${h}%` }}
              className="flex-1 rounded-t-sm bg-gradient-to-t from-indigo-500 to-sky-400/90"
            />
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] text-slate-300">
          <span className="inline-flex items-center gap-1">
            <TrendingUp className="h-3 w-3 text-emerald-400" /> Live Charts &amp; Table
          </span>
          <span>CSV Export</span>
        </div>
      </div>
    );
  }

  if (type === "storefront") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-900 p-4 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-200">
            <ShoppingBag className="h-3.5 w-3.5" />
            Aura Store
          </div>
          <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-medium">
            Cart (2)
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {[
            { name: "Studio Lamp", price: "$129", tag: "Minimal" },
            { name: "Mechanical Keycap", price: "$79", tag: "Workspace" },
          ].map((item) => (
            <div key={item.name} className="rounded-xl border border-white/10 bg-white/5 p-2.5">
              <div className="mb-2 h-12 rounded-lg bg-gradient-to-br from-emerald-400/30 to-teal-300/20 flex items-center justify-center text-[10px] font-medium text-emerald-100">
                {item.tag}
              </div>
              <p className="truncate text-[11px] font-semibold">{item.name}</p>
              <p className="text-[11px] text-emerald-300">{item.price}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] text-emerald-100">
          <span>Promo: WELCOME10</span>
          <span>Instant Checkout</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-violet-950 via-purple-900 to-slate-900 p-4 text-white">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-violet-200">
          <Sparkles className="h-3.5 w-3.5" />
          BriefAI Portal
        </div>
        <span className="rounded-full bg-violet-400/20 px-2 py-0.5 text-[10px] font-medium text-violet-200">
          Streaming UX
        </span>
      </div>

      <div className="space-y-2 rounded-xl border border-white/10 bg-white/5 p-3">
        <div className="flex items-center gap-1.5 text-[10px] text-violet-200">
          <FileText className="h-3 w-3" /> Proposal Draft · SaaS Redesign
        </div>
        <div className="space-y-1.5">
          <div className="h-2 w-11/12 rounded bg-white/25" />
          <div className="h-2 w-4/5 rounded bg-white/20" />
          <div className="h-2 w-2/3 rounded bg-violet-400/60" />
        </div>
      </div>

      <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[10px]">
        <span className="inline-flex items-center gap-1 text-emerald-300">
          <CheckCircle2 className="h-3 w-3" /> INV-2041 Paid
        </span>
        <span className="font-semibold">$3,400</span>
      </div>
    </div>
  );
}
