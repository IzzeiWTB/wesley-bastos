"use client";

import { useState } from "react";
import { ArrowRight, Layers } from "lucide-react";
import type { ArchitectureNode, Lang } from "@/data/portfolio";

export function ArchitectureExplorer({
  nodes,
  lang = "pt"
}: {
  nodes: ArchitectureNode[];
  lang?: Lang;
}) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? "");
  const activeNode = nodes.find((n) => n.id === selectedId) ?? nodes[0];
  const isEn = lang === "en";

  if (!activeNode) return null;

  return (
    <div className="arch-explorer">
      <div className="arch-nodes-row" role="tablist" aria-label={isEn ? "Architecture layers" : "Camadas da arquitetura"}>
        {nodes.map((node, index) => {
          const active = node.id === activeNode.id;
          return (
            <div key={node.id} className="arch-step-wrap">
              <button
                type="button"
                role="tab"
                aria-selected={active}
                className={`arch-node-card ${active ? "is-active" : ""}`}
                onClick={() => setSelectedId(node.id)}
              >
                <span className="arch-node-layer">{node.layer}</span>
                <strong className="arch-node-label">{node.label}</strong>
                <span className="arch-node-tech">{node.tech}</span>
              </button>
              {index < nodes.length - 1 && (
                <ArrowRight size={16} className="arch-connector" aria-hidden="true" />
              )}
            </div>
          );
        })}
      </div>

      <div className="arch-detail-panel" role="tabpanel">
        <div className="arch-detail-head">
          <div className="arch-detail-title">
            <Layers size={16} aria-hidden="true" />
            <span>{activeNode.label}</span>
          </div>
          <span className="v3-pill-badge">{activeNode.tech}</span>
        </div>
        <p className="arch-detail-copy">
          {isEn ? activeNode.summaryEn : activeNode.summaryPt}
        </p>
      </div>
    </div>
  );
}
