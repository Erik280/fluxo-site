import {
  ArrowRight,
  Building2,
  Check,
  Crown,
  Factory,
  HeartPulse,
  Layers,
  Rocket,
  Settings,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  Truck,
  Users,
} from 'lucide-react'
import { type DemoContext } from '../config/siteConfig'

interface PlansAndOnboardingSectionProps {
  onOpenDemo: (ctx?: DemoContext) => void
}

const onboardingSteps = [
  {
    step: 'Passo 01',
    icon: ShieldCheck,
    title: 'Ativação & Conexão Oficial',
    desc: 'Homologação assistida da API Oficial da Meta (WhatsApp Cloud API) no seu número comercial ou migração suave sem queda no atendimento.',
    accent: 'emerald',
  },
  {
    step: 'Passo 02',
    icon: Settings,
    title: 'Configuração Sob Medida',
    desc: 'Parametrizamos seus setores, logins da equipe, regras de Roleta, etiquetas, respostas rápidas, fluxos e colunas do Kanban.',
    accent: 'sky',
  },
  {
    step: 'Passo 03',
    icon: Rocket,
    title: 'Treinamento & Go-Live Rápido',
    desc: 'Capacitação prática dos operadores e gestores (Web + App Mobile) com acompanhamento próximo e entrega em até 5 dias.',
    accent: 'purple',
  },
]

const plans = [
  {
    name: 'Essencial',
    badge: 'Equipes em Estruturação',
    description:
      'Saia definitivamente do WhatsApp Web comum com logins individuais, fila organizada e CRM visual.',
    featured: false,
    ctaLabel: 'Solicitar Proposta Essencial',
    features: [
      'Multiatendente no mesmo número de WhatsApp',
      'Chat em tempo real com assinatura automática de autoria',
      'CRM Funil Kanban customizável + Mini-Chat em popup',
      'Fila geral de triagem, Etiquetas e Respostas Rápidas',
      'Biblioteca de mídias e player de áudio acelerado (1.5x / 2.0x)',
      'Histórico perpétuo em nuvem com backup diário',
      'Opção de adicionar App Mobile SeuFluxo (Android & iOS)',
    ],
  },
  {
    name: 'Profissional',
    badge: 'Mais Escolhido',
    description:
      'Operação comercial completa com Torre ao Vivo, Roleta inteligente, Campanhas, IA e App Mobile incluso.',
    featured: true,
    ctaLabel: 'Agendar Demo do Profissional',
    features: [
      'Tudo do plano Essencial incluso',
      'Torre de Controle ao Vivo com auditoria em 1 clique',
      'Setores ilimitados + Roleta Rotacional (Round-Robin)',
      'App Mobile Nativo SeuFluxo (Android & iOS) incluso',
      'Campanhas segmentadas com cadência anti-bloqueio',
      'Gatilhos automáticos ao mover cards no Kanban ou setor',
      'Agente de IA com Base de Conhecimento + Construtor de Fluxos',
      'Integração direta WhatsApp Meta Cloud API Oficial',
    ],
  },
  {
    name: 'Enterprise',
    badge: 'Migração & Customização',
    description:
      'Para operações de alto volume que precisam de migração assistida, regras sob medida e SLA prioritário.',
    featured: false,
    ctaLabel: 'Falar com Engenharia Comercial',
    features: [
      'Tudo do plano Profissional sem gargalos de escala',
      'Migração assistida sem queda (Umbler Talk, WhatsApp Web, etc.)',
      'Desenvolvimento de customizações e integrações sob medida',
      'Protocolos personalizados de encerramento e satisfação',
      'Servidores dedicados de alta disponibilidade e LGPD',
      'Treinamento dedicado para toda a equipe e gerência',
      'Canal de suporte prioritário direto com a engenharia',
    ],
  },
]

const segments = [
  { icon: Factory, label: 'Indústrias & Automação B2B' },
  { icon: Store, label: 'Varejo & Comércio Multissetor' },
  { icon: Truck, label: 'Distribuidoras & Atacado' },
  { icon: HeartPulse, label: 'Clínicas & Saúde' },
  { icon: Building2, label: 'Imobiliárias & Construtoras' },
  { icon: Users, label: 'Escritórios & Serviços' },
]

export function PlansAndOnboardingSection({ onOpenDemo }: PlansAndOnboardingSectionProps) {
  return (
    <section id="planos" className="relative bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Guided 3-Step Onboarding */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
            <Layers className="h-3.5 w-3.5" />
            Implantação Assistida Sem Interrupção
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Sua Operação Rodando com Controle Total em 3 Passos
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Nossa equipe de tecnologia acompanha toda a virada — da conexão da API Oficial até o
            treinamento dos atendentes.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {onboardingSteps.map(({ step, icon: Icon, title, desc, accent }) => (
            <div
              key={step}
              className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono-tech rounded-lg px-2.5 py-1 text-xs font-extrabold ${
                    accent === 'emerald'
                      ? 'bg-emerald-50 text-emerald-700'
                      : accent === 'sky'
                        ? 'bg-sky-50 text-sky-700'
                        : 'bg-purple-50 text-purple-700'
                  }`}
                >
                  {step}
                </span>
                <Icon
                  className={`h-5 w-5 ${
                    accent === 'emerald'
                      ? 'text-emerald-600'
                      : accent === 'sky'
                        ? 'text-sky-600'
                        : 'text-purple-600'
                  }`}
                />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
            </div>
          ))}
        </div>

        {/* Plans Header */}
        <div className="mx-auto mt-20 max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
            <Crown className="h-3.5 w-3.5" />
            Planos Corporativos SeuFluxo
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Estrutura Sob Medida para o Tamanho da Sua Equipe
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Sem taxas escondidas sobre o consumo oficial da Meta. Escolha o formato ideal e receba
            uma demonstração personalizada.
          </p>
        </div>

        {/* 3 Plans Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col justify-between rounded-3xl p-7 transition sm:p-8 ${
                plan.featured
                  ? 'border-2 border-emerald-500 bg-[#071619] text-white shadow-2xl shadow-emerald-950/25 lg:-translate-y-2'
                  : 'border border-slate-200 bg-white text-slate-900 shadow-sm hover:border-emerald-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider ${
                      plan.featured
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {plan.featured && <Sparkles className="h-3 w-3" />}
                    {plan.badge}
                  </span>
                  {plan.featured && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#00E5CC]">
                      <Smartphone className="h-3.5 w-3.5" />
                      Web + App
                    </span>
                  )}
                </div>

                <h3
                  className={`mt-5 text-2xl font-extrabold ${
                    plan.featured ? 'text-white' : 'text-slate-950'
                  }`}
                >
                  SeuFluxo {plan.name}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    plan.featured ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {plan.description}
                </p>

                <div
                  className={`my-6 border-y py-4 ${
                    plan.featured ? 'border-white/10' : 'border-slate-100'
                  }`}
                >
                  <div
                    className={`text-xs font-bold uppercase tracking-wider ${
                      plan.featured ? 'text-emerald-300' : 'text-emerald-700'
                    }`}
                  >
                    Licenciamento Corporativo
                  </div>
                  <div
                    className={`mt-1 text-lg font-extrabold ${
                      plan.featured ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    Sob consulta conforme equipe
                  </div>
                  <div
                    className={`mt-0.5 text-xs ${
                      plan.featured ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    Implantação assistida + faturamento Meta 100% direto
                  </div>
                </div>

                <ul className="space-y-3">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          plan.featured ? 'text-emerald-400' : 'text-emerald-600'
                        }`}
                      />
                      <span className={plan.featured ? 'text-slate-200' : 'text-slate-700'}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenDemo({
                    source: `Card Plano ${plan.name}`,
                    planName: `SeuFluxo ${plan.name}`,
                    notes: `Tenho interesse no plano SeuFluxo ${plan.name}.`,
                  })
                }
                className={`mt-8 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-extrabold transition ${
                  plan.featured
                    ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/25 hover:bg-emerald-400'
                    : 'bg-slate-900 text-white hover:bg-emerald-600'
                }`}
              >
                {plan.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Segments Strip */}
        <div className="mt-16 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="text-center text-xs font-extrabold uppercase tracking-[0.16em] text-slate-500">
            Segmentos que transformam o atendimento com o SeuFluxo
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {segments.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-slate-100 bg-slate-50/70 px-3 py-4 text-center"
              >
                <Icon className="h-5 w-5 text-emerald-600" />
                <span className="text-xs font-bold text-slate-700 leading-snug">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
