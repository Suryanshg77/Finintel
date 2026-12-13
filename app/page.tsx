"use client";

import { useEffect, useState } from "react";
import { AnalysisResponse } from "@/lib/types";
import Sidebar from "@/components/Sidebar";
import MetricsGrid from "@/components/MetricsGrid";
import TrendsChart from "@/components/TrendsChart";
import LedgerTable from "@/components/LedgerTable";
import VerificationDrawer from "@/components/VerificationDrawer";
import EvalModal from "@/components/EvalModal";
import { Download } from "lucide-react";

export default function DashboardPage() {
  const [data, setData] = useState<AnalysisResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [evalOpen, setEvalOpen] = useState<boolean>(false);

  const loadCompany = async (query: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/analyze?company=${encodeURIComponent(query)}`
      );
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Failed to load company filings");
      } else {
        setData(json);
      }
    } catch {
      setError("Network error while querying verification engine.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCompany("RELIANCE");
  }, []);

  const exportReport = () => {
    if (!data) return;
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `finintel_${data.dossier.ticker}_verified_report.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const tierLabel = (tier: string) => {
    switch (tier) {
      case "AUDITED_ANNUAL_REPORT":
        return "Audited Annual Report";
      case "LIVE_SEC_XBRL":
        return "SEC EDGAR XBRL (Unparsed Prose)";
      default:
        return "Live Exchange Feed (Unverified Prose)";
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <Sidebar
        activeTicker={data?.dossier.ticker || "RELIANCE"}
        onSelectCompany={loadCompany}
        loading={loading}
        telemetry={
          data?.pipelineTelemetry || {
            extractionLatencyMs: 22,
            verificationPassRate: 100,
            dataCompleteness: 100
          }
        }
        onOpenEval={() => setEvalOpen(true)}
      />

      <main className="flex-1 p-4 lg:p-6 space-y-5 overflow-y-auto">
        {error && (
          <div className="bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs px-4 py-3 rounded-md">
            {error}
          </div>
        )}

        {loading && !data ? (
          <div className="text-xs text-slate-400 animate-pulse">
            Running deterministic verification pipeline...
          </div>
        ) : (
          data && (
            <>
              <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 text-xs font-mono font-bold bg-blue-600/20 text-blue-400 border border-blue-500/40 rounded">
                      {data.dossier.ticker}
                    </span>
                    <h1 className="text-lg font-semibold text-white">
                      {data.dossier.name}
                    </h1>
                    <span className="px-2 py-0.5 text-[10px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 rounded">
                      {data.dossier.basis} · {tierLabel(data.dossier.verificationTier)}
                    </span>
                    <span className="text-xs text-slate-500">
                      {data.dossier.cik}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    {data.dossier.sector} · 5-Year Longitudinal Verification (
                    {data.dossier.currency} in {data.dossier.unitLabel})
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={exportReport}
                    className="flex items-center gap-1.5 bg-panel hover:bg-slate-800 border border-border text-xs text-slate-200 px-3 py-1.5 rounded-md transition"
                  >
                    <Download className="w-3.5 h-3.5 text-blue-400" />
                    Export Verified Dossier
                  </button>
                </div>
              </header>

              <MetricsGrid
                latest={
                  data.dossier.financials[data.dossier.financials.length - 1]
                }
                currency={data.dossier.currency}
                basis={data.dossier.basis}
                lineItems={data.dossier.lineItems}
                latestRatio={data.ratios[data.ratios.length - 1]}
              />

              <TrendsChart
                financials={data.dossier.financials}
                currency={data.dossier.currency}
                ratios={data.ratios}
              />

              <VerificationDrawer
                findings={data.findings}
                entities={data.dossier.entities}
              />

              <LedgerTable
                financials={data.dossier.financials}
                currency={data.dossier.currency}
                unitLabel={data.dossier.unitLabel}
                basis={data.dossier.basis}
                lineItems={data.dossier.lineItems}
                ratios={data.ratios}
              />

              <footer className="pt-2 pb-4 flex items-center justify-between text-[11px] text-slate-600 border-t border-border/50">
                <span>
                  finintel · Deterministic Financial Research & Claim
                  Verification
                </span>
                <span>suryansh</span>
              </footer>
            </>
          )
        )}
      </main>

      <EvalModal
        open={evalOpen}
        onClose={() => setEvalOpen(false)}
        benchmarks={data?.benchmarks || []}
      />
    </div>
  );
}