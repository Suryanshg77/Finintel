"use client";

import { useState } from "react";
import {
  Search,
  ShieldCheck,
  FileText,
  CheckCircle2,
  BarChart3
} from "lucide-react";

interface SidebarProps {
  activeTicker: string;
  onSelectCompany: (query: string) => void;
  loading: boolean;
  telemetry: {
    extractionLatencyMs: number;
    verificationPassRate: number;
    dataCompleteness: number;
  };
  onOpenEval: () => void;
}

export default function Sidebar({
  activeTicker,
  onSelectCompany,
  loading,
  telemetry,
  onOpenEval
}: SidebarProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) onSelectCompany(query.trim());
  };

  return (
    <aside className="w-full lg:w-72 bg-panel border-b lg:border-b-0 lg:border-r border-border flex flex-col justify-between p-4 shrink-0">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400 font-bold text-sm">
              fi
            </div>
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-semibold tracking-tight text-white text-base uppercase">
                  FININTEL
                </span>
                <span className="text-[10px] font-normal text-slate-400">
                  - by Suryansh
                </span>
              </div>
              <span className="block text-[10px] text-slate-500 tracking-wider uppercase">
                Evidence Engine
              </span>
            </div>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            NSE · SEC
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-2">
          <label className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">
            Indian (NSE/BSE) or US Ticker
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. RELIANCE, TCS, INFY.NS, BA..."
              className="w-full bg-obsidian border border-border rounded-md pl-9 pr-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-medium py-2 rounded-md transition"
          >
            {loading ? "Fetching Filings..." : "Run Verification Pipeline"}
          </button>
        </form>

        <div className="space-y-2">
          <span className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">
            Quick Entities
          </span>
          <div className="grid grid-cols-2 gap-2">
            {[
              { ticker: "RELIANCE", label: "Reliance (NSE Audit)" },
              { ticker: "TCS", label: "TCS (NSE Audit)" },
              { ticker: "INFY.NS", label: "Infosys (Live NSE)" },
              { ticker: "HDFCBANK.NS", label: "HDFC Bank (Live)" },
              { ticker: "BA", label: "Boeing (SEC Audit)" },
              { ticker: "NVDA", label: "NVIDIA (SEC Audit)" }
            ].map((item) => (
              <button
                key={item.ticker}
                onClick={() => onSelectCompany(item.ticker)}
                className={`text-left p-2 rounded border text-xs transition ${
                  activeTicker === item.ticker.replace(/\.(NS|BO)$/, "")
                    ? "bg-blue-600/15 border-blue-500/50 text-white"
                    : "bg-obsidian/60 border-border text-slate-400 hover:text-slate-200"
                }`}
              >
                <div className="font-semibold truncate">{item.ticker}</div>
                <div className="text-[10px] text-slate-500 truncate">
                  {item.label}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-obsidian/80 border border-border rounded-md p-3 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-300 font-medium flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Pipeline Status
            </span>
            <span className="text-[10px] text-emerald-400 font-mono">
              {loading ? "SYNCING" : "READY"}
            </span>
          </div>
          <ul className="space-y-1.5 text-[11px] text-slate-400">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              NSE/BSE & SEC EDGAR Feeds
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              Deterministic Ratio Engine
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              MD&A Contradiction Audit
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              Page & Filing Grounding
            </li>
          </ul>
          <div className="pt-2 border-t border-border flex justify-between text-[11px] text-slate-500">
            <span>Latency: {telemetry.extractionLatencyMs}ms</span>
            <span>Pass: {telemetry.verificationPassRate}%</span>
          </div>
        </div>
      </div>

      <div className="pt-6 mt-6 border-t border-border space-y-3">
        <button
          onClick={onOpenEval}
          className="w-full flex items-center justify-center gap-2 bg-obsidian hover:bg-slate-900 border border-border text-slate-300 text-xs py-2 rounded-md transition"
        >
          <BarChart3 className="w-3.5 h-3.5 text-blue-400" />
          Evaluation Benchmarks
        </button>
        <div className="flex items-center justify-between text-[10px] text-slate-600 px-1">
          <span className="flex items-center gap-1">
            <FileText className="w-3 h-3" /> 5Y Filings
          </span>
          <span>by suryansh</span>
        </div>
      </div>
    </aside>
  );
}