"use client";

import { useEffect, useState } from "react";
import { FileSearch, HelpCircle, Network } from "lucide-react";
import { KnowledgeEdge, KnowledgeNode, VerifiedFinding } from "@/lib/types";

interface VerificationDrawerProps {
  findings: VerifiedFinding[];
  entities: {
    nodes: KnowledgeNode[];
    edges: KnowledgeEdge[];
  };
}

export default function VerificationDrawer({
  findings,
  entities
}: VerificationDrawerProps) {
  const [filter, setFilter] = useState<string>("ALL");
  const [selectedFinding, setSelectedFinding] =
    useState<VerifiedFinding | null>(findings[0] || null);
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedFinding(findings[0] || null);
    setFilter("ALL");
    setActiveNodeId(null);
  }, [findings, entities]);

  const visible =
    filter === "ALL"
      ? findings
      : findings.filter((f) => f.category === filter);

  const nodeMap = new Map(entities.nodes.map((n) => [n.id, n]));
  const rootNode = entities.nodes[0];
  const satelliteNodes = entities.nodes.slice(1);

  const layoutNodes = [
    ...(rootNode ? [{ ...rootNode, x: 74, y: 115 }] : []),
    ...satelliteNodes.map((n, idx) => {
      const count = satelliteNodes.length;
      const step = count > 1 ? 176 / (count - 1) : 0;
      const y = count > 1 ? 27 + idx * step : 115;
      return { ...n, x: 256, y };
    })
  ];

  const posMap = new Map(layoutNodes.map((n) => [n.id, { x: n.x, y: n.y }]));

  const nodeColor = (type: KnowledgeNode["type"]) => {
    switch (type) {
      case "ENTITY":
        return { fill: "#1E3A8A", stroke: "#3B82F6", text: "#DBEAFE" };
      case "METRIC":
        return { fill: "#064E3B", stroke: "#10B981", text: "#D1FAE5" };
      case "RISK":
        return { fill: "#7F1D1D", stroke: "#F43F5E", text: "#FFE4E6" };
      case "FILING":
        return { fill: "#312E81", stroke: "#818CF8", text: "#E0E7FF" };
    }
  };

  const badgeStyle = (cat: VerifiedFinding["category"]) => {
    switch (cat) {
      case "CONTRADICTION":
        return "bg-rose-500/15 text-rose-400 border-rose-500/30";
      case "ANOMALY":
        return "bg-amber-500/15 text-amber-400 border-amber-500/30";
      case "VERIFIED_CLAIM":
        return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
      case "RISK_FACTOR":
        return "bg-blue-500/15 text-blue-400 border-blue-500/30";
    }
  };

  const activeNode = activeNodeId ? nodeMap.get(activeNodeId) : null;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
      <div className="xl:col-span-2 bg-panel border border-border rounded-lg p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Evidence Verification & Contradiction Audit
            </h3>
            <p className="text-[11px] text-slate-500">
              Every claim is cross-checked against audited statements
            </p>
          </div>
          <div className="flex gap-1.5 text-[11px] flex-wrap">
            {[
              "ALL",
              "CONTRADICTION",
              "ANOMALY",
              "VERIFIED_CLAIM",
              "RISK_FACTOR"
            ].map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-2.5 py-1 rounded border transition ${
                  filter === tab
                    ? "bg-blue-600/20 border-blue-500/50 text-white"
                    : "bg-obsidian border-border text-slate-400 hover:text-slate-200"
                }`}
              >
                {tab.replace("_", " ")}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          {visible.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedFinding(item)}
              className={`p-3.5 rounded-lg border cursor-pointer transition ${
                selectedFinding?.id === item.id
                  ? "bg-slate-900/90 border-blue-500/60"
                  : "bg-obsidian/70 border-border hover:border-slate-700"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${badgeStyle(
                      item.category
                    )}`}
                  >
                    {item.category.replace("_", " ")}
                  </span>
                  <h4 className="text-sm font-medium text-white">
                    {item.title}
                  </h4>
                </div>
                <span className="text-[11px] font-mono text-slate-400 shrink-0">
                  Conf: {(item.confidenceScore * 100).toFixed(0)}%
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                {item.summary}
              </p>
              <div className="mt-2.5 pt-2 border-t border-border/60 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 font-mono">
                <span>Proof: {item.calculatedProof}</span>
                <span className="text-blue-400">
                  [{item.citation.document} · {item.citation.page}]
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {selectedFinding && (
          <div className="bg-panel border border-border rounded-lg p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400">
              <FileSearch className="w-4 h-4" />
              Source Grounding Inspector
            </div>
            <div className="text-sm font-medium text-white">
              {selectedFinding.title}
            </div>
            <div className="bg-obsidian border border-border rounded p-3 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Document:</span>
                <span className="font-mono text-slate-200">
                  {selectedFinding.citation.document}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Page Anchor:</span>
                <span className="font-mono text-blue-400">
                  {selectedFinding.citation.page}
                </span>
              </div>
              {selectedFinding.citation.table && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Table:</span>
                  <span className="text-slate-300 text-right">
                    {selectedFinding.citation.table}
                  </span>
                </div>
              )}
              <div className="pt-2 border-t border-border">
                <span className="text-slate-500 block mb-1">
                  Verification Formula:
                </span>
                <code className="text-[11px] text-emerald-400 block bg-panel p-1.5 rounded">
                  {selectedFinding.formulaUsed}
                </code>
              </div>
            </div>

            {selectedFinding.citation.verbatimQuote && (
              <div className="bg-obsidian/80 border-l-2 border-amber-500 p-2.5 text-xs text-slate-300 italic">
                &ldquo;{selectedFinding.citation.verbatimQuote}&rdquo;
              </div>
            )}

            {selectedFinding.uncertaintyNote && (
              <div className="bg-amber-500/10 border border-amber-500/30 rounded p-2.5 flex gap-2 text-xs text-amber-200">
                <HelpCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block text-amber-300">
                    Uncertainty Bound
                  </span>
                  {selectedFinding.uncertaintyNote}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="bg-panel border border-border rounded-lg p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
              <Network className="w-4 h-4 text-emerald-400" />
              Entity & Risk Knowledge Graph
            </div>
            <span className="text-[10px] text-slate-500">
              {entities.nodes.length} nodes · {entities.edges.length} edges
            </span>
          </div>

          <div className="bg-obsidian border border-border rounded-md p-2">
            <svg viewBox="0 0 340 230" className="w-full h-52 select-none">
              <defs>
                <marker
                  id="arrow"
                  viewBox="0 0 10 10"
                  refX="22"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
                </marker>
              </defs>

              {entities.edges.map((edge, idx) => {
                const s = posMap.get(edge.source);
                const t = posMap.get(edge.target);
                if (!s || !t) return null;
                const isHighlighted =
                  activeNodeId === edge.source || activeNodeId === edge.target;
                const midX = (s.x + t.x) / 2;
                const midY = (s.y + t.y) / 2 - 4;
                return (
                  <g key={idx}>
                    <line
                      x1={s.x}
                      y1={s.y}
                      x2={t.x}
                      y2={t.y}
                      stroke={isHighlighted ? "#3B82F6" : "#334155"}
                      strokeWidth={isHighlighted ? 1.8 : 1.2}
                      markerEnd="url(#arrow)"
                    />
                    <text
                      x={midX}
                      y={midY}
                      textAnchor="middle"
                      fill={isHighlighted ? "#93C5FD" : "#64748B"}
                      fontSize="7.5"
                      fontFamily="monospace"
                    >
                      {edge.relation}
                    </text>
                  </g>
                );
              })}

              {layoutNodes.map((node) => {
                const style = nodeColor(node.type);
                const selected = activeNodeId === node.id;
                return (
                  <g
                    key={node.id}
                    onClick={() =>
                      setActiveNodeId(selected ? null : node.id)
                    }
                    className="cursor-pointer"
                  >
                    <rect
                      x={node.x - 54}
                      y={node.y - 13}
                      width="108"
                      height="26"
                      rx="5"
                      fill={style.fill}
                      stroke={selected ? "#FFFFFF" : style.stroke}
                      strokeWidth={selected ? 1.8 : 1.2}
                    />
                    <text
                      x={node.x}
                      y={node.y + 3}
                      textAnchor="middle"
                      fill={style.text}
                      fontSize="8.5"
                      fontWeight="600"
                    >
                      {node.label.length > 18
                        ? `${node.label.slice(0, 17)}…`
                        : node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {activeNode && (
            <div className="bg-obsidian border border-blue-500/40 rounded px-2.5 py-2 text-xs flex items-center justify-between">
              <span className="text-white font-medium">{activeNode.label}</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                {activeNode.type}
              </span>
            </div>
          )}

          <div className="space-y-1.5">
            {entities.edges.map((edge, idx) => {
              const srcLabel = nodeMap.get(edge.source)?.label || edge.source;
              const tgtLabel = nodeMap.get(edge.target)?.label || edge.target;
              return (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-2 text-[11px] bg-obsidian border border-border rounded px-2.5 py-1.5"
                >
                  <span className="text-blue-400 font-medium truncate">
                    {srcLabel}
                  </span>
                  <span className="text-slate-500 font-mono text-[9px] shrink-0">
                    {edge.relation}
                  </span>
                  <span className="text-emerald-400 font-medium truncate text-right">
                    {tgtLabel}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}