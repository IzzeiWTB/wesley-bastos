import { NextResponse } from "next/server";

export interface ServiceHealth {
  id: string;
  name: string;
  url: string;
  online: boolean;
  statusCode: number | null;
  latencyMs: number | null;
}

const TARGETS = [
  { id: "noria", name: "NORIA (noriasync.com.br)", url: "https://www.noriasync.com.br" },
  { id: "clareza", name: "Clareza (Vercel Demo)", url: "https://controle-despesas-mensais-rho.vercel.app/" },
  { id: "extracao", name: "LeilõesCaixa (App Extração)", url: "https://extracao-leilao.vercel.app/" }
] as const;

async function probeTarget(target: (typeof TARGETS)[number]): Promise<ServiceHealth> {
  const start = Date.now();
  try {
    const res = await fetch(target.url, {
      method: "GET",
      redirect: "follow",
      signal: AbortSignal.timeout(4500),
      headers: { "User-Agent": "wesley-bastos-status-probe/1.0" },
      cache: "no-store"
    });
    return {
      id: target.id,
      name: target.name,
      url: target.url,
      online: res.status >= 200 && res.status < 400,
      statusCode: res.status,
      latencyMs: Date.now() - start
    };
  } catch {
    return {
      id: target.id,
      name: target.name,
      url: target.url,
      online: false,
      statusCode: null,
      latencyMs: null
    };
  }
}

export async function GET() {
  const services = await Promise.all(TARGETS.map(probeTarget));
  return NextResponse.json(
    {
      services,
      checkedAt: new Date().toISOString()
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600"
      }
    }
  );
}
