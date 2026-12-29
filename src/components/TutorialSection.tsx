import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface TutorialTopic {
  index: string;
  title: string;
  summary: string;
  steps?: string[];
  sections?: { subtitle: string; text: string }[];
}

const TOPICS: TutorialTopic[] = [
  {
    index: "01",
    title: "Primeiros passos",
    summary:
      "Configure os dados principais da loja antes de iniciar as vendas para que cardápio, pagamentos, delivery e relatórios funcionem integrados.",
    steps: [
      "Acesse as configurações da loja no painel administrativo.",
      "Cadastre nome, logotipo, endereço e redes sociais.",
      "Defina os horários de funcionamento de cada dia da semana para ativar a automação.",
      "Configure taxas de serviço e regras de entrega por bairro quando necessário.",
      "Revise os dados e salve as alterações.",
    ],
  },
  {
    index: "02",
    title: "Cardápio e combos",
    summary:
      "Estruture categorias claras e cadastre opções adicionais para facilitar o pedido do cliente e acelerar o atendimento.",
    sections: [
      {
        subtitle: "Categorias",
        text: "Organize seus itens por grupos para deixar a navegação intuitiva no cardápio digital e no PDV.",
      },
      {
        subtitle: "Produtos",
        text: "Informe nome, fotografia, descrição objetiva e preço atualizado de cada item.",
      },
      {
        subtitle: "Complementos",
        text: "Configure adicionais e personalizações como bordas, molhos e acompanhamentos.",
      },
      {
        subtitle: "Combos",
        text: "Monte conjuntos promocionais para aumentar o ticket médio em pedidos locais e delivery.",
      },
    ],
  },
  {
    index: "03",
    title: "Realizando vendas",
    summary:
      "Registre pedidos de balcão, mesa ou entrega em poucos cliques pelo PDV, com impressão térmica e pagamento integrado.",
    steps: [
      "Abra o PDV e localize os produtos por nome, categoria ou código de barras.",
      "Adicione observações ou complementos solicitados pelo cliente.",
      "Confira o pedido e escolha a forma de pagamento (Dinheiro, Cartão, Pix ou misto).",
      "Com o Mercado Pago ativo, exiba o QR Code diretamente na tela para pagamento imediato.",
      "Finalize e imprima o comprovante em impressoras térmicas de 58mm ou 80mm.",
    ],
  },
  {
    index: "04",
    title: "Cozinha e delivery",
    summary:
      "Sincronize salão, produção e entregadores em tempo real para reduzir atrasos e evitar erros de comunicação.",
    sections: [
      {
        subtitle: "Painel da cozinha (KDS)",
        text: "Acompanhe os pedidos em tempo real pelos status Em preparo e Pronto, sem depender de papel.",
      },
      {
        subtitle: "Painel de TV",
        text: "Exiba para o público o andamento das senhas entre Em preparo e Pronto para retirada.",
      },
      {
        subtitle: "Painel do atendente",
        text: "Interface móvel para garçons lançarem e acompanharem mesas e comandas direto pelo celular ou tablet.",
      },
      {
        subtitle: "Mapa e painel de delivery",
        text: "Atribua pedidos e localize seus entregadores diretamente no mapa pelo PDV durante toda a rota.",
      },
    ],
  },
  {
    index: "05",
    title: "Relatórios, fiscal e etiquetas",
    summary:
      "Acompanhe margens reais de lucro, mantenha a emissão fiscal em dia e imprima etiquetas profissionais.",
    sections: [
      {
        subtitle: "Relatórios e lucro",
        text: "Consulte faturamento, cálculo de lucro por período e motivos de cancelamento no dashboard.",
      },
      {
        subtitle: "Notas fiscais (FocusNFE)",
        text: "Emita NF-e e NFC-e atualizadas com a Reforma Tributária. Basta vincular sua conta ativa na Focus.",
      },
      {
        subtitle: "Gerador de etiquetas",
        text: "Imprima etiquetas de preço, gôndola, lacres e códigos de barras em impressoras Zebra, Elgin ou folhas A4 Pimaco.",
      },
    ],
  },
];

export function TutorialSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TOPICS[activeIndex];

  return (
    <section id="tutorial" className="py-24 px-6 bg-surface border-t border-line">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-accent mb-3">Manual do lojista</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-ink mb-4">
            Tutorial de uso do sistema
          </h2>
          <p className="text-base text-ink-muted leading-relaxed">
            Guia objetivo com as principais etapas para configurar a operação e treinar sua equipe
            no DevARO.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Index Sidebar */}
          <div className="lg:col-span-4 flex flex-col">
            <nav aria-label="Capítulos do tutorial" className="divide-y divide-line border-y border-line">
              {TOPICS.map((topic, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={topic.index}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full py-4 px-2 flex items-baseline gap-4 text-left transition-colors ${
                      active
                        ? "text-ink font-semibold"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    <span
                      className={`font-mono text-xs tabular-nums shrink-0 ${
                        active ? "text-accent" : "text-ink-subtle"
                      }`}
                    >
                      {topic.index}
                    </span>
                    <span className="text-sm leading-snug">{topic.title}</span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-8 pt-6 border-t border-line">
              <p className="text-sm font-semibold text-ink mb-1.5">Dúvidas na implantação?</p>
              <p className="text-sm text-ink-muted leading-relaxed mb-4">
                Nossa equipe auxilia na configuração inicial e no treinamento da sua equipe.
              </p>
              <a
                href="https://wa.me/5585987582159"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover transition-colors whitespace-nowrap shrink-0"
              >
                Falar com o suporte
                <ArrowUpRight size={15} strokeWidth={2} />
              </a>
            </div>
          </div>

          {/* Open Reading Area */}
          <div className="lg:col-span-8 lg:pl-8 lg:border-l lg:border-line min-h-[380px]">
            <div className="mb-8">
              <p className="font-mono text-xs tabular-nums text-accent mb-2">
                Capítulo {current.index} de 0{TOPICS.length}
              </p>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-ink mb-4">
                {current.title}
              </h3>
              <p className="text-base text-ink-muted leading-relaxed max-w-2xl">
                {current.summary}
              </p>
            </div>

            {current.steps ? (
              <ol className="divide-y divide-line border-t border-line">
                {current.steps.map((step, i) => (
                  <li key={i} className="py-4 flex items-baseline gap-5">
                    <span className="font-mono text-xs tabular-nums text-ink-subtle shrink-0 w-6">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[15px] text-ink leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 pt-6 border-t border-line">
                {current.sections?.map((sec, i) => (
                  <div key={i}>
                    <h4 className="text-base font-semibold text-ink mb-2">{sec.subtitle}</h4>
                    <p className="text-sm text-ink-muted leading-relaxed">{sec.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
