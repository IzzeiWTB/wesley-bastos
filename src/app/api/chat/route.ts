import { NextRequest, NextResponse } from "next/server";
import type { Lang, Lens } from "@/data/portfolio";
import { runConcierge } from "@/lib/concierge";

interface ChatBody {
  message?: unknown;
  history?: unknown;
  lang?: unknown;
  lens?: unknown;
}

export async function POST(request: NextRequest) {
  let body: ChatBody;
  try {
    body = (await request.json()) as ChatBody;
  } catch {
    return NextResponse.json({ error: "Corpo JSON inválido." }, { status: 400 });
  }

  const rawMessage = typeof body.message === "string" ? body.message.trim() : "";
  if (!rawMessage) {
    return NextResponse.json({ error: "Informe uma pergunta antes de enviar." }, { status: 400 });
  }
  if (rawMessage.length > 600) {
    return NextResponse.json(
      { error: "Mensagem muito longa (máximo de 600 caracteres)." },
      { status: 400 }
    );
  }

  const lang: Lang = body.lang === "en" ? "en" : "pt";
  const lens: Lens = body.lens === "client" ? "client" : "recruiter";

  const history: Array<{ role: "user" | "assistant"; content: string }> = [];
  if (Array.isArray(body.history)) {
    for (const item of body.history.slice(-6)) {
      if (
        item &&
        typeof item === "object" &&
        ("role" in item ? item.role === "user" || item.role === "assistant" : false) &&
        "content" in item &&
        typeof item.content === "string"
      ) {
        const trimmed = item.content.trim().slice(0, 600);
        if (trimmed) {
          history.push({ role: item.role, content: trimmed });
        }
      }
    }
  }

  const result = await runConcierge(rawMessage, history, lang, lens);
  return NextResponse.json(result, {
    status: 200,
    headers: { "Cache-Control": "no-store" }
  });
}
