"use client";

import { AnnualMetric, LineItemMap } from "@/lib/types";

interface MetricsGridProps {
  latest: AnnualMetric;
  currency: string;
  basis: string;
  lineItems: LineItemMap;
  latestRatio: {
    grossMargin: number;
    operatingMargin: number;
    roe: number;
    dso: number;
    revenueYoY: number | null;
  };
}

function formatHeadline(val: number, currency: string): string {
  if (currency === "INR") {
    return `₹${val.toLocaleString("en-IN")} Cr`;
  }
  return `$${(val / 1000).toFixed(2)}B`;
}

export default function MetricsGrid({
  latest,
  currency,
  basis,
  lineItems,
  latestRatio
}: MetricsGridProps) {
  const cards = [
    {
      label: `REVENUE FROM OPERATIONS (${latest.year})`,
      lineItem: lineItems.revenue,
      value: formatHeadline(latest.revenue, currency),
      sub:
        latest.grossRevenue
          ? `Gross Sales & Services: ${formatHeadline(latest.grossRevenue, currency)} (${latestRatio.revenueYoY !== null ? `${latestRatio.revenueYoY >= 0 ? "+" : ""}${latestRatio.revenueYoY}% YoY` : "Base"})`
          : latestRatio.revenueYoY !== null
          ? `${latestRatio.revenueYoY >= 0 ? "+" : ""}${latestRatio.revenueYoY}% YoY`
          : "Base Year",
      positive: (latestRatio.revenueYoY ?? 0) >= 0,
      source: `${latest.sourceDoc} · ${latest.pageRef}`
    },
    {
      label: "EBITDA",
      lineItem: lineItems.ebitda,
      value: formatHeadline(latest.ebitda, currency),
      sub: `${latestRatio.operatingMargin}% Operating Margin`,
      positive: latest.ebitda >= 0,
      source: `${latest.sourceDoc} · ${latest.pageRef}`
    },
    {
      label: "PROFIT ATTRIBUTABLE TO OWNERS",
      lineItem: lineItems.ownerProfit,
      value: formatHeadline(latest.netIncome, currency),
      sub: latest.consolidatedNetProfit
        ? `Consolidated PAT: ${formatHeadline(latest.consolidatedNetProfit, currency)}`
        : `${latestRatio.grossMargin}% Gross Margin`,
      positive: latest.netIncome >= 0,
      source: `${latest.sourceDoc} · ${latest.pageRef}`
    },
    {
      label: "CLOSING DSO (OPERATIONS BASIS)",
      lineItem: lineItems.receivables,
      value: `${latestRatio.dso} Days`,
      sub: `Closing AR: ${formatHeadline(latest.receivables, currency)}`,
      positive: latestRatio.dso < 85,
      source: "Closing AR / Rev from Ops"
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
      {cards.map((c) => (
        <div
          key={c.label}
          className="bg-panel border border-border rounded-lg p-4 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-semibold tracking-wider text-slate-400">
                {c.label}
              </span>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono shrink-0">
                {basis}
              </span>
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5 truncate" title={c.lineItem}>
              {c.lineItem}
            </div>
          </div>
          <div className="my-2 text-2xl font-semibold text-white tracking-tight">
            {c.value}
          </div>
          <div className="space-y-1">
            <div
              className={`text-xs font-medium ${
                c.positive ? "text-emerald-400" : "text-rose-400"
              }`}
            >
              {c.sub}
            </div>
            <div className="text-[10px] text-slate-500 font-mono truncate">
              {c.source}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}