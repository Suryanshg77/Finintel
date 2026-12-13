"use client";

import { X } from "lucide-react";
import { EvalMetric } from "@/lib/types";

interface EvalModalProps {
  open: boolean;
  onClose: () => void;
  benchmarks: EvalMetric[];
}

export default function EvalModal({
  open,
  onClose,
  benchmarks
}: EvalModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
      <div className="bg-panel border border-border rounded-lg max-w-2xl w-full p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div>
            <h2 className="text-sm font-semibold text-white">
              finintel System Evaluation & Benchmark Matrix
            </h2>
            <p className="text-xs text-slate-400">
              Reproducible verification metrics across audited SEC filings
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-border text-slate-400">
                <th className="py-2 px-3">Evaluation Dimension</th>
                <th className="py-2 px-3">What is Measured</th>
                <th className="py-2 px-3 text-right">Benchmark</th>
                <th className="py-2 px-3">Verification Mechanism</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {benchmarks.map((b) => (
                <tr key={b.metric}>
                  <td className="py-2.5 px-3 font-medium text-white">
                    {b.metric}
                  </td>
                  <td className="py-2.5 px-3 text-slate-400">{b.measure}</td>
                  <td className="py-2.5 px-3 text-right font-mono text-emerald-400">
                    {b.score}
                  </td>
                  <td className="py-2.5 px-3 text-slate-300">{b.method}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}