import { useState } from "react";
import { ArrowRight, ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { EditorialImage } from "./components/EditorialImage";
import { InteractiveShowcase } from "./components/InteractiveShowcase";
import { TutorialSection } from "./components/TutorialSection";

import heroPdvImg from "./assets/images/hero_restaurant_pdv_1798587580791.jpg";
import kitchenOpsImg from "./assets/images/kitchen_display_ops_1798587579882.jpg";
import deliveryUrbanImg from "./assets/images/delivery_rider_urban_1798587580573.jpg";
import retailLabelImg from "./assets/images/retail_label_counter_1798587580249.jpg";

const DEMO_URL =
  "https://dev-aro-clientes.vercel.app/?view=showcase&product=bc14dca8-73d6-44e0-a400-da752db2f481";
const WHATSAPP_URL = "https://wa.me/5585987582159";

const NAV_LINKS = [
  { id: "plataforma", label: "Plataforma" },
  { id: "operacional", label: "Operação" },
  { id: "pdv", label: "PDV" },
  { id: "gestao", label: "Gestão" },
  { id: "tutorial", label: "Tutorial" },
];

const HERO_SPECS = [
  { value: "7 dias", label: "Período de teste gratuito" },
  { value: "58 / 80 mm", label: "Impressão térmica e etiquetas" },
  { value: "Offline", label: "Modo contingência no PDV" },
  { value: "NF-e / NFC-e", label: "Atualizado para a Reforma Tributária" },
];

const CUSTOMER_FEATURES = [
  {
    title: "Cardápio digital com Mercado Pago",
    description:
      "Atendimento local e delivery com pagamento integrado. O QR Code Pix aparece diretamente na tela do PDV, atendente e cardápio.",
  },
  {
    title: "Autoatendimento por QR Code",
    description:
      "Acesso direto ao cardápio na mesa ou balcão pelo celular do cliente, sem aplicativos ou intermediários.",
  },
  {
    title: "Cálculo de frete inteligente",
    description:
      "Regras flexíveis de taxa de entrega por bairro ou distância definidas no painel administrativo.",
  },
  {
    title: "Programa de fidelidade",
    description:
      "Acúmulo e aplicação automática de pontos e cashback para estimular compras recorrentes.",
  },
  {
    title: "Status do pedido em tempo real",
    description:
      "O cliente acompanha o preparo e a saída para entrega diretamente pelo próprio aparelho.",
  },
];

const OPERATIONS_LIST = [
  {
    title: "PDV de balcão",
    description: "Frente de caixa rápida para vendas presenciais integrada aos meios de pagamento.",
  },
  {
    title: "Gestão de comandas e mesas",
    description: "Acompanhamento de pedidos em aberto, adição de itens e fechamento parcial ou total.",
  },
  {
    title: "Painel do atendente",
    description: "Interface móvel para lançamento de pedidos diretamente no salão.",
  },
  {
    title: "Painel da cozinha (PDS / KDS)",
    description: "Fila digital de produção em tempo real, eliminando comandas de papel.",
  },
];

const DELIVERY_LIST = [
  {
    title: "Mapa de entregadores no PDV",
    description:
      "Localize cada entregador no mapa diretamente pelo PDV para agilizar o despacho e acompanhar as rotas.",
  },
  {
    title: "Logística e controle de entregas",
    description:
      "Atribuição de pedidos, acompanhamento de status e conferência rápida por entregador.",
  },
  {
    title: "Automação de horários",
    description:
      "Abertura e fechamento automáticos dos canais de delivery conforme a programação semanal.",
  },
];

const PDV_MODULES = [
  {
    index: "01",
    title: "Gestão multimodal",
    items: [
      { label: "Venda de balcão", text: "Fluxo ágil para compra e retirada imediata." },
      { label: "Mesas e comandas", text: "Busca por número, lançamentos e fechamento parcial ou total." },
      {
        label: "Delivery com mapa",
        text: "Cadastro de endereço, atribuição e localização dos entregadores no mapa.",
      },
    ],
  },
  {
    index: "02",
    title: "Produtos e estoque",
    items: [
      { label: "Busca inteligente", text: "Localização por nome, categoria ou código de barras." },
      { label: "Venda por peso", text: "Integração nativa via Web Serial API para balanças USB/Serial." },
      { label: "Baixa automática", text: "Atualização de estoque em tempo real a cada venda." },
      { label: "Etiquetas", text: "Geração instantânea de etiquetas de preço e gôndola." },
    ],
  },
  {
    index: "03",
    title: "Pagamentos flexíveis",
    items: [
      {
        label: "Mercado Pago integrado",
        text: "QR Code direto na tela no PDV, painel do atendente e cardápio interno ou externo.",
      },
      { label: "Pagamentos mistos", text: "Combinação de múltiplos métodos na mesma conta." },
      { label: "Modalidades aceitas", text: "Pix, cartões, dinheiro, vales e cashback." },
      { label: "Calculadora de troco", text: "Conferência imediata em recebimentos em espécie." },
    ],
  },
  {
    index: "04",
    title: "Gestão de caixa",
    items: [
      { label: "Turnos", text: "Controle de abertura e fechamento com conferência de valores." },
      { label: "Sangria e suprimento", text: "Registro de entradas e saídas com justificativa." },
      { label: "Fechamento detalhado", text: "Resumo consolidado por método de pagamento." },
    ],
  },
  {
    index: "05",
    title: "Inteligência e fidelidade",
    items: [
      { label: "Identificação", text: "Busca rápida de clientes por CPF ou telefone." },
      { label: "Cashback automático", text: "Cálculo e uso de créditos durante a finalização da venda." },
      { label: "Histórico", text: "Consulta de pedidos anteriores e preferências do cliente." },
    ],
  },
  {
    index: "06",
    title: "Tecnologia e resiliência",
    items: [
      {
        label: "Modo contingência",
        text: "Continue vendendo offline com sincronização automática ao retomar a conexão.",
      },
      { label: "Impressão térmica", text: "Suporte nativo a bobinas de 58mm e 80mm." },
      { label: "Responsividade", text: "Operação fluida em desktop, tablets e celulares." },
    ],
  },
];

const ADMIN_CAPABILITIES = [
  {
    title: "Cálculo de lucro e relatórios",
    description:
      "Acompanhe a margem real com relatórios de lucratividade por produto, período e cancelamentos.",
  },
  {
    title: "Automação de horários",
    description:
      "Abertura e fechamento automáticos dos cardápios e canais de venda de acordo com a rotina da loja.",
  },
  {
    title: "Dashboard administrativo",
    description:
      "Visão consolidada de faturamento, volume de pedidos e desempenho em gráficos claros.",
  },
  {
    title: "Inventário e catálogo",
    description:
      "Controle centralizado de produtos, preços, complementos, combos e disponibilidade.",
  },
  {
    title: "Gestão de equipe",
    description:
      "Permissões por função e cálculo independente de comissões para cada colaborador.",
  },
  {
    title: "CRM de clientes",
    description:
      "Base organizada para campanhas de recompra, segmentação e atendimento direto.",
  },
  {
    title: "White label",
    description:
      "Personalização completa de cores, logotipos e informações com a identidade da sua marca.",
  },
  {
    title: "Super admin multi-unidade",
    description:
      "Administração centralizada de múltiplas lojas ou franquias em um único painel.",
  },
];

const TECH_DIFFERENTIALS = [
  {
    code: "PWA",
    title: "Instalação nativa",
    description: "Instale no Android, iOS ou Windows com funcionamento offline para consultas e PDV.",
  },
  {
    code: "Tempo real",
    title: "Sincronização em nuvem",
    description: "Atualizações instantâneas entre atendimento, cozinha, entrega e cliente.",
  },
  {
    code: "Multi-loja",
    title: "Arquitetura escalável",
    description: "Suporte a diferentes unidades ou franquias por subdomínios ou endereços dedicados.",
  },
  {
    code: "Permissões",
    title: "Segurança por nível",
    description: "Controle granular de acesso separado entre administradores, caixa e equipe operacional.",
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Header — Strict 3-zone contract */}
      <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-line">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#topo"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
              setMenuOpen(false);
            }}
            className="font-display font-bold text-xl tracking-tight text-ink whitespace-nowrap shrink-0"
          >
            DevARO
          </a>

          <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className="text-sm font-medium text-ink-muted hover:text-ink transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Falar com consultor
            </a>
            <button
              type="button"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden p-2 -mr-2 text-ink hover:text-accent transition-colors"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="md:hidden border-t border-line bg-surface px-6 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className="py-2.5 text-left text-sm font-medium text-ink-muted hover:text-ink transition-colors"
              >
                {link.label}
              </button>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-lg transition-colors"
            >
              <MessageCircle size={16} />
              Falar com consultor
            </a>
          </div>
        )}
      </header>

      <main id="topo">
        {/* Hero Section */}
        <section className="px-6 pt-14 pb-16 md:pt-20 md:pb-24">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-sm font-medium text-ink-subtle mb-4">
                  Plataforma em nuvem para alimentação e varejo
                </p>
                <h1
                  className="font-display font-bold tracking-tight text-ink leading-[1.08] mb-6"
                  style={{ fontSize: "clamp(2.25rem, 4.2vw, 3.5rem)" }}
                >
                  Gestão completa do pedido à entrega, em um só sistema.
                </h1>
                <p className="text-base md:text-lg text-ink-muted leading-relaxed max-w-xl mb-8">
                  Elimine erros entre salão, cozinha e delivery com o DevARO. PDV resiliente,
                  cardápio digital com Mercado Pago, emissão fiscal atualizada e localização de
                  entregadores no mapa em tempo real.
                </p>
                <div className="flex flex-wrap items-center gap-5">
                  <a
                    href={DEMO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Solicitar demonstração
                    <ArrowRight size={16} strokeWidth={2} />
                  </a>
                  <button
                    type="button"
                    onClick={() => scrollToSection("plataforma")}
                    className="text-sm font-medium text-ink underline underline-offset-4 decoration-line hover:decoration-ink transition-colors whitespace-nowrap shrink-0 py-2"
                  >
                    Explorar recursos
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 flex">
                <EditorialImage
                  src={heroPdvImg}
                  alt="Balcão de restaurante moderno com terminal PDV em operação durante o dia"
                  className="aspect-[16/10] lg:aspect-auto lg:h-full w-full min-h-[280px]"
                  caption="Atendimento presencial, cozinha e delivery sincronizados em tempo real."
                />
              </div>
            </div>

            {/* Clean 4-column summary strip */}
            <div className="mt-16 pt-8 border-t border-line grid grid-cols-2 md:grid-cols-4 gap-8">
              {HERO_SPECS.map((spec) => (
                <div key={spec.label}>
                  <p className="font-mono text-base md:text-lg font-medium text-ink tabular-nums">
                    {spec.value}
                  </p>
                  <p className="text-sm text-ink-subtle mt-1 leading-snug">{spec.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Product Demonstration */}
        <InteractiveShowcase />

        {/* Operational Flow — Alternating Editorial Bands */}
        <section id="operacional" className="py-24 px-6 bg-canvas">
          <div className="max-w-6xl mx-auto space-y-24">
            {/* Band 01: Customer Experience */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs tabular-nums text-accent mb-2">01</p>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-ink mb-4">
                  Experiência do cliente sem atrito
                </h2>
                <p className="text-[15px] text-ink-muted leading-relaxed">
                  Do primeiro acesso no cardápio digital até o pagamento e acompanhamento do
                  preparo, tudo acontece direto no navegador do cliente.
                </p>
              </div>
              <div className="lg:col-span-8">
                <dl className="divide-y divide-line border-y border-line">
                  {CUSTOMER_FEATURES.map((item) => (
                    <div
                      key={item.title}
                      className="py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
                    >
                      <dt className="md:col-span-5 text-base font-semibold text-ink">
                        {item.title}
                      </dt>
                      <dd className="md:col-span-7 text-sm text-ink-muted leading-relaxed">
                        {item.description}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Band 02: Kitchen & Floor */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1">
                <EditorialImage
                  src={kitchenOpsImg}
                  alt="Cozinha profissional organizada com monitor digital de pedidos e pratos finalizados"
                  className="aspect-[4/3] w-full"
                  caption="Painel de produção digital (KDS) integrado diretamente ao salão e ao caixa."
                />
              </div>
              <div className="lg:col-span-6 order-1 lg:order-2">
                <p className="font-mono text-xs tabular-nums text-accent mb-2">02</p>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-ink mb-4">
                  Salão e cozinha sincronizados
                </h2>
                <p className="text-[15px] text-ink-muted leading-relaxed mb-8">
                  Ferramentas leves para a equipe trabalhar com agilidade, reduzir erros de
                  anotação e acompanhar o ritmo real da produção.
                </p>
                <dl className="divide-y divide-line border-t border-line">
                  {OPERATIONS_LIST.map((item) => (
                    <div key={item.title} className="py-4">
                      <dt className="text-sm font-semibold text-ink">{item.title}</dt>
                      <dd className="text-sm text-ink-muted mt-1 leading-relaxed">
                        {item.description}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Band 03: Delivery & Map */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs tabular-nums text-accent mb-2">03</p>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-ink mb-4">
                  Delivery próprio com visão no mapa
                </h2>
                <p className="text-[15px] text-ink-muted leading-relaxed mb-8">
                  Agora é possível localizar seus entregadores diretamente no mapa pelo PDV,
                  facilitando a distribuição de rotas e o atendimento ao cliente.
                </p>
                <dl className="divide-y divide-line border-t border-line">
                  {DELIVERY_LIST.map((item) => (
                    <div key={item.title} className="py-4">
                      <dt className="text-sm font-semibold text-ink">{item.title}</dt>
                      <dd className="text-sm text-ink-muted mt-1 leading-relaxed">
                        {item.description}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="lg:col-span-7">
                <EditorialImage
                  src={deliveryUrbanImg}
                  alt="Entregador urbano com scooter estacionada em frente a cafeteria contemporânea no fim da tarde"
                  className="aspect-[16/10] w-full"
                  caption="Acompanhamento de despacho e localização em tempo real dentro do PDV."
                />
              </div>
            </div>
          </div>
        </section>

        {/* PDV Deep-Dive — High-Contrast Deep Slate Architectural Band */}
        <section id="pdv" className="py-24 px-6 bg-[#0F172A] text-white">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl mb-16">
              <p className="text-sm font-medium text-[#93C5FD] mb-3">PDVDevARO</p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
                Frente de caixa projetada para não parar.
              </h2>
              <p className="text-base text-[#CBD5E1] leading-relaxed">
                Arquitetura preparada para alto volume de atendimento, balanças seriais, pagamento
                digital e operação contínua mesmo em quedas de internet.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#1E293B]">
              {PDV_MODULES.map((mod) => (
                <div
                  key={mod.index}
                  className="p-8 border-r border-b border-[#1E293B] flex flex-col gap-5"
                >
                  <div>
                    <p className="font-mono text-xs tabular-nums text-[#94A3B8] mb-2">
                      {mod.index}
                    </p>
                    <h3 className="text-xl font-semibold tracking-tight text-white">
                      {mod.title}
                    </h3>
                  </div>
                  <ul className="space-y-3.5 text-sm leading-relaxed">
                    {mod.items.map((item) => (
                      <li key={item.label} className="text-[#CBD5E1]">
                        <span className="font-medium text-white">{item.label}:</span> {item.text}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Administration, Fiscal & Labels */}
        <section id="gestao" className="py-24 px-6 bg-canvas">
          <div className="max-w-6xl mx-auto">
            {/* Spotlight Split: Fiscal & Label Generator */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pb-20 border-b border-line">
              <div className="lg:col-span-6">
                <p className="text-sm font-medium text-accent mb-3">Fiscal e identificação</p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-ink mb-6">
                  Emissão fiscal atualizada e gerador de etiquetas integrado.
                </h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-ink mb-2">
                      Notas fiscais e Reforma Tributária (FocusNFE)
                    </h3>
                    <p className="text-[15px] text-ink-muted leading-relaxed">
                      Emissão integrada de NF-e e NFC-e via API da FocusNFE, já atualizada com as
                      normas da Reforma Tributária. Para ativar, o lojista utiliza uma conta própria
                      na Focus e emite quantas notas precisar diretamente pelo DevARO.
                    </p>
                  </div>

                  <div className="pt-6 border-t border-line">
                    <h3 className="text-lg font-semibold text-ink mb-2">
                      Gerador de etiquetas profissional
                    </h3>
                    <p className="text-[15px] text-ink-muted leading-relaxed">
                      Crie etiquetas de gôndola, lacres de segurança e códigos de barras sem
                      ferramentas externas. Compatível com impressoras térmicas (Zebra, Elgin) e
                      folhas adesivas A4 Pimaco.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <EditorialImage
                  src={retailLabelImg}
                  alt="Impressora térmica de etiquetas ao lado de embalagens kraft e potes organizados sobre bancada clara"
                  className="aspect-[4/3] w-full"
                  caption="Compatível com impressoras térmicas Zebra, Elgin e folhas A4 padrão Pimaco."
                />
              </div>
            </div>

            {/* Structured Admin Capability Index */}
            <div className="pt-16">
              <div className="max-w-xl mb-12">
                <p className="text-sm font-medium text-ink-subtle mb-2">Retaguarda administrativa</p>
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-ink">
                  Controle financeiro, catálogo e expansão em um único painel.
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
                {ADMIN_CAPABILITIES.map((cap) => (
                  <div key={cap.title} className="pt-5 border-t border-line">
                    <h4 className="text-base font-semibold text-ink mb-2">{cap.title}</h4>
                    <p className="text-sm text-ink-muted leading-relaxed">{cap.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Tutorial Manual */}
        <TutorialSection />

        {/* Technical Differentiators */}
        <section id="diferenciais" className="py-24 px-6 bg-canvas border-t border-line">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl mb-14">
              <p className="text-sm font-medium text-ink-subtle mb-3">Arquitetura</p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">
                Base técnica feita para operação contínua.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
              {TECH_DIFFERENTIALS.map((item) => (
                <div key={item.code} className="pt-5 border-t border-ink/20">
                  <p className="font-mono text-xs text-accent mb-3">{item.code}</p>
                  <h3 className="text-lg font-semibold text-ink mb-2">{item.title}</h3>
                  <p className="text-sm text-ink-muted leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final Call to Action */}
        <section className="px-6 pb-24 pt-4 bg-canvas">
          <div className="max-w-6xl mx-auto bg-surface border border-line rounded-lg p-8 md:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-ink mb-3">
                Veja o DevARO funcionando na rotina da sua operação.
              </h2>
              <p className="text-base text-ink-muted leading-relaxed">
                Solicite uma demonstração guiada ou teste gratuitamente por 7 dias sem compromisso.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href={DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Solicitar demonstração
                <ArrowRight size={16} strokeWidth={2} />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-ink bg-canvas border border-line hover:border-ink rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Conversar no WhatsApp
                <ArrowUpRight size={15} strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="bg-surface border-t border-line py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm">
            <span className="font-display font-bold text-ink">DevARO</span>
            <span className="hidden sm:inline text-line" aria-hidden="true">
              |
            </span>
            <span className="text-ink-subtle">
              © 2026 DevARO · Tecnologia em Movimento
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-ink-muted">
            <button
              type="button"
              onClick={() => scrollToSection("plataforma")}
              className="hover:text-ink transition-colors whitespace-nowrap"
            >
              Plataforma
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("pdv")}
              className="hover:text-ink transition-colors whitespace-nowrap"
            >
              PDV
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("tutorial")}
              className="hover:text-ink transition-colors whitespace-nowrap"
            >
              Tutorial
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink transition-colors whitespace-nowrap"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </footer>

      {/* Discreet Floating WhatsApp Action */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar pelo WhatsApp"
        className="fixed bottom-6 right-6 z-30 w-12 h-12 rounded-full bg-ink hover:bg-accent text-white flex items-center justify-center shadow-sm transition-colors"
      >
        <MessageCircle size={20} strokeWidth={1.75} />
      </a>
    </div>
  );
}
