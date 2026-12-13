"use client";

import { AnnualMetric, LineItemMap } from "@/lib/types";

interface LedgerTableProps {
  financials: AnnualMetric[];
  currency: string;
  unitLabel: string;
  basis: string;
  lineItems: LineItemMap;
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
  basis,
  lineItems,
  ratios
}: LedgerTableProps) {
  const locale = currency === "INR" ? "en-IN" : "en-US";
  const unitSuffix = currency === "INR" ? "₹ Cr" : "$M";
  const fmt = (n: number) => n.toLocaleString(locale);
  const hasGrossRev = financials.some((f) => f.grossRevenue !== undefined);
  const hasConsolPat = financials.some(
    (f) => f.consolidatedNetProfit !== undefined
  );

  const rows = [
    ...(hasGrossRev
      ? [
          {
            label: `${lineItems.grossRevenue || "Value of sales and services"} (${unitSuffix})`,
            values: financials.map((f) =>
              f.grossRevenue !== undefined ? fmt(f.grossRevenue) : "—"
            )
          }
        ]
      : []),
    {
      label: `${lineItems.revenue} (${unitSuffix})`,
      values: financials.map((f) => fmt(f.revenue))
    },
    {
      label: `${lineItems.ebitda} (${unitSuffix})`,
      values: financials.map((f) => fmt(f.ebitda))
    },
    {
      label: `Operating Profit / EBIT (${unitSuffix})`,
      values: financials.map((f) => fmt(f.operatingIncome))
    },
    ...(hasConsolPat
      ? [
          {
            label: `${lineItems.consolidatedProfit || "Consolidated profit for the year"} (${unitSuffix})`,
            values: financials.map((f) =>
              f.consolidatedNetProfit !== undefined
                ? fmt(f.consolidatedNetProfit)
                : "—"
            )
          }
        ]
      : []),
    {
      label: `${lineItems.ownerProfit} (${unitSuffix})`,
      values: financials.map((f) => fmt(f.netIncome))
    },
    {
      label: `Net Cash from Operating Activities (${unitSuffix})`,
      values: financials.map((f) => fmt(f.operatingCashFlow))
    },
    {
      label: `${lineItems.receivables} (${unitSuffix})`,
      values: financials.map((f) => fmt(f.receivables))
    },
    {
      label: `${lineItems.inventory} (${unitSuffix})`,
      values: financials.map((f) => fmt(f.inventory))
    },
    {
      label: "Operating Margin (% of Rev from Ops)",
      values: ratios.map((r) => `${r.operatingMargin}%`)
    },
    {
      label: "Closing DSO (Closing AR / Rev from Ops × 365)",
      values: ratios.map((r) => `${r.dso}d`)
    }
  ];

  return (
    <div className="bg-panel border border-border rounded-lg overflow-hidden">
      <div className="px-4 py-3 border-b border-border flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
            Reconciled 5-Year Financial Ledger ({currency} in {unitLabel})
          </h3>
          <span className="text-[10px] px-2 py-0.5 rounded bg-blue-600/15 text-blue-300 border border-blue-500/30 font-mono">
            {basis}
          </span>
        </div>
        <span className="text-[11px] text-slate-500">
          Exact Line-Item Mapping · Annual Statements
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-border bg-obsidian/50 text-slate-400">
              <th className="py-2.5 px-4 font-medium">
                ANNUAL REPORT LINE ITEM
              </th>
              {financials.map((f) => (
                <th key={f.year} className="py-2.5 px-4 font-medium text-right">
                  <div>FY{f.year}</div>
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