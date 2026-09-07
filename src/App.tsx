import { motion } from "motion/react";
import { 
  QrCode, 
  LayoutDashboard, 
  ChefHat, 
  Truck, 
  Users, 
  Smartphone, 
  Cloud, 
  ShieldCheck, 
  Store, 
  MessageCircle, 
  ArrowRight, 
  CheckCircle2, 
  Monitor, 
  CreditCard, 
  ClipboardList, 
  Zap,
  Menu,
  X,
  Scale,
  WifiOff,
  Printer,
  Coins,
  Search,
  Barcode,
  Wallet,
  History,
  FileText,
  Clock,
  Calendar,
  TrendingUp,
  Tag,
  BookOpen,
  ChevronRight
} from "lucide-react";
import { useState } from "react";

const LOGO_HORIZONTAL = "https://storage.googleapis.com/static.ai.studio/attachments/80708660-8f9f-4318-9710-44445853f938/DevARO_Tecnologia_em_movimento.png";
const LOGO_ICON = "https://storage.googleapis.com/static.ai.studio/attachments/80708660-8f9f-4318-9710-44445853f938/DevARO_Icon.png";

const Logo = ({ type = "horizontal", className = "" }: { type?: "horizontal" | "icon", className?: string }) => {
  const [error, setError] = useState(false);
  const src = type === "horizontal" ? LOGO_HORIZONTAL : LOGO_ICON;

  if (error) {
    return (
      <div className={`flex items-center font-display font-bold italic text-2xl ${className}`}>
        <span className="text-brand-cyan">Dev</span>
        <span className="text-white">ARO</span>
      </div>
    );
  }

  return (
    <img 
      src={src} 
      alt="DevARO Logo" 
      className={className}
      onError={() => setError(true)}
      referrerPolicy="no-referrer"
    />
  );
};

const FeatureCard = ({ icon: Icon, title, description, isNew }: { icon: any, title: string, description: string, isNew?: boolean }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass p-6 rounded-2xl flex flex-col gap-4 hover:border-brand-cyan/50 transition-colors relative overflow-hidden"
  >
    {isNew && (
      <div className="absolute top-4 right-[-35px] bg-brand-cyan text-brand-dark px-10 py-1 rotate-45 text-[10px] font-bold uppercase tracking-widest shadow-lg">
        Novo
      </div>
    )}
    <div className="w-12 h-12 rounded-xl bg-brand-blue/20 flex items-center justify-center text-brand-cyan">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-semibold font-display">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
  </motion.div>
);

const SectionTitle = ({ subtitle, title, description }: { subtitle: string, title: string, description?: string }) => (
  <div className="flex flex-col gap-4 mb-12">
    <span className="text-brand-cyan font-semibold tracking-wider uppercase text-xs">{subtitle}</span>
    <h2 className="text-3xl md:text-4xl font-bold font-display">{title}</h2>
    {description && <p className="text-gray-400 max-w-2xl">{description}</p>}
  </div>
);

const InteractiveShowcase = () => {
  const [activeTab, setActiveTab] = useState<"mercado_pago" | "automacao">("mercado_pago");
  const [mpView, setMpView] = useState<"pdv" | "atendente" | "cardapio">("cardapio");
  const [qrGenerated, setQrGenerated] = useState(false);
  const [isStoreOpen, setIsStoreOpen] = useState(true);
  const [selectedDay, setSelectedDay] = useState("seg");

  const businessHours: Record<string, { open: string; close: string; active: boolean }> = {
    seg: { open: "18:00", close: "23:00", active: true },
    ter: { open: "18:00", close: "23:00", active: true },
    qua: { open: "18:00", close: "23:00", active: true },
    qui: { open: "18:00", close: "23:00", active: true },
    sex: { open: "18:00", close: "00:00", active: true },
    sab: { open: "11:00", close: "00:00", active: true },
    dom: { open: "11:00", close: "23:00", active: true },
  };

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-transparent to-brand-blue/5 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-brand-cyan/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-brand-blue/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-brand-cyan font-semibold tracking-wider uppercase text-xs px-3 py-1 bg-brand-cyan/10 rounded-full">Inovação na Prática</span>
          <h2 className="text-4xl md:text-5xl font-bold font-display mt-4">Experimente os Recursos em Ação</h2>
          <p className="text-gray-400 max-w-2xl mx-auto mt-2 text-base">
            Desenvolvemos tecnologias de ponta para automatizar sua rotina e otimizar suas vendas. Veja como funciona em tempo real.
          </p>
        </div>

        <div className="flex justify-center gap-4 mb-10">
          <button
            onClick={() => setActiveTab("mercado_pago")}
            className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 border ${activeTab === "mercado_pago" ? "bg-brand-cyan text-brand-dark border-brand-cyan shadow-lg shadow-brand-cyan/20" : "bg-white/5 text-gray-400 border-white/10 hover:bg-white/10"}`}
          >
            <CreditCard size={18} />
            Pagamento Mercado Pago
          </button>
          <button
            onClick={() => setActiveTab("automacao")}
            className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 border ${activeTab === "automacao" ? "bg-brand-cyan text-brand-dark border-brand-cyan shadow-lg shadow-brand-cyan/20" : "bg-white/5 text-gray-400 border-white/10 hover:bg-white/10"}`}
          >
            <Clock size={18} />
            Automação de Horários
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col gap-6">
            {activeTab === "mercado_pago" ? (
              <div className="flex flex-col gap-5">
                <span className="text-[11px] font-bold text-brand-cyan uppercase tracking-wider">Passo a Passo</span>
                <h3 className="text-2xl font-bold font-display text-white">QR Code Direto na Tela</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Diga adeus à lentidão no checkout. Ative o pagamento digital e exiba o QR Code Pix do Mercado Pago diretamente na tela do seu cliente. Funciona de forma totalmente integrada no PDV, painel de atendimento e cardápio digital (interno e externo).
                </p>
                
                <div className="flex flex-col gap-2 mt-2">
                  <p className="text-xs text-gray-500 font-semibold uppercase">Selecione o canal para simular:</p>
                  <div className="grid grid-cols-3 gap-2 bg-white/5 p-1 rounded-xl border border-white/5">
                    {(["pdv", "atendente", "cardapio"] as const).map((v) => (
                      <button
                        key={v}
                        onClick={() => {
                          setMpView(v);
                          setQrGenerated(false);
                        }}
                        className={`py-2 px-3 rounded-lg text-xs font-semibold capitalize transition-all ${mpView === v ? "bg-brand-blue text-white" : "text-gray-400 hover:text-white"}`}
                      >
                        {v === "pdv" ? "PDV Balcão" : v === "atendente" ? "Atendente" : "Cardápio"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <h4 className="text-sm font-semibold text-white flex items-center gap-2 mb-2">
                    <CheckCircle2 size={16} className="text-brand-cyan" />
                    Tecnologia Unificada
                  </h4>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Seja no balcão físico, no tablet do garçom ou no smartphone do próprio cliente em casa, o fluxo de pagamento é instantâneo e atualiza o pedido automaticamente no painel da cozinha.
                  </p>
                </div>

                <button
                  onClick={() => setQrGenerated(true)}
                  className="bg-brand-cyan hover:bg-white text-brand-dark py-3.5 px-6 rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-2 mt-2"
                >
                  <QrCode size={18} />
                  Simular Geração de QR Code
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-5">
                <span className="text-[11px] font-bold text-brand-cyan uppercase tracking-wider">Gestão Inteligente</span>
                <h3 className="text-2xl font-bold font-display text-white">Automação de Horários</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Evite dores de cabeça com pedidos chegando fora do expediente ou reclamações de clientes. Com a automação de horários, seus cardápios digitais e canais abrem e fecham sozinhos, de forma precisa e automática.
                </p>

                <div className="flex flex-col gap-2 mt-2">
                  <p className="text-xs text-gray-500 font-semibold uppercase">Dias da Semana & Horários:</p>
                  <div className="grid grid-cols-7 gap-1 bg-white/5 p-1 rounded-xl border border-white/5">
                    {Object.keys(businessHours).map((day) => (
                      <button
                        key={day}
                        onClick={() => setSelectedDay(day)}
                        className={`py-2 rounded-lg text-xs font-semibold uppercase transition-all ${selectedDay === day ? "bg-brand-cyan text-brand-dark" : "text-gray-400 hover:text-white"}`}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex justify-between items-center text-xs mt-1">
                    <span className="text-gray-400 capitalize font-medium">Horário ({selectedDay}):</span>
                    <span className="text-white font-bold">{businessHours[selectedDay].open} às {businessHours[selectedDay].close}</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-white flex items-center gap-2">
                      <Clock size={16} className="text-brand-cyan" />
                      Status da Loja Simulado
                    </span>
                    <div className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${isStoreOpen ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"}`}>
                      {isStoreOpen ? "Aberto" : "Fechado"}
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Você pode forçar manualmente o fechamento ou deixar no automático. Altere o botão abaixo para ver o comportamento do cardápio digital do cliente.
                  </p>
                  <button
                    onClick={() => setIsStoreOpen(!isStoreOpen)}
                    className={`py-2 px-4 rounded-lg text-xs font-bold transition-all border ${isStoreOpen ? "bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500/20" : "bg-green-500/10 text-green-400 border-green-500/20 hover:bg-green-500/20"}`}
                  >
                    {isStoreOpen ? "Simular Fechamento da Loja" : "Simular Abertura da Loja"}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 flex justify-center">
            <div className="w-full max-w-[480px] bg-brand-dark border-4 border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden relative aspect-[9/16] flex flex-col">
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-32 h-5 bg-white/10 rounded-full z-20 flex items-center justify-center">
                <div className="w-2 h-2 bg-black rounded-full mr-2"></div>
                <div className="w-12 h-1 bg-black rounded-full"></div>
              </div>

              <div className="bg-white/5 px-6 pt-8 pb-3 border-b border-white/10 flex justify-between items-center">
                <span className="text-[11px] font-mono text-gray-400">DevARO App v4.0</span>
                <span className="text-[11px] font-mono text-brand-cyan flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse"></span>
                  Conectado
                </span>
              </div>

              <div className="flex-1 p-6 flex flex-col justify-between overflow-y-auto bg-gradient-to-b from-white/[0.01] to-transparent">
                {activeTab === "mercado_pago" ? (
                  <div className="flex-1 flex flex-col">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">
                        {mpView === "pdv" ? "💻 PDV Frente de Caixa" : mpView === "atendente" ? "📱 Tablet Atendente" : "🌐 Cardápio Delivery"}
                      </span>
                      <span className="text-[10px] bg-brand-cyan/20 text-brand-cyan px-2 py-0.5 rounded-full font-bold">Mercado Pago Ativo</span>
                    </div>

                    <div className="bg-white/5 p-4 rounded-2xl border border-white/5 flex flex-col gap-3 flex-1 justify-center">
                      <div className="flex items-center justify-between border-b border-white/5 pb-2">
                        <span className="text-xs text-gray-400">Pedido #2948</span>
                        <span className="text-xs text-white font-bold">R$ 48,90</span>
                      </div>
                      
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400">1x Combo Burguer Duplo</span>
                          <span className="text-white">R$ 38,90</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400">1x Refrigerante Lata</span>
                          <span className="text-white">R$ 10,00</span>
                        </div>
                      </div>

                      {qrGenerated ? (
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="mt-4 p-4 bg-white rounded-xl flex flex-col items-center gap-2"
                        >
                          <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center p-2">
                            <div className="grid grid-cols-5 gap-1 w-full h-full opacity-90">
                              {[...Array(25)].map((_, i) => (
                                <div 
                                  key={i} 
                                  className={`rounded-sm ${
                                    i === 0 || i === 1 || i === 2 || i === 4 || i === 5 || i === 9 || i === 10 || i === 14 || i === 15 || i === 16 || i === 19 || i === 20 || i === 22 || i === 24
                                      ? "bg-brand-dark" 
                                      : "bg-transparent"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <span className="text-[10px] font-bold text-gray-800 uppercase tracking-wide">Pague com Pix Mercado Pago</span>
                          <div className="w-full bg-gray-100 rounded-full h-1 overflow-hidden mt-1">
                            <motion.div 
                              initial={{ width: "100%" }}
                              animate={{ width: "0%" }}
                              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                              className="bg-brand-blue h-full"
                            />
                          </div>
                          <span className="text-[8px] text-gray-500 font-mono">Expira em 15s</span>
                        </motion.div>
                      ) : (
                        <div className="mt-4 p-6 border-2 border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center text-center gap-2 flex-1">
                          <QrCode size={40} className="text-gray-500" />
                          <p className="text-xs text-gray-400 font-semibold">Aguardando geração do pagamento</p>
                          <p className="text-[10px] text-gray-500">Clique em "Simular Geração de QR Code" ao lado para ver o QR Code surgindo na tela</p>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">🌐 Cardápio do Cliente</span>
                      <span className="text-[10px] bg-brand-cyan/20 text-brand-cyan px-2 py-0.5 rounded-full font-bold">Automatizado</span>
                    </div>

                    {isStoreOpen ? (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex-1 flex flex-col gap-4"
                      >
                        <div className="h-24 bg-gradient-to-r from-brand-blue/30 to-brand-cyan/30 rounded-2xl p-4 flex flex-col justify-end">
                          <span className="bg-green-500 text-brand-dark font-bold text-[9px] uppercase px-2 py-0.5 rounded-full w-fit mb-1">Aberto Agora</span>
                          <h4 className="text-sm font-bold text-white">DevARO Gourmet</h4>
                        </div>

                        <div className="space-y-3">
                          <p className="text-[10px] text-gray-500 font-bold uppercase">Destaques do Cardápio</p>
                          
                          {[
                            { name: "Smashed Bacon", desc: "Blend de 150g, muito bacon, queijo cheddar", price: "R$ 32,00" },
                            { name: "Veggie Burguer", desc: "Blend de grão de bico, alface, tomate", price: "R$ 29,00" }
                          ].map((item, idx) => (
                            <div key={idx} className="bg-white/5 p-3 rounded-xl border border-white/5 flex justify-between items-center">
                              <div>
                                <h5 className="text-xs font-bold text-white">{item.name}</h5>
                                <p className="text-[10px] text-gray-400 mt-0.5">{item.desc}</p>
                              </div>
                              <span className="text-xs font-bold text-brand-cyan">{item.price}</span>
                            </div>
                          ))}
                        </div>
                        
                        <div className="bg-green-500/10 p-3 rounded-xl border border-green-500/10 text-center text-[11px] text-green-400 font-semibold mt-auto">
                          ✅ Aproveite! Estamos aceitando pedidos online.
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-white/[0.02] rounded-2xl border border-white/5 gap-4"
                      >
                        <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center text-red-400 border border-red-500/20">
                          <Clock size={32} />
                        </div>
                        <h4 className="text-base font-bold text-white">Estabelecimento Fechado</h4>
                        <p className="text-xs text-gray-400 leading-relaxed">
                          Nosso expediente encerrou. O sistema DevARO desativou automaticamente os pedidos online para garantir a integridade da operação.
                        </p>
                        <div className="bg-brand-cyan/5 border border-brand-cyan/15 px-3 py-2 rounded-xl text-[10px] text-brand-cyan font-semibold">
                          🕒 Abrimos amanhã às 11:00
                        </div>
                      </motion.div>
                    )}
                  </div>
                )}

                <div className="mt-6 pt-3 border-t border-white/5 text-center flex justify-around text-gray-500 text-[10px]">
                  <span>🏠 Início</span>
                  <span className="text-brand-cyan">📋 Cardápio</span>
                  <span>👤 Perfil</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const TutorialSection = () => {
  const [activeTopic, setActiveTopic] = useState(0);

  const topics = [
    {
      title: "1. Primeiros Passos",
      content: {
        objective: "Configure a loja antes de iniciar as vendas. Isso garante que cardápio, pedidos, pagamentos, delivery e relatórios funcionem de forma integrada.",
        steps: [
          "Acesse as configurações da loja.",
          "Cadastre nome, logo, endereço e redes sociais.",
          "Configure horários de funcionamento.",
          "Defina taxas de serviço e delivery, inclusive por bairro quando necessário.",
          "Salve e revise os dados."
        ]
      }
    },
    {
      title: "2. Cardápio & Combos",
      content: {
        objective: "Organize seus produtos em categorias e crie ofertas irresistíveis.",
        sections: [
          { subtitle: "Categorias", text: "Crie categorias para organizar os produtos, facilitando a navegação no cardápio digital e o lançamento de pedidos." },
          { subtitle: "Produtos", text: "Cadastre nome, foto, descrição e preço de cada item no sistema." },
          { subtitle: "Complementos", text: "Adicione opções extras e adicionais quando o produto permitir personalização (Ex: bordas, molhos)." },
          { subtitle: "Combos", text: "Monte combinações de produtos para vender conjuntos de itens com uma oferta específica." }
        ]
      }
    },
    {
      title: "3. Realizando Vendas",
      content: {
        objective: "O coração da sua operação. Aprenda a lançar pedidos com agilidade no PDV.",
        steps: [
          "Abra o PDV e selecione os produtos desejados.",
          "Inclua observações ou adicionais, quando necessário.",
          "Confira o pedido e selecione a forma de pagamento (Dinheiro, Cartão ou Pix).",
          "Finalize a venda. O sistema permite geração de QR Code para pagamento via Mercado Pago.",
          "Utilize a opção de impressão para emitir o cupom em impressoras térmicas compatíveis."
        ]
      }
    },
    {
      title: "4. Cozinha & Delivery",
      content: {
        objective: "Acompanhe a produção e gerencie as entregas em tempo real para evitar atrasos.",
        sections: [
          { subtitle: "Painel da Cozinha", text: "Organize a produção usando os estados: Em Preparo e Pronto. Pedidos chegam em tempo real." },
          { subtitle: "Painel de TV", text: "Apresente aos clientes o andamento dos pedidos, com informações como Sendo Preparado e Pronto para Retirada." },
          { subtitle: "Painel do Garçom", text: "Otimizado para tablets e celulares, permitindo lançar e acompanhar pedidos diretamente no atendimento." },
          { subtitle: "Painel de Delivery", text: "Use o painel para acompanhar e organizar as entregas, facilitando o trabalho dos entregadores." }
        ]
      }
    },
    {
      title: "5. Relatórios & Etiquetas",
      content: {
        objective: "Analise seus resultados e profissionalize seu catálogo com etiquetas personalizadas.",
        sections: [
          { subtitle: "Dashboard Administrativo", text: "Acompanhe vendas e faturamento por dia, mês ou período personalizado para identificar oportunidades." },
          { subtitle: "Relatório de Cancelamentos", text: "Consulte cancelamentos e seus motivos para identificar falhas recorrentes e melhorar os processos." },
          { subtitle: "Gerador de Etiquetas", text: "Crie etiquetas personalizadas com códigos de barras, QR Codes e informações detalhadas de produtos." }
        ]
      }
    }
  ];

  return (
    <section id="tutorial" className="py-24 px-6 relative overflow-hidden bg-brand-blue/5">
      <div className="max-w-7xl mx-auto">
        <SectionTitle 
          subtitle="Suporte ao Lojista" 
          title="Tutorial Completo do Sistema" 
          description="Manual prático para operação do seu estabelecimento. Aprenda a dominar todas as ferramentas do DevARO Nuvem de forma simples."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-2">
            {topics.map((topic, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTopic(idx)}
                className={`flex items-center justify-between p-5 rounded-2xl border transition-all text-left ${activeTopic === idx ? "bg-brand-cyan text-brand-dark border-brand-cyan shadow-lg shadow-brand-cyan/20" : "bg-white/5 text-gray-400 border-white/10 hover:bg-white/10"}`}
              >
                <span className="font-semibold text-sm md:text-base">{topic.title}</span>
                <ChevronRight size={18} className={activeTopic === idx ? "text-brand-dark" : "text-gray-600"} />
              </button>
            ))}
            <div className="mt-6 p-6 bg-brand-blue/10 border border-brand-blue/20 rounded-2xl">
              <div className="flex items-center gap-3 text-brand-cyan mb-2">
                <BookOpen size={20} />
                <h4 className="font-bold text-sm">Precisa de mais ajuda?</h4>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed mb-4">
                Nosso suporte técnico está disponível para ajudar na sua transição para a operação digital.
              </p>
              <a href="https://wa.me/5585987582159" target="_blank" className="text-xs font-bold text-white hover:text-brand-cyan transition-colors underline">Falar com especialista</a>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-8">
            <motion.div
              key={activeTopic}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass p-8 md:p-12 rounded-[2.5rem] min-h-[500px] flex flex-col gap-8"
            >
              <div>
                <h3 className="text-3xl font-bold font-display text-white mb-4">{topics[activeTopic].title}</h3>
                <p className="text-gray-400 leading-relaxed italic border-l-4 border-brand-cyan pl-6 mb-8">{topics[activeTopic].content.objective}</p>
              </div>

              {topics[activeTopic].content.steps ? (
                <div className="space-y-6">
                  <h4 className="text-brand-cyan font-bold uppercase text-xs tracking-widest">Passo a Passo:</h4>
                  <div className="grid gap-4">
                    {topics[activeTopic].content.steps.map((step, sIdx) => (
                      <div key={sIdx} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                        <div className="w-8 h-8 rounded-full bg-brand-cyan text-brand-dark flex items-center justify-center font-bold shrink-0 text-sm">{sIdx + 1}</div>
                        <p className="text-gray-300 text-sm mt-1 leading-relaxed">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {topics[activeTopic].content.sections?.map((section, sIdx) => (
                    <div key={sIdx} className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-brand-cyan/30 transition-colors">
                      <h4 className="text-brand-cyan font-bold text-sm mb-2">{section.subtitle}</h4>
                      <p className="text-gray-400 text-xs leading-relaxed">{section.text}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-auto pt-8 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] text-gray-500 font-mono">DevARO Nuvem • Tutorial do Lojista</span>
                <div className="flex items-center gap-2 text-brand-cyan text-xs font-bold">
                  <CheckCircle2 size={14} /> Operação Conectada
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen selection:bg-brand-cyan selection:text-brand-dark">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b-0 mt-4 mx-4 md:mx-12 rounded-2xl">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <div onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="cursor-pointer">
            <Logo type="horizontal" className="h-24 md:h-28" />
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection("cliente")} className="text-sm font-medium hover:text-brand-cyan transition-colors">Cliente</button>
            <button onClick={() => scrollToSection("operacional")} className="text-sm font-medium hover:text-brand-cyan transition-colors">Operacional</button>
            <button onClick={() => scrollToSection("pdv")} className="text-sm font-medium hover:text-brand-cyan transition-colors">PDV</button>
            <button onClick={() => scrollToSection("admin")} className="text-sm font-medium hover:text-brand-cyan transition-colors">Admin</button>
            <button onClick={() => scrollToSection("tutorial")} className="text-sm font-medium hover:text-brand-cyan transition-colors text-brand-cyan font-bold">Tutorial</button>
            <button onClick={() => scrollToSection("tecnico")} className="text-sm font-medium hover:text-brand-cyan transition-colors">Diferenciais</button>
            <a 
              href="https://wa.me/5585987582159" 
              target="_blank" 
              className="bg-brand-blue hover:bg-brand-blue/80 px-6 py-2.5 rounded-full text-sm font-semibold transition-all flex items-center gap-2"
            >
              Falar com Consultor
            </a>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden glass border-t border-white/10 p-6 flex flex-col gap-4 rounded-b-2xl"
          >
            <button onClick={() => scrollToSection("cliente")} className="text-left py-2">Cliente</button>
            <button onClick={() => scrollToSection("operacional")} className="text-left py-2">Operacional</button>
            <button onClick={() => scrollToSection("pdv")} className="text-left py-2">PDV</button>
            <button onClick={() => scrollToSection("admin")} className="text-left py-2">Admin</button>
            <button onClick={() => scrollToSection("tutorial")} className="text-left py-2 text-brand-cyan font-bold underline">Tutorial</button>
            <button onClick={() => scrollToSection("tecnico")} className="text-left py-2">Diferenciais</button>
            <a 
              href="https://wa.me/5585987582159" 
              target="_blank" 
              className="bg-brand-blue py-3 rounded-xl text-center font-semibold flex items-center justify-center gap-2"
            >
              <MessageCircle size={18} /> WhatsApp
            </a>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold font-display leading-tight mb-6">
              O Futuro da sua <span className="text-gradient">Empresa</span> está na Nuvem.
            </h1>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed">
              Elimine erros de comunicação e acelere seu atendimento com o DevARO. 
              Um sistema <span className="text-white font-semibold">Mobile First</span> completo para empresas e negócios modernos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://dev-aro-clientes.vercel.app/?view=showcase&product=bc14dca8-73d6-44e0-a400-da752db2f481" 
                className="bg-brand-blue hover:bg-brand-blue/80 px-8 py-4 rounded-full text-lg font-semibold transition-all flex items-center justify-center gap-2 group"
              >
                Solicitar Demonstração <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </a>
              <button 
                onClick={() => scrollToSection("cliente")}
                className="glass hover:bg-white/10 px-8 py-4 rounded-full text-lg font-semibold transition-all"
              >
                Ver Funcionalidades
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-brand-blue/20 blur-3xl rounded-full"></div>
            <Logo type="icon" className="relative w-full max-w-4xl mx-auto drop-shadow-2xl animate-float" />
          </motion.div>
        </div>
      </section>

      {/* Interactive Showcase */}
      <InteractiveShowcase />

      {/* 1. Experiência do Cliente */}
      <section id="cliente" className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <SectionTitle 
            subtitle="Front-end" 
            title="Experiência do Cliente Elevada" 
            description="Proporcione uma jornada moderna e intuitiva para seus clientes, desde a escolha do produto até a retirada."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard 
              icon={Smartphone} 
              title="Menu Digital: Mercado Pago" 
              description="Atendimento local e delivery com pagamento integrado via Mercado Pago. O QR Code de pagamento aparece direto na tela, funcionando de forma unificada no PDV, painel de atendimento e cardápio digital."
              isNew
            />
            <FeatureCard 
              icon={QrCode} 
              title="Autoatendimento QR Code" 
              description="Acesso rápido ao cardápio vinculado diretamente ao cliente, sem necessidade de intermediários."
            />
            <FeatureCard 
              icon={Truck} 
              title="Cálculo de Frete Inteligente" 
              description="Cálculo automático de frete com regras flexíveis definidas pelo administrador."
            />
            <FeatureCard 
              icon={CheckCircle2} 
              title="Programa de Fidelidade" 
              description="Gestão automática de pontos e benefícios para fidelizar seus clientes recorrentes."
            />
            <FeatureCard 
              icon={Monitor} 
              title="Status do Pedido" 
              description="O cliente consulta o status do preparo e entrega em tempo real, direto do seu dispositivo."
            />
          </div>
        </div>
      </section>

      {/* 2. Gestão Operacional */}
      <section id="operacional" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle 
            subtitle="Staff Panels" 
            title="Gestão Operacional de Alta Performance" 
            description="Ferramentas otimizadas para sua equipe trabalhar com agilidade e zero erros."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard 
              icon={CreditCard} 
              title="PDV de Balcão" 
              description="Interface otimizada para vendas rápidas presenciais, integrada com pagamentos."
            />
            <FeatureCard 
              icon={ClipboardList} 
              title="Gestão de Comandas" 
              description="Controle total sobre pedidos pendentes e fechamento instantâneo de contas."
            />
            <FeatureCard 
              icon={Users} 
              title="Painel de Atendimento" 
              description="Ferramenta móvel para lançamento de pedidos diretamente do ponto de atendimento."
            />
            <FeatureCard 
              icon={Zap} 
              title="PDS (Production System)" 
              description="Painel digital para gerenciar a fila de produção em tempo real, sem papel e sem confusão."
            />
            <FeatureCard 
              icon={Truck} 
              title="Logística de Entregas" 
              description="Controle de entregadores e status de pedidos de delivery em tempo real."
            />
          </div>
        </div>
      </section>

      {/* PDV Deep Dive */}
      <section id="pdv" className="py-24 px-6 bg-brand-blue/5">
        <div className="max-w-7xl mx-auto">
          <SectionTitle 
            subtitle="O Coração da Operação" 
            title="PDVDevARO: Ágil, Intuitivo e Resiliente" 
            description="Projetado para manter sua empresa vendendo, não importa o que aconteça."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* 1. Gestão de Vendas Multimodal */}
            <div className="glass p-8 rounded-3xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-brand-blue/20 flex items-center justify-center text-brand-cyan">
                  <Store size={24} />
                </div>
                <h3 className="text-2xl font-bold font-display">Gestão Multimodal</h3>
              </div>
              <ul className="space-y-4 text-gray-400">
                <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand-cyan shrink-0" /> <span><strong className="text-white">Venda de Balcão:</strong> Fluxo rápido para compra e retirada imediata.</span></li>
                <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand-cyan shrink-0" /> <span><strong className="text-white">Mesas e Comandas:</strong> Busca por número, adição de itens e fechamento parcial/total.</span></li>
                <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand-cyan shrink-0" /> <span><strong className="text-white">Delivery:</strong> Registro completo com endereço, telefone e atribuição de entregador.</span></li>
              </ul>
            </div>

            {/* 2. Controle de Produtos e Estoque */}
            <div className="glass p-8 rounded-3xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-brand-blue/20 flex items-center justify-center text-brand-cyan">
                  <Barcode size={24} />
                </div>
                <h3 className="text-2xl font-bold font-display">Produtos e Estoque</h3>
              </div>
              <ul className="space-y-4 text-gray-400">
                <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand-cyan shrink-0" /> <span><strong className="text-white">Busca Inteligente:</strong> Localização por nome, categoria ou código de barras.</span></li>
                <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand-cyan shrink-0" /> <span><strong className="text-white">Venda por Peso:</strong> Integração nativa via Web Serial API para balanças USB/Serial.</span></li>
                <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand-cyan shrink-0" /> <span><strong className="text-white">Baixa Automática:</strong> Atualização de estoque em tempo real a cada venda.</span></li>
                <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand-cyan shrink-0" /> <span><strong className="text-white">Etiquetas:</strong> Geração instantânea de etiquetas de preço e gôndola via Gerador de Etiquetas.</span></li>
              </ul>
            </div>

            {/* 3. Flexibilidade de Pagamentos */}
            <div className="glass p-8 rounded-3xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-brand-blue/20 flex items-center justify-center text-brand-cyan">
                  <Wallet size={24} />
                </div>
                <h3 className="text-2xl font-bold font-display">Pagamentos Flexíveis</h3>
              </div>
              <ul className="space-y-4 text-gray-400">
                <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand-cyan shrink-0" /> <span><strong className="text-white">Pagamento Digital:</strong> Mercado Pago integrado no PDV, painel do atendente e cardápios interno/externo com exibição do QR Code direto na tela.</span></li>
                <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand-cyan shrink-0" /> <span><strong className="text-white">Pagamentos Mistos:</strong> Use múltiplos métodos em uma única conta.</span></li>
                <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand-cyan shrink-0" /> <span><strong className="text-white">Modalidades:</strong> PIX, Cartões, Dinheiro, Vales e Cashback.</span></li>
                <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand-cyan shrink-0" /> <span><strong className="text-white">Calculadora de Troco:</strong> Agilidade garantida no recebimento em dinheiro.</span></li>
              </ul>
            </div>

            {/* 4. Gestão de Caixa */}
            <div className="glass p-8 rounded-3xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-brand-blue/20 flex items-center justify-center text-brand-cyan">
                  <FileText size={24} />
                </div>
                <h3 className="text-2xl font-bold font-display">Gestão de Caixa</h3>
              </div>
              <ul className="space-y-4 text-gray-400">
                <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand-cyan shrink-0" /> <span><strong className="text-white">Turnos:</strong> Controle rigoroso de abertura e fechamento com conferência.</span></li>
                <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand-cyan shrink-0" /> <span><strong className="text-white">Sangria e Suprimento:</strong> Registro de movimentações com justificativa.</span></li>
                <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand-cyan shrink-0" /> <span><strong className="text-white">Relatórios:</strong> Resumo detalhado por método de pagamento e vendas.</span></li>
              </ul>
            </div>

            {/* 5. Inteligência e Fidelização */}
            <div className="glass p-8 rounded-3xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-brand-blue/20 flex items-center justify-center text-brand-cyan">
                  <History size={24} />
                </div>
                <h3 className="text-2xl font-bold font-display">Inteligência e Fidelidade</h3>
              </div>
              <ul className="space-y-4 text-gray-400">
                <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand-cyan shrink-0" /> <span><strong className="text-white">Identificação:</strong> Busca rápida de clientes por CPF ou Telefone.</span></li>
                <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand-cyan shrink-0" /> <span><strong className="text-white">Cashback Automático:</strong> Cálculo e aplicação de créditos durante a venda.</span></li>
                <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand-cyan shrink-0" /> <span><strong className="text-white">Histórico:</strong> Perfil do cliente e preferências sempre à mão.</span></li>
              </ul>
            </div>

            {/* 6. Tecnologia e Resiliência */}
            <div className="glass p-8 rounded-3xl border-brand-cyan/30">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-brand-cyan/20 flex items-center justify-center text-brand-cyan">
                  <WifiOff size={24} />
                </div>
                <h3 className="text-2xl font-bold font-display">Tecnologia e Resiliência</h3>
              </div>
              <ul className="space-y-4 text-gray-400">
                <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand-cyan shrink-0" /> <span><strong className="text-white">Modo Contingência:</strong> Continue vendendo offline. Sincronização automática com a Nuvem.</span></li>
                <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand-cyan shrink-0" /> <span><strong className="text-white">Impressão Térmica:</strong> Suporte para cupons de 58mm e 80mm.</span></li>
                <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand-cyan shrink-0" /> <span><strong className="text-white">Responsividade:</strong> Otimizado para Desktop, Tablets e Celulares.</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Administração e Estratégia */}
      <section id="admin" className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <SectionTitle 
            subtitle="Back-office" 
            title="Administração e Estratégia" 
            description="Tenha o controle total do seu negócio em suas mãos, de qualquer lugar do mundo."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard 
              icon={FileText} 
              title="Notas Fiscais & Reforma Tributária" 
              description="Emissão de NF-e e NFC-e via API FocusNFE, já atualizada com as normas da Reforma Tributária. Requer conta na Focus para emissão ilimitada."
              isNew
            />
            <FeatureCard 
              icon={Clock} 
              title="Automação de Horários" 
              description="Abertura e fechamento automatizados dos cardápios e canais de atendimento de acordo com os horários programados."
              isNew
            />
            <FeatureCard 
              icon={LayoutDashboard} 
              title="Dashboard Administrativo" 
              description="Visão geral de vendas, pedidos e desempenho da empresa em gráficos intuitivos."
            />
            <FeatureCard 
              icon={TrendingUp} 
              title="Cálculo de Lucro & Relatórios" 
              description="Acompanhe sua margem real com relatórios detalhados de lucratividade por produto e período."
              isNew
            />
            <FeatureCard 
              icon={Tag} 
              title="Gerador de Etiquetas" 
              description="Criação de etiquetas de gôndola, lacres de segurança e códigos de barras. Compatível com impressoras térmicas (Zebra, Elgin) e folhas A4 Pimaco."
              isNew
            />
            <FeatureCard 
              icon={Store} 
              title="Inventário e Catálogo" 
              description="Controle de produtos, preços, categorias e disponibilidade em tempo real."
            />
            <FeatureCard 
              icon={Users} 
              title="Gestão de Equipe" 
              description="Controle de permissões e comissões independentes para cada colaborador."
            />
            <FeatureCard 
              icon={MessageCircle} 
              title="CRM de Clientes" 
              description="Base de dados para ações de marketing direcionadas e fidelização estratégica."
            />
            <FeatureCard 
              icon={ShieldCheck} 
              title="White Label" 
              description="Personalização total de cores, logotipos e informações com a identidade da sua marca."
            />
            <FeatureCard 
              icon={Cloud} 
              title="Super Admin" 
              description="Gerencie múltiplas unidades ou franquias a partir de um único portal centralizado."
            />
          </div>
        </div>
      </section>

      {/* Tutorial Section */}
      <TutorialSection />

      {/* 4. Diferenciais Técnicos */}
      <section id="tecnico" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle 
            subtitle="Diferenciais" 
            title="Tecnologia de Ponta" 
            description="Arquitetura moderna para garantir que seu negócio nunca pare."
          />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex flex-col gap-4">
              <div className="text-brand-cyan font-bold text-4xl font-display italic">PWA</div>
              <h4 className="font-bold text-lg">App Nativo</h4>
              <p className="text-gray-400 text-sm">Instale no Android, iOS ou Windows. Funciona offline para consultas.</p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="text-brand-cyan font-bold text-4xl font-display italic">100%</div>
              <h4 className="font-bold text-lg">Sincronização Real</h4>
              <p className="text-gray-400 text-sm">Atualizações instantâneas entre atendimento, produção e cliente via nuvem.</p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="text-brand-cyan font-bold text-4xl font-display italic">Multi</div>
              <h4 className="font-bold text-lg">Arquitetura Loja</h4>
              <p className="text-gray-400 text-sm">Suporte a diferentes unidades através de subdomínios ou slugs.</p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="text-brand-cyan font-bold text-4xl font-display italic">Safe</div>
              <h4 className="font-bold text-lg">Segurança Avançada</h4>
              <p className="text-gray-400 text-sm">Controle de acesso granular por níveis de permissão (Admin, Staff, etc).</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto glass p-12 rounded-[3rem] text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/20 blur-[100px] -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-cyan/10 blur-[100px] -ml-32 -mb-32"></div>
          
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-6 relative z-10">
            Pronto para transformar sua <span className="text-gradient">gestão</span>?
          </h2>
          <p className="text-gray-400 mb-10 text-lg relative z-10">
            Junte-se a dezenas de empresas que já utilizam o DevARO para crescer.
          </p>
          <a 
            href="https://dev-aro-clientes.vercel.app/?view=showcase&product=bc14dca8-73d6-44e0-a400-da752db2f481" 
            className="inline-flex bg-brand-cyan text-brand-dark hover:bg-white px-10 py-4 rounded-full text-xl font-bold transition-all relative z-10"
          >
            Começar Agora
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <Logo type="horizontal" className="h-20" />
          <p className="text-gray-500 text-sm">© 2026 DevARO - Tecnologia em Movimento. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-brand-cyan transition-colors">Privacidade</a>
            <a href="#" className="text-gray-400 hover:text-brand-cyan transition-colors">Termos</a>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/5585987582159" 
        target="_blank"
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
      >
        <MessageCircle size={32} fill="currentColor" />
      </a>

      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
