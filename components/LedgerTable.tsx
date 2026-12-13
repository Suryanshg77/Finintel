"use client";

import { AnnualMetric } from "@/lib/types";

interface LedgerTableProps {
  financials: AnnualMetric[];
  currency: string;
  unitLabel: string;
  ratios: {
    year: number;
    grossMargin: number;
    operatingMargin: number;
    netMargin: number;
    dso: number;
    revenueYoY: number | null;
  }[];
}

export default function LedgerTable({
  financials,
  currency,
  unitLabel,
  ratios
}: LedgerTableProps) {
  const locale = currency === "INR" ? "en-IN" : "en-US";
  const unitSuffix = currency === "INR" ? "₹ Cr" : "$M";
  const fmt = (n: number) => n.toLocaleString(locale);

  const rows = [
    {
      label: `Revenue (${unitSuffix})`,
      values: financials.map((f) => fmt(f.revenue))
    },
    {
      label: `Cost of Goods Sold (${unitSuffix})`,
      values: financials.map((f) => fmt(f.cogs))
    },
    {
      label: `Gross Profit (${unitSuffix})`,
      values: financials.map((f) => fmt(f.grossProfit))
    },
    {
      label: `Operating Income (${unitSuffix})`,
      values: financials.map((f) => fmt(f.operatingIncome))
    },
    {
      label: `Net Income (${unitSuffix})`,
      values: financials.map((f) => fmt(f.netIncome))
    },
    {
      label: `Operating Cash Flow (${unitSuffix})`,
      values: financials.map((f) => fmt(f.operatingCashFlow))
    },
    {
      label: `Ending Inventory (${unitSuffix})`,
      values: financials.map((f) => fmt(f.inventory))
    },
    {
      label: "Gross Margin (%)",
      values: ratios.map((r) => `${r.grossMargin}%`)
    },
    {
      label: "DSO (Days)",
      values: ratios.map((r) => `${r.dso}d`)
    }
  ];

  return (
    <div className="bg-panel border border-border rounded-lg overflow-hidden">
      <div className="px-4 py-3 border-b border-border flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
          Normalized 5-Year Financial Ledger & Ratios ({currency} in {unitLabel})
        </h3>
        <span className="text-[11px] text-slate-500">
          Audited Annual Filings
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-border bg-obsidian/50 text-slate-400">
              <th className="py-2.5 px-4 font-medium">METRIC</th>
              {financials.map((f) => (
                <th key={f.year} className="py-2.5 px-4 font-medium text-right">
                  <div>{f.year}</div>
                  <div className="text-[10px] font-normal text-slate-500">
                    {f.pageRef}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {rows.map((row) => (
              <tr key={row.label} className="hover:bg-slate-800/30">
                <td className="py-2.5 px-4 font-medium text-slate-300">
                  {row.label}
                </td>
                {row.values.map((val, i) => (
                  <td
                    key={i}
                    className={`py-2.5 px-4 text-right font-mono ${
                      val.startsWith("-") ? "text-rose-400" : "text-slate-200"
                    }`}
                  >
                    {val}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}