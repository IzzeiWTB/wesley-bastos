"use client";

import { useEffect, useRef, useState } from "react";
import type { ConciergeLink } from "@/lib/concierge";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  links?: ConciergeLink[];
  mode?: "gemini" | "verified-kb";
}

const SUGGESTIONS = [
  "Como funciona a NORIA?",
  "Arquitetura do Clareza",
  "Qual sua stack principal?",
  "Disponibilidade e contato"
];

export function ConciergeWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Olá! Sou o assistente técnico do portfólio do Wesley. Pergunte sobre a arquitetura da NORIA, Clareza (Java 25 + MCP), projetos ou contratação.",
      links: [
        { label: "NORIA (noriasync.com.br)", href: "https://www.noriasync.com.br" },
        { label: "Currículo PDF", href: "/curriculo.pdf" }
      ]
    }
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  async function askQuestion(rawText: string) {
    const text = rawText.trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: nextHistory.slice(-4).map((m) => ({ role: m.role, content: m.content }))
        })
      });
      const data = (await res.json()) as {
        reply?: string;
        error?: string;
        links?: ConciergeLink[];
        mode?: "gemini" | "verified-kb";
      };

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content:
            data.reply ||
            data.error ||
            "Não consegui processar agora. Você pode chamar o Wesley direto no WhatsApp abaixo.",
          links: data.links,
          mode: data.mode
        }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          content: "Falha de conexão com /api/chat. Use os links diretos abaixo.",
          links: [
            { label: "Chamar no WhatsApp", href: "https://wa.me/5521967095989" },
            { label: "NORIA (SaaS)", href: "https://www.noriasync.com.br" }
          ]
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="concierge-root">
      {open && (
        <section
          className="concierge-drawer"
          role="dialog"
          aria-modal="false"
          aria-label="Assistente técnico IA do portfólio"
        >
          <header className="concierge-head">
            <div>
              <span className="concierge-kicker">VERCEL SERVERLESS · /api/chat</span>
              <h3>Wesley AI Concierge</h3>
            </div>
            <button
              type="button"
              className="concierge-close"
              onClick={() => setOpen(false)}
              aria-label="Fechar assistente"
            >
              ×
            </button>
          </header>

          <div className="concierge-suggestions">
            {SUGGESTIONS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="concierge-chip"
                onClick={() => askQuestion(prompt)}
                disabled={loading}
              >
                {prompt}
              </button>
            ))}
          </div>

          <div className="concierge-messages" ref={scrollRef} aria-live="polite">
            {messages.map((msg) => (
              <div key={msg.id} className={`concierge-msg concierge-msg-${msg.role}`}>
                <p>{msg.content}</p>
                {msg.links && msg.links.length > 0 && (
                  <div className="concierge-links">
                    {msg.links.map((link) => (
                      <a
                        key={`${msg.id}-${link.href}`}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="concierge-link-btn"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="concierge-msg concierge-msg-assistant">
                <p>Consultando arquitetura e projetos…</p>
              </div>
            )}
          </div>

          <form
            className="concierge-form"
            onSubmit={(e) => {
              e.preventDefault();
              void askQuestion(input);
            }}
          >
            <input
              type="text"
              value={input}
              maxLength={600}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pergunte sobre NORIA, Clareza, stack..."
              aria-label="Pergunta para o assistente do portfólio"
            />
            <button type="submit" disabled={loading || !input.trim()}>
              Enviar
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="concierge-fab"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
      >
        <span className="concierge-dot" aria-hidden="true">
          ✦
        </span>
        <span>{open ? "Fechar IA" : "Perguntar à IA"}</span>
      </button>
    </div>
  );
}
