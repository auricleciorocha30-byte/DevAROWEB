import { useState } from "react";
import { Clock, CreditCard, MapPin, QrCode, Navigation, Check } from "lucide-react";

type ShowcaseTab = "mercado_pago" | "mapa_entregadores" | "automacao";
type MpChannel = "pdv" | "atendente" | "cardapio";
type DayKey = "seg" | "ter" | "qua" | "qui" | "sex" | "sab" | "dom";

interface DriverInfo {
  id: string;
  name: string;
  vehicle: string;
  orderId: string;
  destination: string;
  eta: string;
  status: string;
  x: number;
  y: number;
  route: string;
}

const DRIVERS: DriverInfo[] = [
  {
    id: "carlos",
    name: "Carlos Mendes",
    vehicle: "Moto · Final 4821",
    orderId: "#412",
    destination: "Aldeota · Rua Barbosa de Freitas, 840",
    eta: "8 min",
    status: "Em rota de entrega",
    x: 68,
    y: 34,
    route: "M 50 56 L 50 42 L 68 42 L 68 34 L 84 34 L 84 20",
  },
  {
    id: "ana",
    name: "Ana Paula Rocha",
    vehicle: "Moto · Final 1094",
    orderId: "#415",
    destination: "Meireles · Av. da Abolição, 2110",
    eta: "14 min",
    status: "Saindo para entrega",
    x: 34,
    y: 70,
    route: "M 50 56 L 34 56 L 34 70 L 20 70 L 20 82",
  },
  {
    id: "rafael",
    name: "Rafael Souza",
    vehicle: "Bike · Express",
    orderId: "#418",
    destination: "Centro · Rua Senador Pompeu, 1185",
    eta: "5 min",
    status: "Próximo ao destino",
    x: 26,
    y: 28,
    route: "M 50 56 L 50 46 L 26 46 L 26 28 L 16 28",
  },
];

const BUSINESS_HOURS: { key: DayKey; label: string; open: string; close: string }[] = [
  { key: "seg", label: "Segunda-feira", open: "18:00", close: "23:00" },
  { key: "ter", label: "Terça-feira", open: "18:00", close: "23:00" },
  { key: "qua", label: "Quarta-feira", open: "18:00", close: "23:00" },
  { key: "qui", label: "Quinta-feira", open: "18:00", close: "23:00" },
  { key: "sex", label: "Sexta-feira", open: "18:00", close: "00:00" },
  { key: "sab", label: "Sábado", open: "11:00", close: "00:00" },
  { key: "dom", label: "Domingo", open: "11:00", close: "23:00" },
];

// Deterministic 21x21 QR-like matrix with authentic finder patterns for demonstration display
const QR_SIZE = 21;
function buildQrCells(): { x: number; y: number }[] {
  const isFinder = (r: number, c: number, tr: number, tc: number) => {
    const dr = r - tr;
    const dc = c - tc;
    if (dr < 0 || dr > 6 || dc < 0 || dc > 6) return null;
    if (dr === 0 || dr === 6 || dc === 0 || dc === 6) return true;
    if (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4) return true;
    return false;
  };

  const cells: { x: number; y: number }[] = [];
  for (let r = 0; r < QR_SIZE; r++) {
    for (let c = 0; c < QR_SIZE; c++) {
      const f1 = isFinder(r, c, 0, 0);
      const f2 = isFinder(r, c, 0, QR_SIZE - 7);
      const f3 = isFinder(r, c, QR_SIZE - 7, 0);
      if (f1 !== null) {
        if (f1) cells.push({ x: c, y: r });
        continue;
      }
      if (f2 !== null) {
        if (f2) cells.push({ x: c, y: r });
        continue;
      }
      if (f3 !== null) {
        if (f3) cells.push({ x: c, y: r });
        continue;
      }
      // Quiet zone around finders
      if ((r === 7 && c <= 7) || (c === 7 && r <= 7)) continue;
      if ((r === 7 && c >= QR_SIZE - 8) || (c === QR_SIZE - 8 && r <= 7)) continue;
      if ((r === QR_SIZE - 8 && c <= 7) || (c === 7 && r >= QR_SIZE - 8)) continue;
      // Timing patterns
      if (r === 6 || c === 6) {
        if ((r + c) % 2 === 0) cells.push({ x: c, y: r });
        continue;
      }
      // Deterministic data fill
      const hash = (r * 37 + c * 17 + r * c * 7) % 11;
      if (hash < 5) cells.push({ x: c, y: r });
    }
  }
  return cells;
}

const QR_CELLS = buildQrCells();

const CHANNEL_LABEL: Record<MpChannel, string> = {
  pdv: "PDV Balcão",
  atendente: "Painel do Atendente",
  cardapio: "Cardápio Digital",
};

export function InteractiveShowcase() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("mercado_pago");
  const [mpChannel, setMpChannel] = useState<MpChannel>("pdv");
  const [qrVisible, setQrVisible] = useState(true);
  const [selectedDriverId, setSelectedDriverId] = useState<string>(DRIVERS[0].id);
  const [selectedDay, setSelectedDay] = useState<DayKey>("sex");
  const [storeOpen, setStoreOpen] = useState(true);

  const selectedDriver = DRIVERS.find((d) => d.id === selectedDriverId) ?? DRIVERS[0];
  const currentDay = BUSINESS_HOURS.find((d) => d.key === selectedDay) ?? BUSINESS_HOURS[0];

  const tabs: { id: ShowcaseTab; label: string; icon: typeof CreditCard }[] = [
    { id: "mercado_pago", label: "Pagamento Mercado Pago", icon: CreditCard },
    { id: "mapa_entregadores", label: "Mapa de Entregadores", icon: MapPin },
    { id: "automacao", label: "Automação de Horários", icon: Clock },
  ];

  return (
    <section id="plataforma" className="py-24 px-6 bg-surface border-y border-line">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-accent mb-3">Recursos em operação</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-ink mb-4">
            Fluxos práticos integrados ao dia a dia da loja.
          </h2>
          <p className="text-base text-ink-muted leading-relaxed">
            Explore como o sistema conduz o pagamento digital na tela, a localização de entregadores
            no PDV e o controle automático de expediente.
          </p>
        </div>

        {/* Clean Underline Tabs */}
        <div
          role="tablist"
          aria-label="Demonstrações da plataforma"
          className="flex flex-wrap gap-6 md:gap-8 border-b border-line mb-12"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative pb-4 text-sm font-medium flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
                  active ? "text-ink" : "text-ink-subtle hover:text-ink"
                }`}
              >
                <Icon size={16} strokeWidth={1.75} className={active ? "text-accent" : ""} />
                {tab.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-accent"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Panel 1: Mercado Pago */}
        {activeTab === "mercado_pago" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-ink mb-3">
                  QR Code Pix direto na tela
                </h3>
                <p className="text-ink-muted leading-relaxed text-[15px]">
                  Com o pagamento digital do Mercado Pago ativado, o código Pix aparece na hora
                  para o cliente concluir o pagamento sem sair da tela. O mesmo fluxo funciona no
                  PDV, no painel do atendente e no cardápio digital interno ou externo.
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-ink-subtle mb-3">
                  Visualizar interface no canal
                </p>
                <div className="inline-flex p-1 bg-canvas border border-line rounded-lg gap-1">
                  {(["pdv", "atendente", "cardapio"] as MpChannel[]).map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => {
                        setMpChannel(ch);
                        setQrVisible(false);
                      }}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        mpChannel === ch
                          ? "bg-surface text-ink shadow-xs border border-line"
                          : "text-ink-muted hover:text-ink border border-transparent"
                      }`}
                    >
                      {ch === "pdv" ? "PDV Balcão" : ch === "atendente" ? "Atendente" : "Cardápio"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setQrVisible(true)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-accent hover:bg-accent-hover text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <QrCode size={16} strokeWidth={1.75} />
                  {qrVisible ? "QR Code exibido" : "Gerar QR Code de exemplo"}
                </button>
              </div>

              <p className="text-xs text-ink-subtle border-t border-line pt-4">
                Simulação visual. Assim que o pagamento é confirmado pelo Mercado Pago, o pedido
                avança automaticamente para a produção na cozinha.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-line rounded-lg bg-canvas p-6 md:p-8">
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-line">
                  <div>
                    <p className="text-xs text-ink-subtle">{CHANNEL_LABEL[mpChannel]}</p>
                    <p className="text-base font-semibold text-ink font-mono tabular-nums mt-0.5">
                      Pedido #2948
                    </p>
                  </div>
                  <p className="text-xs font-medium text-ink-muted">Mercado Pago · Pix</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-6 items-center">
                  <div className="md:col-span-7 space-y-4">
                    <div className="flex justify-between text-sm pb-3 border-b border-line">
                      <span className="text-ink-muted">1x Combo Burger Duplo</span>
                      <span className="font-mono tabular-nums text-ink">R$ 38,90</span>
                    </div>
                    <div className="flex justify-between text-sm pb-3 border-b border-line">
                      <span className="text-ink-muted">1x Refrigerante 350ml</span>
                      <span className="font-mono tabular-nums text-ink">R$ 10,00</span>
                    </div>
                    <div className="flex justify-between text-base font-semibold pt-1">
                      <span className="text-ink">Total a pagar</span>
                      <span className="font-mono tabular-nums text-ink">R$ 48,90</span>
                    </div>
                  </div>

                  <div className="md:col-span-5 flex flex-col items-center justify-center bg-surface border border-line rounded-lg p-5 min-h-[220px]">
                    {qrVisible ? (
                      <>
                        <svg
                          viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`}
                          className="w-36 h-36 text-ink"
                          role="img"
                          aria-label="QR Code Pix ilustrativo"
                        >
                          <rect width={QR_SIZE} height={QR_SIZE} fill="#FFFFFF" />
                          {QR_CELLS.map((cell, i) => (
                            <rect
                              key={i}
                              x={cell.x}
                              y={cell.y}
                              width="1"
                              height="1"
                              fill="currentColor"
                            />
                          ))}
                        </svg>
                        <p className="mt-3 text-xs text-ink-muted text-center">
                          Aguardando leitura do Pix
                        </p>
                      </>
                    ) : (
                      <div className="text-center flex flex-col items-center gap-2 py-4">
                        <QrCode size={28} strokeWidth={1.5} className="text-ink-subtle" />
                        <p className="text-xs text-ink-muted">
                          Clique em &ldquo;Gerar QR Code de exemplo&rdquo; para exibir na tela.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab Panel 2: Delivery Driver Map in PDV */}
        {activeTab === "mapa_entregadores" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-ink mb-3">
                  Localização dos entregadores no PDV
                </h3>
                <p className="text-ink-muted leading-relaxed text-[15px]">
                  Visualize a posição de cada entregador no mapa sem sair do ponto de venda.
                  Selecione uma rota abaixo para inspecionar o pedido atribuído e o tempo estimado
                  até o cliente.
                </p>
              </div>

              <div className="divide-y divide-line border-y border-line">
                {DRIVERS.map((driver) => {
                  const selected = driver.id === selectedDriver.id;
                  return (
                    <button
                      key={driver.id}
                      type="button"
                      onClick={() => setSelectedDriverId(driver.id)}
                      className={`w-full py-4 px-3 flex items-center justify-between gap-4 text-left transition-colors ${
                        selected ? "bg-accent-soft" : "hover:bg-canvas"
                      }`}
                    >
                      <div className="min-w-0">
                        <p className={`text-sm font-semibold ${selected ? "text-accent" : "text-ink"}`}>
                          {driver.name}
                        </p>
                        <p className="text-xs text-ink-subtle mt-0.5 truncate">
                          {driver.orderId} · {driver.destination}
                        </p>
                      </div>
                      <span className="font-mono tabular-nums text-xs font-medium text-ink shrink-0">
                        {driver.eta}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-ink-subtle">
                Ilustração do painel de despacho. Os dados acima representam um exemplo de operação
                ativa no PDV.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-line rounded-lg overflow-hidden bg-surface">
                <div className="relative bg-[#EFF2F6] aspect-[16/10] w-full">
                  <svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="xMidYMid slice"
                    className="w-full h-full"
                    role="img"
                    aria-label="Mapa ilustrativo de localização dos entregadores"
                  >
                    {/* City block grid */}
                    <rect x="0" y="0" width="100" height="100" fill="#EDF1F5" />
                    <g fill="#E1E7EE">
                      <rect x="4" y="4" width="18" height="18" rx="1" />
                      <rect x="28" y="4" width="18" height="18" rx="1" />
                      <rect x="54" y="4" width="22" height="18" rx="1" />
                      <rect x="82" y="4" width="14" height="18" rx="1" />
                      <rect x="4" y="28" width="18" height="22" rx="1" />
                      <rect x="28" y="28" width="18" height="22" rx="1" />
                      <rect x="54" y="28" width="22" height="22" rx="1" />
                      <rect x="82" y="28" width="14" height="22" rx="1" />
                      <rect x="4" y="56" width="18" height="20" rx="1" />
                      <rect x="28" y="56" width="18" height="20" rx="1" />
                      <rect x="54" y="56" width="22" height="20" rx="1" />
                      <rect x="82" y="56" width="14" height="20" rx="1" />
                      <rect x="4" y="82" width="18" height="14" rx="1" />
                      <rect x="28" y="82" width="18" height="14" rx="1" />
                      <rect x="54" y="82" width="22" height="14" rx="1" />
                      <rect x="82" y="82" width="14" height="14" rx="1" />
                    </g>

                    {/* Active selected route */}
                    <path
                      d={selectedDriver.route}
                      fill="none"
                      stroke="#0B57D0"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="2.5 1.8"
                    />

                    {/* Store origin pin */}
                    <circle cx="50" cy="56" r="3.2" fill="#0F172A" />
                    <circle cx="50" cy="56" r="1.2" fill="#FFFFFF" />

                    {/* Driver markers */}
                    {DRIVERS.map((driver) => {
                      const active = driver.id === selectedDriver.id;
                      return (
                        <g
                          key={driver.id}
                          className="cursor-pointer"
                          onClick={() => setSelectedDriverId(driver.id)}
                        >
                          {active && (
                            <circle cx={driver.x} cy={driver.y} r="5.5" fill="#0B57D0" opacity="0.18" />
                          )}
                          <circle
                            cx={driver.x}
                            cy={driver.y}
                            r={active ? "2.8" : "2.1"}
                            fill={active ? "#0B57D0" : "#64748B"}
                            stroke="#FFFFFF"
                            strokeWidth="0.9"
                          />
                        </g>
                      );
                    })}
                  </svg>

                  {/* Map legend text overlay */}
                  <div className="absolute top-4 left-4 bg-surface/95 border border-line rounded-md px-3 py-2 text-xs text-ink-muted flex items-center gap-3">
                    <span className="font-medium text-ink">Loja central</span>
                    <span aria-hidden="true">·</span>
                    <span>3 entregadores ativos</span>
                  </div>
                </div>

                {/* Selected driver details footer bar */}
                <div className="p-5 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <Navigation size={16} strokeWidth={1.75} className="text-accent mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-ink">
                        {selectedDriver.name}{" "}
                        <span className="font-normal text-ink-subtle">
                          · {selectedDriver.vehicle}
                        </span>
                      </p>
                      <p className="text-xs text-ink-muted mt-0.5">
                        {selectedDriver.status} — {selectedDriver.destination}
                      </p>
                    </div>
                  </div>
                  <div className="text-left sm:text-right shrink-0">
                    <p className="text-xs text-ink-subtle">Previsão</p>
                    <p className="font-mono tabular-nums text-sm font-semibold text-ink">
                      {selectedDriver.eta}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab Panel 3: Automated Operating Hours */}
        {activeTab === "automacao" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-ink mb-3">
                  Abertura e fechamento automáticos
                </h3>
                <p className="text-ink-muted leading-relaxed text-[15px]">
                  Configure uma vez os horários de cada dia da semana. O cardápio digital e os
                  canais de pedido abrem e fecham sozinhos, evitando vendas fora do expediente.
                </p>
              </div>

              <div className="border-t border-line divide-y divide-line">
                {BUSINESS_HOURS.map((day) => {
                  const selected = day.key === selectedDay;
                  return (
                    <button
                      key={day.key}
                      type="button"
                      onClick={() => setSelectedDay(day.key)}
                      className={`w-full py-3 px-3 flex items-center justify-between text-sm transition-colors ${
                        selected ? "bg-accent-soft text-accent font-medium" : "text-ink-muted hover:bg-canvas"
                      }`}
                    >
                      <span>{day.label}</span>
                      <span className="font-mono tabular-nums text-xs">
                        {day.open} – {day.close}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="border border-line rounded-lg bg-canvas p-6 md:p-8 flex flex-col gap-6">
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-line">
                  <div>
                    <p className="text-xs text-ink-subtle">Pré-visualização do cardápio digital</p>
                    <p className="text-base font-semibold text-ink mt-0.5">{currentDay.label}</p>
                  </div>
                  <p className="text-xs font-mono tabular-nums text-ink-muted">
                    {currentDay.open}–{currentDay.close}
                  </p>
                </div>

                {storeOpen ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-sm font-medium text-ink">
                      <Check size={16} strokeWidth={2} className="text-accent" />
                      <span>Loja aberta — aceitando pedidos online</span>
                    </div>
                    <div className="bg-surface border border-line rounded-lg divide-y divide-line">
                      <div className="p-4 flex justify-between items-center gap-4">
                        <div>
                          <p className="text-sm font-medium text-ink">Burger Artesanal da Casa</p>
                          <p className="text-xs text-ink-subtle mt-0.5">
                            Blend 160g, queijo prato e pão brioche
                          </p>
                        </div>
                        <span className="font-mono tabular-nums text-sm font-medium text-ink shrink-0">
                          R$ 32,00
                        </span>
                      </div>
                      <div className="p-4 flex justify-between items-center gap-4">
                        <div>
                          <p className="text-sm font-medium text-ink">Batata Rústica</p>
                          <p className="text-xs text-ink-subtle mt-0.5">
                            Porção individual com ervas finas
                          </p>
                        </div>
                        <span className="font-mono tabular-nums text-sm font-medium text-ink shrink-0">
                          R$ 16,00
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-surface border border-line rounded-lg p-6 text-center space-y-2">
                    <Clock size={22} strokeWidth={1.5} className="mx-auto text-ink-subtle" />
                    <p className="text-base font-semibold text-ink">Estabelecimento fechado</p>
                    <p className="text-sm text-ink-muted max-w-sm mx-auto">
                      Pedidos online pausados automaticamente fora do horário programado. Retorno às{" "}
                      <span className="font-mono tabular-nums font-medium text-ink">
                        {currentDay.open}
                      </span>
                      .
                    </p>
                  </div>
                )}

                <div className="pt-2 border-t border-line flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-ink-subtle">
                    Também permite fechamento manual imediato.
                  </span>
                  <button
                    type="button"
                    onClick={() => setStoreOpen((prev) => !prev)}
                    className="px-4 py-2 text-xs font-medium text-ink bg-surface border border-line hover:border-ink rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    {storeOpen ? "Simular fechamento" : "Simular abertura"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
