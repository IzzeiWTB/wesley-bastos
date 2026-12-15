"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Bot, CheckCircle2, Mic, Send, UserCheck } from "lucide-react";
import { NORIA_SCENARIOS, PROFILE_META, type Lang } from "@/data/portfolio";

type SimPhase = "incoming" | "transcribing" | "qualified" | "handoff";

export function NoriaSimulator({ lang }: { lang: Lang }) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [phase, setPhase] = useState<SimPhase>("qualified");
  const scenario = NORIA_SCENARIOS[scenarioIdx] ?? NORIA_SCENARIOS[0];

  useEffect(() => {
    setPhase("incoming");
    const t1 = window.setTimeout(() => setPhase("transcribing"), 420);
    const t2 = window.setTimeout(() => setPhase("qualified"), 1150);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [scenarioIdx]);

  const isEn = lang === "en";
  const stageColumns = [
    { id: "frio", label: isEn ? "Cold" : "Frio" },
    { id: "morno", label: isEn ? "Warm" : "Morno" },
    { id: "quente", label: isEn ? "Hot" : "Quente" },
    { id: "handoff", label: isEn ? "Human Handoff" : "Handoff" }
  ];

  const activeStage =
    phase === "handoff"
      ? "handoff"
      : phase === "incoming"
        ? "frio"
        : phase === "transcribing"
          ? "morno"
          : scenario.targetTemp === "Quente"
            ? "quente"
            : "morno";

  return (
    <section className="v3-section" id="simulador-noria" aria-labelledby="noria-sim-title">
      <div className="v3-container">
        <div className="v3-section-head">
          <div>
            <span className="v3-kicker">
              {isEn ? "Interactive Product Workbench" : "Simulador Interativo em Tempo Real"}
            </span>
            <h2 id="noria-sim-title" className="v3-h2">
              {isEn ? "See NORIA qualify a lead in under 30s" : "Veja a NORIA qualificar um lead em menos de 30s"}
            </h2>
          </div>
          <p className="v3-lead-muted">
            {isEn
              ? "Pick a real B2B scenario below to watch Official WhatsApp / Telegram ingestion, AI SDR scoring, and Kanban movement live."
              : "Escolha um cenário abaixo para simular a entrada no WhatsApp Oficial / Telegram, resposta da IA SDR e movimentação no Kanban."}
          </p>
        </div>

        <div className="noria-workbench">
          <div className="noria-tabs" role="tablist" aria-label={isEn ? "Simulation scenarios" : "Cenários de simulação"}>
            {NORIA_SCENARIOS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={scenarioIdx === idx}
                className={`noria-tab ${scenarioIdx === idx ? "is-active" : ""}`}
                onClick={() => setScenarioIdx(idx)}
              >
                {isEn ? item.labelEn : item.labelPt}
              </button>
            ))}
          </div>

          <div className="noria-split">
            {/* STREAM DE ATENDIMENTO */}
            <div className="noria-stream">
              <div className="noria-stream-bar">
                <div className="noria-stream-meta">
                  <span className="noria-channel-badge">{scenario.channel}</span>
                  <strong>{scenario.leadName}</strong>
                </div>
                <span className="noria-latency">
                  {isEn ? `AI SLA: ${scenario.latencyLabel}` : `Resposta IA: ${scenario.latencyLabel}`}
                </span>
              </div>

              <div className="noria-chat-body" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={scenario.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="noria-msg-stack"
                  >
                    <div className="noria-bubble noria-bubble-in">
                      <div className="noria-bubble-tag">
                        {scenario.isAudio ? <Mic size={13} aria-hidden="true" /> : <Send size={13} aria-hidden="true" />}
                        <span>{isEn ? "Customer" : "Lead"}</span>
                      </div>
                      <p>{isEn ? scenario.customerEn : scenario.customerPt}</p>
                    </div>

                    {scenario.isAudio && (phase === "transcribing" || phase === "qualified" || phase === "handoff") && (
                      <div className="noria-system-note">
                        {isEn ? scenario.transcriptionEn : scenario.transcriptionPt}
                      </div>
                    )}

                    {(phase === "qualified" || phase === "handoff") && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="noria-bubble noria-bubble-ai"
                      >
                        <div className="noria-bubble-tag">
                          <Bot size={13} aria-hidden="true" />
                          <span>NORIA AI SDR</span>
                        </div>
                        <p>{isEn ? scenario.aiReplyEn : scenario.aiReplyPt}</p>
                      </motion.div>
                    )}

                    {phase === "handoff" && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="noria-handoff-banner"
                      >
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>
                          {isEn
                            ? "Human rep assigned in 1 click with full conversation summary."
                            : "Atendente humano assumiu em 1 clique com histórico completo."}
                        </span>
                      </motion.div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* KANBAN & HANDOFF */}
            <div className="noria-kanban-pane">
              <div className="noria-kanban-head">
                <span className="v3-mono-label">NORIA Flow Kanban</span>
                <span className="noria-tenant-tag">
                  {isEn ? "Multi-tenant · LGPD" : "Multi-tenant · LGPD"}
                </span>
              </div>

              <div className="noria-kanban-cols">
                {stageColumns.map((col) => {
                  const hasCard = activeStage === col.id;
                  return (
                    <div key={col.id} className={`kanban-col ${hasCard ? "is-highlighted" : ""}`}>
                      <span className="kanban-col-title">{col.label}</span>
                      {hasCard ? (
                        <motion.div
                          layoutId="noria-lead-card"
                          className="kanban-lead-card"
                          transition={{ type: "spring", stiffness: 320, damping: 28 }}
                        >
                          <strong>{scenario.leadName.split(" · ")[0]}</strong>
                          <span>{isEn ? scenario.kanbanTagEn : scenario.kanbanTagPt}</span>
                        </motion.div>
                      ) : (
                        <div className="kanban-empty" />
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="noria-actions">
                <button
                  type="button"
                  className="v3-btn-accent"
                  onClick={() => setPhase((prev) => (prev === "handoff" ? "qualified" : "handoff"))}
                >
                  <UserCheck size={16} aria-hidden="true" />
                  <span>
                    {phase === "handoff"
                      ? isEn
                        ? "Reset AI Qualification"
                        : "Voltar para IA SDR"
                      : isEn
                        ? "Trigger 1-Click Handoff"
                        : "Simular Handoff 1 Clique"}
                  </span>
                </button>
                <a
                  href={PROFILE_META.noriaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v3-btn-ghost"
                >
                  <span>noriasync.com.br</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <Link href="/projetos/noria" className="v3-btn-ghost">
                  <span>{isEn ? "Architecture Case" : "Ver Arquitetura"}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
