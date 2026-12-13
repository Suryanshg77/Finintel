"use client";

import { AnnualMetric } from "@/lib/types";

interface MetricsGridProps {
  latest: AnnualMetric;
  currency: string;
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
  latestRatio
}: MetricsGridProps) {
  const cards = [
    {
      label: `REVENUE (${latest.year})`,
      value: formatHeadline(latest.revenue, currency),
      sub:
        latestRatio.revenueYoY !== null
          ? `${latestRatio.revenueYoY >= 0 ? "+" : ""}${latestRatio.revenueYoY}% YoY`
          : "Base Year",
      positive: (latestRatio.revenueYoY ?? 0) >= 0,
      source: `${latest.sourceDoc} · ${latest.pageRef}`
    },
    {
      label: "GROSS PROFIT",
      value: formatHeadline(latest.grossProfit, currency),
      sub: `${latestRatio.grossMargin}% Gross Margin`,
      positive: latest.grossProfit >= 0,
      source: `${latest.sourceDoc} · ${latest.pageRef}`
    },
    {
      label: "EBITDA",
      value: formatHeadline(latest.ebitda, currency),
      sub: `${latestRatio.operatingMargin}% Operating Margin`,
      positive: latest.ebitda >= 0,
      source: `${latest.sourceDoc} · ${latest.pageRef}`
    },
    {
      label: "RECEIVABLES VELOCITY",
      value: `${latestRatio.dso} Days`,
      sub: `AR: ${formatHeadline(latest.receivables, currency)}`,
      positive: latestRatio.dso < 85,
      source: "Balance Sheet Calc"
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
      {cards.map((c) => (
        <div
          key={c.label}
          className="bg-panel border border-border rounded-lg p-4 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-medium tracking-wider text-slate-400">
              {c.label}
            </span>
            <span className="text-[10px] text-slate-500 font-mono truncate">
              {c.source}
            </span>
          </div>
          <div className="my-2 text-2xl font-semibold text-white tracking-tight">
            {c.value}
          </div>
          <div
            className={`text-xs font-medium ${
              c.positive ? "text-emerald-400" : "text-rose-400"
            }`}
          >
            {c.sub}
          </div>
        </div>
      ))}
    </div>
  );
}