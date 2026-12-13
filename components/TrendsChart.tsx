"use client";

import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from "recharts";
import { AnnualMetric } from "@/lib/types";

interface TrendsChartProps {
  financials: AnnualMetric[];
  currency: string;
  ratios: {
    year: number;
    grossMargin: number;
    operatingMargin: number;
    netMargin: number;
  }[];
}

export default function TrendsChart({
  financials,
  currency,
  ratios
}: TrendsChartProps) {
  const isInr = currency === "INR";
  const divisor = isInr ? 1 : 1000;

  const merged = financials.map((f, idx) => ({
    year: f.year,
    Revenue: Number((f.revenue / divisor).toFixed(2)),
    GrossProfit: Number((f.grossProfit / divisor).toFixed(2)),
    OperatingIncome: Number((f.operatingIncome / divisor).toFixed(2)),
    GrossMarginPct: ratios[idx]?.grossMargin ?? 0,
    OperatingMarginPct: ratios[idx]?.operatingMargin ?? 0
  }));

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
      <div className="bg-panel border border-border rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
            5-Year Revenue & Operating Trajectory ({isInr ? "₹ Cr" : "$B"})
          </h3>
          <span className="text-[11px] text-slate-500">Audited Annual</span>
        </div>
        <div className="h-60">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={merged}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1C2538" />
              <XAxis dataKey="year" stroke="#64748B" fontSize={11} />
              <YAxis stroke="#64748B" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0D1322",
                  borderColor: "#1C2538",
                  fontSize: "12px"
                }}
              />
              <Legend wrapperStyle={{ fontSize: "11px" }} />
              <Bar dataKey="Revenue" fill="#2563EB" radius={[3, 3, 0, 0]} />
              <Bar dataKey="GrossProfit" fill="#10B981" radius={[3, 3, 0, 0]} />
              <Line
                type="monotone"
                dataKey="OperatingIncome"
                stroke="#F59E0B"
                strokeWidth={2}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-panel border border-border rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
            Margin Compression & Profitability Ratios (%)
          </h3>
          <span className="text-[11px] text-slate-500">Recalculated</span>
        </div>
        <div className="h-60">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={merged}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1C2538" />
              <XAxis dataKey="year" stroke="#64748B" fontSize={11} />
              <YAxis stroke="#64748B" fontSize={11} unit="%" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0D1322",
                  borderColor: "#1C2538",
                  fontSize: "12px"
                }}
              />
              <Legend wrapperStyle={{ fontSize: "11px" }} />
              <Line
                type="monotone"
                dataKey="GrossMarginPct"
                name="Gross Margin %"
                stroke="#10B981"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="OperatingMarginPct"
                name="Operating Margin %"
                stroke="#F43F5E"
                strokeWidth={2}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}