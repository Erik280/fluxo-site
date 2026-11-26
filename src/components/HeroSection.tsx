import { useState } from 'react'
import {
  ArrowRight,
  Bell,
  Bot,
  CheckCheck,
  Clock,
  ExternalLink,
  FileText,
  Kanban,
  Layers,
  MessageSquare,
  Mic,
  PauseCircle,
  Play,
  Radio,
  RefreshCw,
  Send,
  ShieldCheck,
  Smartphone,
  User,
  Users,
  X,
} from 'lucide-react'
import { siteConfig, type DemoContext } from '../config/siteConfig'

interface HeroSectionProps {
  onOpenDemo: (ctx?: DemoContext) => void
}

interface LiveLeadCard {
  id: string
  name: string
  phone: string
  preview: string
  time: string
  mode: 'Humano' | 'Bot Ativo'
  unread?: number
  attendant: string
  sector: string
  isAudio?: boolean
  chatMessages: { from: 'in' | 'out'; sender?: string; text: string; time: string; isDoc?: boolean }[]
}

const heroColumns: {
  id: string
  title: string
  subtitle: string
  sector: string
  status: 'Aguardando' | 'Online' | 'Pausa'
  count: number
  accent: string
  leads: LiveLeadCard[]
}[] = [
  {
    id: 'queue',
    title: 'Não Atribuídos',
    subtitle: 'Fila Geral de Triagem',
    sector: 'Fila de Espera',
    status: 'Aguardando',
    count: 14,
    accent: 'amber',
    leads: [
      {
        id: 'l1',
        name: 'Construtora Horizonte',
        phone: '5511****-8410',
        preview: 'Mensagem de voz (0:34)',
        time: '15:05',
        mode: 'Humano',
        unread: 3,
        attendant: 'Fila Geral',
        sector: 'Triagem',
        isAudio: true,
        chatMessages: [
          { from: 'in', text: 'Boa tarde! Precisamos de cotação para 12 unidades com entrega em São Paulo.', time: '15:02' },
          { from: 'in', text: 'Conseguem enviar a tabela atualizada ainda hoje?', time: '15:05' },
        ],
      },
      {
        id: 'l2',
        name: 'Clínica Vida Plena',
        phone: '5511****-3921',
        preview: 'Queremos integrar 8 atendentes no mesmo número.',
        time: '14:58',
        mode: 'Bot Ativo',
        unread: 1,
        attendant: 'Fila Geral',
        sector: 'Comercial',
        chatMessages: [
          { from: 'in', text: 'Olá, queremos integrar 8 atendentes no mesmo número oficial.', time: '14:57' },
          { from: 'out', sender: 'Agente IA SeuFluxo', text: 'Perfeito! Já direcionei sua solicitação para o setor Comercial.', time: '14:58' },
        ],
      },
    ],
  },
  {
    id: 'carlos',
    title: 'Carlos Mendes',
    subtitle: 'Comercial • Na Roleta',
    sector: 'Comercial',
    status: 'Online',
    count: 28,
    accent: 'emerald',
    leads: [
      {
        id: 'l3',
        name: 'Metalúrgica Prime',
        phone: '5519****-7712',
        preview: 'Proposta aprovada! Pode seguir com o pedido.',
        time: '15:08',
        mode: 'Humano',
        unread: 2,
        attendant: 'Carlos Mendes',
        sector: 'Comercial',
        chatMessages: [
          { from: 'out', sender: 'Carlos Mendes', text: 'Segue a proposta comercial revisada com as condições acordadas.', time: '14:40' },
          { from: 'out', sender: 'Carlos Mendes', text: 'Proposta_Comercial_Prime_2026.pdf', time: '14:41', isDoc: true },
          { from: 'in', text: 'Proposta aprovada! Pode seguir com o pedido e emitir o faturamento.', time: '15:08' },
        ],
      },
      {
        id: 'l4',
        name: 'Distribuidora Atlas',
        phone: '5511****-5520',
        preview: 'Transferido pela Roleta do setor Comercial',
        time: '14:51',
        mode: 'Bot Ativo',
        attendant: 'Carlos Mendes',
        sector: 'Comercial',
        chatMessages: [
          { from: 'in', text: 'Gostaria de saber os prazos de implantação para nossa equipe.', time: '14:49' },
          { from: 'out', sender: 'Carlos Mendes', text: 'Olá! A implantação completa com treinamento leva até 5 dias úteis.', time: '14:51' },
        ],
      },
    ],
  },
  {
    id: 'fernanda',
    title: 'Fernanda Costa',
    subtitle: 'Balcão & Pedidos • Na Roleta',
    sector: 'Balcão',
    status: 'Online',
    count: 19,
    accent: 'emerald',
    leads: [
      {
        id: 'l5',
        name: 'Padaria & Café Central',
        phone: '5511****-9014',
        preview: 'Comprovante enviado. Quando sai a entrega?',
        time: '15:04',
        mode: 'Humano',
        unread: 1,
        attendant: 'Fernanda Costa',
        sector: 'Balcão',
        chatMessages: [
          { from: 'in', text: 'Comprovante enviado. Quando sai a entrega do lote?', time: '15:04' },
          { from: 'out', sender: 'Fernanda Costa', text: 'Recebido! Seu pedido já entrou na coluna Separação no nosso Kanban.', time: '15:05' },
        ],
      },
      {
        id: 'l6',
        name: 'Studio Arquitetura',
        phone: '5541****-1182',
        preview: 'Obrigada pelo retorno rápido no WhatsApp!',
        time: '14:32',
        mode: 'Humano',
        attendant: 'Fernanda Costa',
        sector: 'Balcão',
        chatMessages: [
          { from: 'in', text: 'Obrigada pelo retorno rápido no WhatsApp! Atendimento impecável.', time: '14:32' },
        ],
      },
    ],
  },
  {
    id: 'rafael',
    title: 'Rafael Souza',
    subtitle: 'Financeiro • Roleta Pausada',
    sector: 'Financeiro',
    status: 'Pausa',
    count: 9,
    accent: 'slate',
    leads: [
      {
        id: 'l7',
        name: 'Grupo Vanguarda',
        phone: '5521****-6240',
        preview: 'Nota fiscal recebida, obrigado!',
        time: '14:15',
        mode: 'Humano',
        attendant: 'Rafael Souza',
        sector: 'Financeiro',
        chatMessages: [
          { from: 'out', sender: 'Rafael Souza', text: 'NF-e_48291_GrupoVanguarda.pdf', time: '14:10', isDoc: true },
          { from: 'in', text: 'Nota fiscal recebida, obrigado!', time: '14:15' },
        ],
      },
    ],
  },
]

const trustPillars = [
  { icon: Users, label: '1 Número, Equipe Ilimitada' },
  { icon: ShieldCheck, label: 'API Oficial Meta Cloud' },
  { icon: Smartphone, label: 'App Mobile Nativo iOS & Android' },
  { icon: RefreshCw, label: 'Roleta Justa por Setor' },
]

export function HeroSection({ onOpenDemo }: HeroSectionProps) {
  const [selectedLead, setSelectedLead] = useState<LiveLeadCard | null>(null)

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#061114] pb-20 pt-28 text-white sm:pb-28 sm:pt-36"
    >
      {/* Background atmospheric glow + architectural grid */}
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[540px] w-[900px] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-teal-400/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header Copy */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-300 backdrop-blur-md sm:rounded-full sm:py-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>API Oficial Meta Cloud</span>
            <span className="h-1 w-1 rounded-full bg-emerald-400/60" />
            <span>Web em {siteConfig.appDomainDisplay} + App Mobile Próprio</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            Do Caos do WhatsApp Web à{' '}
            <span className="bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-300 bg-clip-text text-transparent">
              Alta Performance Operacional.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            A plataforma definitiva para empresas que vendem e atendem pelo WhatsApp: central{' '}
            <strong className="font-semibold text-white">multiatendente no mesmo número</strong>,{' '}
            <strong className="font-semibold text-white">Torre de Controle ao vivo</strong>,{' '}
            <strong className="font-semibold text-white">Roleta por Setor</strong>,{' '}
            <strong className="font-semibold text-white">CRM Kanban</strong>, IA e{' '}
            <strong className="font-semibold text-emerald-300">Aplicativo Mobile próprio</strong>{' '}
            para acompanhar tudo na palma da mão.
          </p>

          {/* Primary Action Buttons */}
          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <button
              type="button"
              onClick={() => onOpenDemo({ source: 'Hero — Agendar Demonstração ao Vivo' })}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-7 py-4 text-base font-extrabold text-slate-950 shadow-xl shadow-emerald-500/25 transition hover:-translate-y-0.5 hover:bg-emerald-400 sm:w-auto"
            >
              Agendar Demonstração ao Vivo
              <ArrowRight className="h-5 w-5" />
            </button>

            <a
              href="#plataforma"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-7 py-4 text-base font-bold text-white backdrop-blur-md transition hover:border-emerald-400/40 hover:bg-white/10 sm:w-auto"
            >
              <Play className="h-4 w-4 text-emerald-400" />
              Explorar a Plataforma
            </a>
          </div>

          {/* Direct link to app.seufluxo.com.br */}
          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400">
            <span>Já utiliza o SeuFluxo?</span>
            <a
              href={siteConfig.appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-emerald-300 underline decoration-emerald-400/40 underline-offset-4 transition hover:text-emerald-200"
            >
              Entrar em {siteConfig.appDomainDisplay}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {/* 4 Trust Pillars */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {trustPillars.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-xs font-semibold text-slate-200"
              >
                <Icon className="h-4 w-4 shrink-0 text-emerald-400" />
                <span className="text-left leading-tight">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Live Platform Stage (Web + Floating Mobile Companion) */}
        <div className="relative mx-auto mt-14 max-w-6xl">
          {/* Interactive hint pill */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-400">
            <span className="inline-flex items-center gap-2 font-medium text-emerald-300">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              Prévia interativa: clique em qualquer atendimento abaixo para abrir o Mini-Chat de supervisão
            </span>
            <span className="font-mono-tech hidden text-[11px] text-slate-400 sm:inline">
              https://{siteConfig.appDomainDisplay}/live
            </span>
          </div>

          {/* Browser Mockup Frame */}
          <div className="relative overflow-hidden rounded-2xl border border-emerald-400/20 bg-[#f8fafc] text-slate-900 shadow-[0_30px_90px_-15px_rgba(0,0,0,0.75)]">
            {/* Browser top chrome */}
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100 px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-400" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-500">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                <span className="font-mono-tech">{siteConfig.appDomainDisplay}</span>
              </div>
              <div className="hidden items-center gap-2 sm:flex">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200">
                  <Radio className="h-3 w-3" />
                  Meta API Conectada
                </span>
              </div>
            </div>

            {/* App Shell: Left Slim Sidebar + Live Monitor */}
            <div className="flex min-h-[420px]">
              {/* Authentic SeuFluxo Left Icon Sidebar */}
              <div className="hidden w-14 shrink-0 flex-col items-center justify-between border-r border-slate-200 bg-white py-4 sm:flex">
                <div className="flex flex-col items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 ring-1 ring-emerald-200">
                    <img src="/fluxo-light.png" alt="SF" className="h-5 w-5 object-contain" />
                  </div>
                  <div className="h-px w-7 bg-slate-200" />
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400">
                    <Kanban className="h-4 w-4" />
                  </div>
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-md shadow-emerald-600/30"
                    title="Torre de Controle ao Vivo"
                  >
                    <Radio className="h-4 w-4" />
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400">
                    <Layers className="h-4 w-4" />
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400">
                    <Users className="h-4 w-4" />
                  </div>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 text-[9px] font-bold text-emerald-700">
                    Online
                  </span>
                </div>
              </div>

              {/* Live Monitor Content */}
              <div className="flex-1 p-4 sm:p-5">
                {/* Monitor Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-rose-600 ring-1 ring-rose-200">
                      <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
                      Ao Vivo
                    </span>
                    <div>
                      <h2 className="text-sm font-extrabold text-slate-900 sm:text-base">
                        Monitoramento em Tempo Real
                      </h2>
                      <p className="hidden text-xs text-slate-500 sm:block">
                        Supervisione cada setor, fila de espera e operador em tempo real.
                      </p>
                    </div>
                  </div>

                  {/* Telemetry pills */}
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-slate-700">
                      <Users className="h-3.5 w-3.5 text-emerald-600" />
                      <strong>6</strong> membros ativos
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-amber-800">
                      <Clock className="h-3.5 w-3.5 text-amber-600" />
                      <strong>14</strong> na fila de triagem
                    </span>
                    <span className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-slate-700 md:inline-flex">
                      <MessageSquare className="h-3.5 w-3.5 text-sky-600" />
                      <strong>70</strong> conversas ativas
                    </span>
                  </div>
                </div>

                {/* 4 Live Columns */}
                <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
                  {heroColumns.map((col) => (
                    <div
                      key={col.id}
                      className={`flex flex-col rounded-xl border p-2.5 ${
                        col.accent === 'amber'
                          ? 'border-amber-200/90 bg-amber-50/40'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      {/* Column Header */}
                      <div className="mb-2.5 flex items-start justify-between gap-2 border-b border-slate-100 pb-2">
                        <div className="min-w-0">
                          <div className="truncate text-xs font-bold text-slate-900">
                            {col.title}
                          </div>
                          <div className="truncate text-[10px] text-slate-500">{col.subtitle}</div>
                        </div>
                        <span
                          className={`font-mono-tech shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                            col.accent === 'amber'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {col.count}
                        </span>
                      </div>

                      {/* Column Status Pill */}
                      <div className="mb-2.5 flex items-center justify-between text-[10px]">
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 font-semibold text-slate-600">
                          {col.sector}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-bold ${
                            col.status === 'Online'
                              ? 'bg-emerald-50 text-emerald-700'
                              : col.status === 'Aguardando'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {col.status === 'Pausa' && <PauseCircle className="h-3 w-3" />}
                          {col.status}
                        </span>
                      </div>

                      {/* Lead Cards */}
                      <div className="space-y-2">
                        {col.leads.map((lead) => (
                          <button
                            key={lead.id}
                            type="button"
                            onClick={() => setSelectedLead(lead)}
                            className="group w-full cursor-pointer rounded-lg border border-slate-200/90 bg-white p-2.5 text-left shadow-xs transition hover:border-emerald-400 hover:shadow-md hover:shadow-emerald-500/10"
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="truncate text-xs font-bold text-slate-900 group-hover:text-emerald-700">
                                {lead.name}
                              </span>
                              <span className="font-mono-tech text-[10px] text-slate-400">
                                {lead.time}
                              </span>
                            </div>
                            <div className="font-mono-tech mt-0.5 text-[10px] text-slate-400">
                              {lead.phone}
                            </div>
                            <div className="mt-1.5 flex items-center gap-1.5 rounded-md bg-slate-50 px-2 py-1 text-[11px] text-slate-600">
                              {lead.isAudio && (
                                <Mic className="h-3 w-3 shrink-0 text-emerald-600" />
                              )}
                              <span className="truncate">{lead.preview}</span>
                            </div>
                            <div className="mt-2 flex items-center justify-between">
                              <span
                                className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-bold ${
                                  lead.mode === 'Bot Ativo'
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : 'bg-rose-50 text-rose-700'
                                }`}
                              >
                                {lead.mode === 'Bot Ativo' ? (
                                  <Bot className="h-2.5 w-2.5" />
                                ) : (
                                  <User className="h-2.5 w-2.5" />
                                )}
                                {lead.mode}
                              </span>
                              {lead.unread ? (
                                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-600 px-1 text-[10px] font-bold text-white">
                                  {lead.unread}
                                </span>
                              ) : (
                                <CheckCheck className="h-3.5 w-3.5 text-emerald-500" />
                              )}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Mini-Chat Popup Overlay inside Hero Browser */}
            {selectedLead && (
              <div className="absolute inset-0 z-20 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[2px]">
                <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
                  <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-4 py-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-extrabold text-slate-900">
                          {selectedLead.name}
                        </h3>
                        <span className="rounded-md bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                          {selectedLead.sector}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500">
                        {selectedLead.phone} • Responsável:{' '}
                        <strong className="text-slate-700">{selectedLead.attendant}</strong>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedLead(null)}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-200 hover:text-slate-900"
                      aria-label="Fechar Mini-Chat"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="space-y-3 bg-[#f1f5f9] p-4">
                    {selectedLead.chatMessages.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`flex flex-col ${
                          msg.from === 'out' ? 'items-end' : 'items-start'
                        }`}
                      >
                        <div
                          className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-xs ${
                            msg.from === 'out'
                              ? 'rounded-tr-sm border border-emerald-200 bg-emerald-50 text-emerald-950'
                              : 'rounded-tl-sm border border-slate-200 bg-white text-slate-800'
                          }`}
                        >
                          {msg.sender && (
                            <div className="mb-1 text-[10px] font-extrabold text-emerald-700">
                              *{msg.sender}*
                            </div>
                          )}
                          {msg.isDoc ? (
                            <div className="flex items-center gap-2 rounded-lg bg-emerald-100/80 px-2.5 py-2 font-semibold text-emerald-900">
                              <FileText className="h-4 w-4 shrink-0 text-emerald-700" />
                              <span className="truncate">{msg.text}</span>
                            </div>
                          ) : (
                            <span>{msg.text}</span>
                          )}
                          <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-slate-400">
                            <span>{msg.time}</span>
                            {msg.from === 'out' && (
                              <CheckCheck className="h-3 w-3 text-emerald-600" />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-slate-100 bg-white px-4 py-3">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                      <ShieldCheck className="h-4 w-4 text-emerald-600" />
                      <span>Auditoria do Gestor • Interagir como Admin</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedLead(null)
                        onOpenDemo({
                          source: 'Hero Mini-Chat — Solicitar Demo',
                          notes: 'Quero testar a Torre de Controle e o Mini-Chat ao vivo.',
                        })
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-emerald-500"
                    >
                      Testar ao vivo
                      <Send className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Floating Mobile Companion Notification Card */}
          <a
            href="#app-mobile"
            className="mt-4 flex items-center gap-3.5 rounded-2xl border border-emerald-400/30 bg-[#0d1c22]/95 p-3.5 shadow-2xl shadow-black/50 backdrop-blur-xl transition hover:border-emerald-400/60 lg:absolute lg:-bottom-6 lg:-right-4 lg:mt-0 lg:max-w-xs"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30">
              <Smartphone className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
                  <Bell className="h-3 w-3" />
                  App Mobile SeuFluxo
                </span>
                <span className="font-mono-tech text-[10px] text-slate-400">agora</span>
              </div>
              <p className="mt-0.5 truncate text-xs font-semibold text-white">
                Novo lead atribuído via Roleta
              </p>
              <p className="truncate text-[11px] text-slate-400">
                Atenda e mova no Kanban direto do celular
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
