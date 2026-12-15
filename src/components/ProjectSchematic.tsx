import type { ArtKind } from "@/data/portfolio";

export function ProjectSchematic({ kind }: { kind: ArtKind }) {
  switch (kind) {
    case "noria":
      return (
        <svg viewBox="0 0 880 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arquitetura da plataforma NORIA: WhatsApp Oficial, IA SDR e CRM Kanban">
          <rect width="880" height="300" fill="#070B14" />
          <g opacity="0.14" stroke="#00F0FF" strokeWidth="1">
            <line x1="0" y1="75" x2="880" y2="75" />
            <line x1="0" y1="150" x2="880" y2="150" />
            <line x1="0" y1="225" x2="880" y2="225" />
            <line x1="220" y1="0" x2="220" y2="300" />
            <line x1="440" y1="0" x2="440" y2="300" />
            <line x1="660" y1="0" x2="660" y2="300" />
          </g>
          <rect x="34" y="40" width="210" height="220" rx="16" fill="#0D1526" stroke="#00F0FF" strokeWidth="2" />
          <rect x="54" y="64" width="170" height="36" rx="10" fill="#092933" stroke="#00F0FF" />
          <rect x="54" y="114" width="170" height="52" rx="10" fill="#132038" />
          <rect x="54" y="180" width="170" height="54" rx="10" fill="#102924" stroke="#25D366" />
          <path d="M244 150 L292 150" stroke="#00F0FF" strokeWidth="3" strokeDasharray="6 5" />
          <rect x="292" y="40" width="240" height="220" rx="16" fill="#0D1526" stroke="#FF4D1A" strokeWidth="2" />
          <rect x="314" y="64" width="196" height="36" rx="10" fill="#2A1614" stroke="#FF4D1A" />
          <rect x="314" y="114" width="92" height="60" rx="10" fill="#132038" />
          <rect x="418" y="114" width="92" height="60" rx="10" fill="#132038" />
          <rect x="314" y="188" width="196" height="46" rx="10" fill="#0A2E38" stroke="#00F0FF" />
          <path d="M532 150 L580 150" stroke="#FF4D1A" strokeWidth="3" strokeDasharray="6 5" />
          <rect x="580" y="40" width="266" height="220" rx="16" fill="#0D1526" stroke="#00F0FF" strokeWidth="2" />
          <rect x="600" y="64" width="70" height="172" rx="10" fill="#132038" stroke="#2D3E5E" />
          <rect x="678" y="64" width="70" height="172" rx="10" fill="#132038" stroke="#00F0FF" />
          <rect x="756" y="64" width="70" height="172" rx="10" fill="#1A1525" stroke="#FF4D1A" />
          <text x="68" y="87" fill="#00F0FF" fontFamily="monospace" fontSize="13" fontWeight="700">WHATSAPP OFICIAL</text>
          <text x="72" y="144" fill="#F4F7FB" fontFamily="monospace" fontSize="12" fontWeight="700">AUDIO TRANSCRITO</text>
          <text x="74" y="212" fill="#4ADE80" fontFamily="monospace" fontSize="12" fontWeight="700">HANDOFF 1 CLIQUE</text>
          <text x="344" y="87" fill="#FF8A6B" fontFamily="monospace" fontSize="13" fontWeight="700">NORIA IA SDR</text>
          <text x="330" y="148" fill="#00F0FF" fontFamily="monospace" fontSize="12" fontWeight="700">&lt; 30S</text>
          <text x="434" y="148" fill="#F4F7FB" fontFamily="monospace" fontSize="12" fontWeight="700">24 / 7</text>
          <text x="334" y="216" fill="#00F0FF" fontFamily="monospace" fontSize="12" fontWeight="700">MULTI-TENANT LGPD</text>
          <text x="614" y="88" fill="#98A7BF" fontFamily="monospace" fontSize="11" fontWeight="700">FRIO</text>
          <text x="688" y="88" fill="#00F0FF" fontFamily="monospace" fontSize="11" fontWeight="700">MORNO</text>
          <text x="764" y="88" fill="#FF8A6B" fontFamily="monospace" fontSize="11" fontWeight="700">QUENTE</text>
        </svg>
      );
    case "clareza":
      return (
        <svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama de interface do sistema Clareza">
          <rect width="600" height="320" fill="#060A14" />
          <g opacity="0.16" stroke="#00F0FF" strokeWidth="1">
            <line x1="0" y1="80" x2="600" y2="80" />
            <line x1="0" y1="160" x2="600" y2="160" />
            <line x1="0" y1="240" x2="600" y2="240" />
            <line x1="150" y1="0" x2="150" y2="320" />
            <line x1="300" y1="0" x2="300" y2="320" />
            <line x1="450" y1="0" x2="450" y2="320" />
          </g>
          <rect x="44" y="40" width="330" height="240" rx="16" fill="#0D1526" stroke="#1E304F" strokeWidth="2" />
          <rect x="66" y="64" width="110" height="14" rx="7" fill="#00F0FF" opacity="0.9" />
          <rect x="66" y="96" width="132" height="58" rx="10" fill="#132038" stroke="#00F0FF" strokeOpacity="0.45" />
          <rect x="214" y="96" width="138" height="58" rx="10" fill="#132038" stroke="#FF4D1A" strokeOpacity="0.5" />
          <polyline points="72,235 125,205 178,218 236,176 292,188 342,148" fill="none" stroke="#00F0FF" strokeWidth="4" strokeLinecap="round" />
          <circle cx="342" cy="148" r="6" fill="#FF4D1A" />
          <rect x="404" y="58" width="150" height="204" rx="22" fill="#101A2F" stroke="#00F0FF" strokeWidth="2" />
          <rect x="446" y="72" width="66" height="6" rx="3" fill="#293B5C" />
          <rect x="424" y="102" width="110" height="44" rx="10" fill="#0A2E38" stroke="#00F0FF" strokeOpacity="0.6" />
          <rect x="424" y="162" width="110" height="24" rx="8" fill="#1E2C47" />
          <rect x="424" y="198" width="110" height="40" rx="10" fill="#2A1614" stroke="#FF4D1A" />
          <text x="76" y="128" fill="#F4F7FB" fontFamily="monospace" fontSize="14" fontWeight="700">JAVA 25</text>
          <text x="226" y="128" fill="#F4F7FB" fontFamily="monospace" fontSize="14" fontWeight="700">NEON DB</text>
          <text x="438" y="129" fill="#00F0FF" fontFamily="monospace" fontSize="12" fontWeight="700">APK + PWA</text>
          <text x="442" y="222" fill="#FF8A6B" fontFamily="monospace" fontSize="11" fontWeight="700">MCP WPP</text>
        </svg>
      );
    case "extracao":
      return (
        <svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arquitetura SaaS e API do App Extração">
          <rect width="600" height="320" fill="#080B14" />
          <rect x="36" y="54" width="150" height="212" rx="14" fill="#111829" stroke="#2D3E5E" strokeWidth="2" />
          <rect x="54" y="78" width="114" height="24" rx="6" fill="#FF4D1A" opacity="0.9" />
          <rect x="54" y="118" width="114" height="32" rx="8" fill="#19233A" />
          <rect x="54" y="162" width="114" height="32" rx="8" fill="#19233A" />
          <rect x="54" y="206" width="114" height="32" rx="8" fill="#0E2C36" stroke="#00F0FF" />
          <path d="M186 160 L236 160" stroke="#00F0FF" strokeWidth="3" strokeDasharray="6 5" />
          <rect x="236" y="74" width="144" height="172" rx="16" fill="#101829" stroke="#00F0FF" strokeWidth="2" />
          <rect x="256" y="100" width="104" height="30" rx="8" fill="#092933" />
          <rect x="256" y="146" width="104" height="30" rx="8" fill="#19233A" />
          <rect x="256" y="192" width="104" height="30" rx="8" fill="#2A1614" />
          <path d="M380 160 L426 160" stroke="#FF4D1A" strokeWidth="3" strokeDasharray="6 5" />
          <rect x="426" y="60" width="138" height="90" rx="14" fill="#111829" stroke="#00F0FF" />
          <rect x="426" y="170" width="138" height="90" rx="14" fill="#111829" stroke="#FF4D1A" />
          <text x="64" y="94" fill="#080B14" fontFamily="monospace" fontSize="12" fontWeight="700">NEXT.JS 14</text>
          <text x="66" y="226" fill="#00F0FF" fontFamily="monospace" fontSize="12" fontWeight="700">MERCADO PAGO</text>
          <text x="268" y="120" fill="#00F0FF" fontFamily="monospace" fontSize="12" fontWeight="700">FASTAPI KEY</text>
          <text x="268" y="166" fill="#F4F7FB" fontFamily="monospace" fontSize="12" fontWeight="700">SELENIUM</text>
          <text x="276" y="212" fill="#FF8A6B" fontFamily="monospace" fontSize="12" fontWeight="700">DOCKER</text>
          <text x="448" y="110" fill="#F4F7FB" fontFamily="monospace" fontSize="12" fontWeight="700">SUPABASE RLS</text>
          <text x="462" y="220" fill="#FF8A6B" fontFamily="monospace" fontSize="12" fontWeight="700">RESEND MAIL</text>
        </svg>
      );
    case "mcp":
      return (
        <svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Topologia do Projeto-MCP-N8N">
          <rect width="600" height="320" fill="#050811" />
          <circle cx="300" cy="160" r="64" fill="#0B1B29" stroke="#00F0FF" strokeWidth="3" />
          <circle cx="300" cy="160" r="96" fill="none" stroke="#00F0FF" strokeOpacity="0.24" strokeDasharray="8 6" />
          <line x1="150" y1="84" x2="248" y2="128" stroke="#00F0FF" strokeWidth="2" />
          <line x1="150" y1="236" x2="248" y2="192" stroke="#FF4D1A" strokeWidth="2" />
          <line x1="450" y1="84" x2="352" y2="128" stroke="#00F0FF" strokeWidth="2" />
          <line x1="450" y1="236" x2="352" y2="192" stroke="#FF4D1A" strokeWidth="2" />
          <rect x="44" y="54" width="142" height="58" rx="12" fill="#0F172A" stroke="#00F0FF" />
          <rect x="44" y="208" width="142" height="58" rx="12" fill="#0F172A" stroke="#FF4D1A" />
          <rect x="414" y="54" width="142" height="58" rx="12" fill="#0F172A" stroke="#00F0FF" />
          <rect x="414" y="208" width="142" height="58" rx="12" fill="#0F172A" stroke="#FF4D1A" />
          <text x="266" y="156" fill="#00F0FF" fontFamily="monospace" fontSize="14" fontWeight="700">MCP HUB</text>
          <text x="266" y="176" fill="#F4F7FB" fontFamily="monospace" fontSize="11">ARM A1</text>
          <text x="72" y="88" fill="#F4F7FB" fontFamily="monospace" fontSize="13" fontWeight="700">N8N FLOWS</text>
          <text x="64" y="242" fill="#FF8A6B" fontFamily="monospace" fontSize="13" fontWeight="700">EVOLUTION API</text>
          <text x="438" y="88" fill="#F4F7FB" fontFamily="monospace" fontSize="13" fontWeight="700">VAULTWARDEN</text>
          <text x="430" y="242" fill="#FF8A6B" fontFamily="monospace" fontSize="13" fontWeight="700">PG + REDIS</text>
        </svg>
      );
    case "dark":
      return (
        <svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Linha do tempo do pipeline Projeto Dark">
          <rect width="600" height="320" fill="#060913" />
          <rect x="46" y="42" width="508" height="74" rx="14" fill="#0E1526" stroke="#22324F" />
          <rect x="68" y="64" width="110" height="30" rx="8" fill="#00F0FF" />
          <rect x="196" y="64" width="110" height="30" rx="8" fill="#17243D" stroke="#00F0FF" />
          <rect x="324" y="64" width="100" height="30" rx="8" fill="#17243D" stroke="#FF4D1A" />
          <rect x="442" y="64" width="90" height="30" rx="8" fill="#FF4D1A" />
          <rect x="46" y="138" width="508" height="140" rx="14" fill="#0D1322" stroke="#22324F" />
          <rect x="68" y="162" width="210" height="22" rx="6" fill="#09313B" stroke="#00F0FF" />
          <rect x="288" y="162" width="244" height="22" rx="6" fill="#14293D" stroke="#00F0FF" />
          <rect x="68" y="198" width="140" height="22" rx="6" fill="#2E1814" stroke="#FF4D1A" />
          <rect x="218" y="198" width="180" height="22" rx="6" fill="#2E1814" stroke="#FF4D1A" />
          <rect x="408" y="198" width="124" height="22" rx="6" fill="#2E1814" stroke="#FF4D1A" />
          <rect x="68" y="234" width="464" height="22" rx="6" fill="#1B253A" />
          <text x="82" y="84" fill="#060913" fontFamily="monospace" fontSize="12" fontWeight="700">GEMINI API</text>
          <text x="212" y="84" fill="#00F0FF" fontFamily="monospace" fontSize="12" fontWeight="700">EDGE-TTS</text>
          <text x="344" y="84" fill="#FF8A6B" fontFamily="monospace" fontSize="12" fontWeight="700">FFMPEG</text>
          <text x="454" y="84" fill="#060913" fontFamily="monospace" fontSize="12" fontWeight="700">SHORTS</text>
          <text x="82" y="249" fill="#98A7BF" fontFamily="monospace" fontSize="11">1080x1920 | 0.08s WAV GUARD | SUBTITLES.ASS | OAUTH2</text>
        </svg>
      );
    case "transflow":
      return (
        <svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arquitetura de mensageria TransFlow">
          <rect width="600" height="320" fill="#070B14" />
          <rect x="42" y="110" width="128" height="100" rx="14" fill="#111A2E" stroke="#00F0FF" strokeWidth="2" />
          <rect x="234" y="110" width="132" height="100" rx="14" fill="#271412" stroke="#FF4D1A" strokeWidth="2" />
          <rect x="430" y="54" width="128" height="90" rx="14" fill="#111A2E" stroke="#00F0FF" strokeWidth="2" />
          <rect x="430" y="176" width="128" height="90" rx="14" fill="#111A2E" stroke="#00F0FF" strokeWidth="2" />
          <line x1="170" y1="160" x2="234" y2="160" stroke="#00F0FF" strokeWidth="3" />
          <line x1="366" y1="140" x2="430" y2="99" stroke="#FF4D1A" strokeWidth="3" />
          <line x1="366" y1="180" x2="430" y2="221" stroke="#FF4D1A" strokeWidth="3" />
          <text x="66" y="165" fill="#F4F7FB" fontFamily="monospace" fontSize="14" fontWeight="700">FASTAPI</text>
          <text x="255" y="156" fill="#FF8A6B" fontFamily="monospace" fontSize="13" fontWeight="700">RABBITMQ</text>
          <text x="253" y="176" fill="#F4F7FB" fontFamily="monospace" fontSize="11">FASTSTREAM</text>
          <text x="456" y="104" fill="#00F0FF" fontFamily="monospace" fontSize="14" fontWeight="700">MONGODB</text>
          <text x="466" y="226" fill="#00F0FF" fontFamily="monospace" fontSize="14" fontWeight="700">REDIS</text>
        </svg>
      );
    case "chat":
      return (
        <svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama WebSockets e Redis PubSub">
          <rect width="600" height="320" fill="#060A13" />
          <rect x="52" y="52" width="220" height="96" rx="14" fill="#10182B" stroke="#00F0FF" strokeWidth="2" />
          <rect x="70" y="74" width="136" height="16" rx="8" fill="#00F0FF" opacity="0.85" />
          <rect x="70" y="102" width="176" height="22" rx="8" fill="#1A2942" />
          <rect x="328" y="52" width="220" height="96" rx="14" fill="#10182B" stroke="#FF4D1A" strokeWidth="2" />
          <rect x="346" y="74" width="136" height="16" rx="8" fill="#FF4D1A" opacity="0.9" />
          <rect x="346" y="102" width="176" height="22" rx="8" fill="#2A1B1A" />
          <rect x="130" y="190" width="340" height="80" rx="14" fill="#0D1626" stroke="#2D4366" strokeWidth="2" />
          <line x1="162" y1="148" x2="240" y2="190" stroke="#00F0FF" strokeWidth="2.5" />
          <line x1="438" y1="148" x2="360" y2="190" stroke="#FF4D1A" strokeWidth="2.5" />
          <text x="176" y="226" fill="#00F0FF" fontFamily="monospace" fontSize="14" fontWeight="700">REDIS PUB/SUB + LIST</text>
          <text x="192" y="250" fill="#98A7BF" fontFamily="monospace" fontSize="12">WEBSOCKETS | MONGODB</text>
        </svg>
      );
    case "loja":
      return (
        <svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vitrine e painel administrativo Sua Loja">
          <rect width="600" height="320" fill="#090D18" />
          <rect x="44" y="42" width="512" height="236" rx="16" fill="#111726" stroke="#293856" strokeWidth="2" />
          <rect x="68" y="64" width="140" height="190" rx="12" fill="#192236" stroke="#00F0FF" strokeOpacity="0.4" />
          <rect x="228" y="64" width="140" height="190" rx="12" fill="#192236" />
          <rect x="388" y="64" width="140" height="190" rx="12" fill="#1E1822" stroke="#FF4D1A" strokeOpacity="0.6" />
          <rect x="86" y="194" width="104" height="32" rx="8" fill="#00F0FF" />
          <rect x="406" y="194" width="104" height="32" rx="8" fill="#FF4D1A" />
          <text x="98" y="214" fill="#090D18" fontFamily="monospace" fontSize="12" fontWeight="700">NEXT.JS</text>
          <text x="252" y="160" fill="#F4F7FB" fontFamily="monospace" fontSize="13" fontWeight="700">SUA LOJA</text>
          <text x="424" y="214" fill="#F4F7FB" fontFamily="monospace" fontSize="12" fontWeight="700">SUPABASE</text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grade de sites comerciais entregues">
          <rect width="600" height="320" fill="#080C16" />
          <rect x="48" y="48" width="240" height="102" rx="14" fill="#121A2D" stroke="#00F0FF" />
          <rect x="312" y="48" width="240" height="102" rx="14" fill="#121A2D" stroke="#FF4D1A" />
          <rect x="48" y="170" width="240" height="102" rx="14" fill="#121A2D" stroke="#2D3E5E" />
          <rect x="312" y="170" width="240" height="102" rx="14" fill="#121A2D" stroke="#00F0FF" />
          <text x="74" y="104" fill="#F4F7FB" fontFamily="monospace" fontSize="13" fontWeight="700">YOKOTA ODONTO</text>
          <text x="352" y="104" fill="#FF8A6B" fontFamily="monospace" fontSize="13" fontWeight="700">NESI ADVOCACIA</text>
          <text x="74" y="226" fill="#98A7BF" fontFamily="monospace" fontSize="13" fontWeight="700">CLÍNICA ESTÉTICA</text>
          <text x="342" y="226" fill="#00F0FF" fontFamily="monospace" fontSize="13" fontWeight="700">UKAJ BLINDAGEM</text>
        </svg>
      );
  }
}
