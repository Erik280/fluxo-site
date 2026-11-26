import { useState } from 'react'
import {
  Activity,
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  CheckCheck,
  Clock,
  FileText,
  FolderOpen,
  GitBranch,
  Headphones,
  Kanban,
  Keyboard,
  Megaphone,
  MessageSquare,
  PauseCircle,
  Play,
  Radio,
  RefreshCw,
  ShieldCheck,
  Sliders,
  Sparkles,
  Tag,
  Users,
  Volume2,
  Zap,
} from 'lucide-react'
import { type DemoContext } from '../config/siteConfig'

interface InteractivePlatformShowcaseProps {
  onOpenDemo: (ctx?: DemoContext) => void
}

type ModuleId = 'kanban' | 'roleta' | 'campanhas' | 'torre' | 'ia'

interface TeamMemberMock {
  id: string
  initials: string
  name: string
  role: string
  sectors: string[]
  inRoulette: boolean
  activeChats: number
}

const initialTeam: TeamMemberMock[] = [
  {
    id: 'm1',
    initials: 'CM',
    name: 'Carlos Mendes',
    role: 'Admin',
    sectors: ['Comercial', 'Vendas'],
    inRoulette: true,
    activeChats: 14,
  },
  {
    id: 'm2',
    initials: 'FC',
    name: 'Fernanda Costa',
    role: 'Atendente',
    sectors: ['Balcão', 'Pedidos'],
    inRoulette: true,
    activeChats: 11,
  },
  {
    id: 'm3',
    initials: 'RS',
    name: 'Rafael Souza',
    role: 'Atendente',
    sectors: ['Financeiro', 'Comercial'],
    inRoulette: false,
    activeChats: 4,
  },
  {
    id: 'm4',
    initials: 'JA',
    name: 'Juliana Alves',
    role: 'Supervisor',
    sectors: ['Suporte', 'Pós-Venda'],
    inRoulette: true,
    activeChats: 9,
  },
]

const modulesMeta: {
  id: ModuleId
  label: string
  shortLabel: string
  icon: typeof Kanban
  badge: string
  title: string
  description: string
  bullets: string[]
}[] = [
  {
    id: 'kanban',
    label: 'CRM Kanban & Mini-Chat',
    shortLabel: 'CRM Kanban',
    icon: Kanban,
    badge: 'Módulo 01 • Esteira Visual',
    title: 'CRM Funil Kanban com Mini-Chat Integrado em Popup',
    description:
      'Transforme seu atendimento em uma linha de produção visual. Acompanhe cada cliente da entrada até o fechamento e responda sem sair do funil.',
    bullets: [
      'Colunas 100% customizadas para sua rotina (Triagem, Orçamento, Separação, Entrega, Concluído)',
      'Mini-Chat centralizado em popup com player de áudio acelerado (1.5x / 2.0x)',
      'Assinatura automática de autoria e envio de mídia/PDF com legenda unificada',
      'Gatilhos automáticos que avisam o cliente no WhatsApp ao mover o card de coluna',
    ],
  },
  {
    id: 'roleta',
    label: 'Setores & Roleta Round-Robin',
    shortLabel: 'Roleta & Equipe',
    icon: RefreshCw,
    badge: 'Módulo 02 • Distribuição Justa',
    title: 'Gestão de Equipe, Departamentos e Roleta Inteligente',
    description:
      'Estruture sua empresa por setores (Comercial, Balcão, Arte, Financeiro, Suporte) com distribuição matemática e justa de cada novo lead.',
    bullets: [
      'Algoritmo circular (round-robin) que evita sobrecarga entre operadores',
      'Interruptor instantâneo Na Roleta / Em Pausa — operadores ausentes são pulados automaticamente',
      'Transferência por setor, por etiqueta ou transferência nominal direta em 1 clique',
      'Níveis de permissão claros: Administrador, Supervisor e Atendente',
    ],
  },
  {
    id: 'campanhas',
    label: 'Campanhas Anti-Bloqueio',
    shortLabel: 'Campanhas',
    icon: Megaphone,
    badge: 'Módulo 03 • Escala Segura',
    title: 'Disparos Segmentados com Cadência Anti-Bloqueio',
    description:
      'Reative orçamentos pendentes, envie promoções e avise clientes por etiqueta sem parecer robô e protegendo a reputação do seu número.',
    bullets: [
      'Segmentação precisa por Tags e filtro de inatividade mínima em horas/dias',
      'Rotação automática de múltiplas variações de mensagem para evitar padrão repetitivo',
      'Intervalos randômicos configuráveis (ex: 25s a 60s) simulando cadência humana',
      'Integração direta com fluxos de automação para responder quem interagir',
    ],
  },
  {
    id: 'torre',
    label: 'Torre de Controle ao Vivo',
    shortLabel: 'Torre ao Vivo',
    icon: Radio,
    badge: 'Módulo 04 • Supervisão Total',
    title: 'Visão Panorâmica de Toda a Operação em Tempo Real',
    description:
      'O gestor enxerga filas, tempo de espera, carga de trabalho de cada vendedor e intervém em qualquer atendimento com apenas um clique.',
    bullets: [
      'Coluna "Não Atribuídos" em destaque com alertas visuais e sonoros de fila',
      'Status em tempo real de cada membro (Online, Pausa, Na Roleta) e volume de chats',
      'Auditoria instantânea: entre no chat como gestor ou reatribua para outro setor',
      'Padronização de encerramento com modelos de agradecimento e pesquisa de satisfação',
    ],
  },
  {
    id: 'ia',
    label: 'Agente de IA, Fluxos & Analytics',
    shortLabel: 'IA & Fluxos',
    icon: Bot,
    badge: 'Módulo 05 • Automação & Dados',
    title: 'Atendimento Inteligente 24/7, Respostas Rápidas e Métricas',
    description:
      'Automatize a triagem inicial fora do horário comercial, acelere respostas do dia a dia e acompanhe indicadores reais de conversão e SLA.',
    bullets: [
      'Base de Conhecimento IA treinada com informações, catálogo e regras da sua empresa',
      'Construtor visual de fluxos e cadências com contagem de etapas por coluna',
      'Atalhos de Respostas Rápidas (/pix, /catalogo, /endereco) e Biblioteca de Mídias centralizada',
      'Painel de Analytics com volume de conversas, tempo médio de resposta e produtividade',
    ],
  },
]

export function InteractivePlatformShowcase({ onOpenDemo }: InteractivePlatformShowcaseProps) {
  const [activeTab, setActiveTab] = useState<ModuleId>('kanban')
  const [teamState, setTeamState] = useState<TeamMemberMock[]>(initialTeam)
  const [selectedTags, setSelectedTags] = useState<string[]>([
    'Orçamento Enviado',
    'Cliente Quente',
  ])
  const [audioSpeed, setAudioSpeed] = useState<'1.0x' | '1.5x' | '2.0x'>('1.5x')

  const currentModule = modulesMeta.find((m) => m.id === activeTab) ?? modulesMeta[0]

  const toggleMemberRoulette = (id: string) => {
    setTeamState((prev) =>
      prev.map((m) => (m.id === id ? { ...m, inRoulette: !m.inRoulette } : m)),
    )
  }

  const toggleCampaignTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    )
  }

  const cycleSpeed = () => {
    setAudioSpeed((prev) => (prev === '1.0x' ? '1.5x' : prev === '1.5x' ? '2.0x' : '1.0x'))
  }

  return (
    <section id="plataforma" className="relative bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
            <Sliders className="h-3.5 w-3.5" />
            Conheça a Plataforma Por Dentro
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Cada Módulo Construído para Dar Controle Total ao Seu WhatsApp
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Navegue pelos módulos abaixo e experimente as interações reais do painel web
            SeuFluxo.
          </p>
        </div>

        {/* Interactive Module Switcher Tabs */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Módulos da plataforma SeuFluxo"
        >
          {modulesMeta.map((mod) => {
            const Icon = mod.icon
            const isActive = mod.id === activeTab
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(mod.id)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                  isActive
                    ? 'bg-slate-950 text-white shadow-lg shadow-slate-950/20'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/60 hover:text-emerald-900'
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? 'text-emerald-400' : 'text-emerald-600'}`} />
                <span className="hidden sm:inline">{mod.label}</span>
                <span className="sm:hidden">{mod.shortLabel}</span>
              </button>
            )
          })}
        </div>

        {/* Content Grid: Left Explanation + Right Interactive Mockup */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-200">
              {currentModule.badge}
            </span>
            <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              {currentModule.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {currentModule.description}
            </p>

            <ul className="mt-6 space-y-3.5">
              {currentModule.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="leading-relaxed">{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <button
                type="button"
                onClick={() =>
                  onOpenDemo({
                    source: `Tour Plataforma — ${currentModule.label}`,
                    notes: `Quero ver na prática o módulo: ${currentModule.label}.`,
                  })
                }
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-500"
              >
                Ver este módulo em demonstração ao vivo
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Interactive UI Stage */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-2xl shadow-slate-900/10">
              {/* Mini browser top bar */}
              <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="font-mono-tech text-[11px] font-semibold text-slate-500">
                  app.seufluxo.com.br / {currentModule.shortLabel.toLowerCase()}
                </span>
                <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                  Interativo
                </span>
              </div>

              {/* Dynamic Interactive Screen */}
              <div className="p-4 sm:p-6">
                {activeTab === 'kanban' && (
                  <div className="space-y-4">
                    {/* Kanban Columns Strip */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {[
                        {
                          title: 'NOVOS LEADS',
                          color: 'border-t-emerald-500',
                          steps: null,
                          count: '24 LEADS',
                          cards: [
                            { name: 'Esquadrias Sul', tag: 'Portfólio Enviado', unread: 2 },
                            { name: 'Clínica Integra', tag: 'Triagem', unread: 1 },
                          ],
                        },
                        {
                          title: 'ORÇAMENTO ENVIADO',
                          color: 'border-t-sky-500',
                          steps: '12 STEPS',
                          count: '18 LEADS',
                          cards: [
                            { name: 'Indústria Nova Era', tag: 'Quente', unread: 3 },
                            { name: 'Atacadão Forte', tag: 'Follow-up Auto', unread: 0 },
                          ],
                        },
                        {
                          title: 'EM SEPARAÇÃO',
                          color: 'border-t-amber-500',
                          steps: '4 STEPS',
                          count: '9 LEADS',
                          cards: [
                            { name: 'Padaria Central', tag: 'Aviso Automático', unread: 0 },
                            { name: 'Casa & Design', tag: 'Retirada Hoje', unread: 1 },
                          ],
                        },
                      ].map((col) => (
                        <div
                          key={col.title}
                          className={`rounded-xl border border-slate-200 border-t-4 ${col.color} bg-white p-3 shadow-xs`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate text-[11px] font-extrabold text-slate-900">
                              {col.title}
                            </span>
                            <span className="font-mono-tech text-[9px] font-bold text-slate-400">
                              {col.count}
                            </span>
                          </div>
                          {col.steps && (
                            <div className="mt-1.5 inline-flex items-center gap-1 rounded bg-amber-50 px-1.5 py-0.5 text-[9px] font-extrabold text-amber-700 ring-1 ring-amber-200/70">
                              <Zap className="h-2.5 w-2.5" />
                              {col.steps}
                            </div>
                          )}
                          <div className="mt-2.5 space-y-2">
                            {col.cards.map((card) => (
                              <div
                                key={card.name}
                                className="rounded-lg border border-slate-100 bg-slate-50/80 p-2"
                              >
                                <div className="flex items-center justify-between">
                                  <span className="text-xs font-bold text-slate-800">
                                    {card.name}
                                  </span>
                                  {card.unread > 0 && (
                                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-[9px] font-bold text-white">
                                      {card.unread}
                                    </span>
                                  )}
                                </div>
                                <span className="mt-1 inline-block rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 ring-1 ring-slate-200">
                                  {card.tag}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Mini-Chat Popup Preview with Audio Speed Toggle */}
                    <div className="rounded-xl border border-emerald-200 bg-white p-4 shadow-md">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                        <div className="flex items-center gap-2">
                          <MessageSquare className="h-4 w-4 text-emerald-600" />
                          <span className="text-xs font-extrabold text-slate-900">
                            Mini-Chat Popup — Indústria Nova Era
                          </span>
                        </div>
                        <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                          Assinatura Ativa: *Carlos*
                        </span>
                      </div>

                      <div className="mt-3 space-y-2.5">
                        {/* Audio Message with Interactive Speed */}
                        <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white">
                              <Play className="h-3.5 w-3.5 fill-current" />
                            </span>
                            <div>
                              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                                <Volume2 className="h-3.5 w-3.5 text-emerald-600" />
                                Áudio do Cliente (01:42)
                              </div>
                              <div className="mt-1 flex items-center gap-1">
                                {[35, 65, 90, 45, 80, 60, 100, 50, 75, 40, 85, 55, 70, 40].map(
                                  (h, i) => (
                                    <span
                                      key={i}
                                      className={`w-1 rounded-full ${
                                        i < 8 ? 'bg-emerald-500' : 'bg-slate-300'
                                      }`}
                                      style={{ height: `${Math.round(h / 6)}px` }}
                                    />
                                  ),
                                )}
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={cycleSpeed}
                            className="font-mono-tech cursor-pointer rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-xs font-extrabold text-emerald-800 transition hover:bg-emerald-100"
                            title="Clique para alternar velocidade do áudio"
                          >
                            {audioSpeed}
                          </button>
                        </div>

                        {/* Outgoing signed document */}
                        <div className="ml-auto max-w-sm rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-950">
                          <div className="text-[10px] font-extrabold text-emerald-700">
                            *Carlos — Comercial*
                          </div>
                          <div className="mt-1 flex items-center gap-2 font-semibold">
                            <FileText className="h-4 w-4 text-emerald-700" />
                            <span>Orcamento_NovaEra_2026.pdf + Legenda unificada</span>
                          </div>
                          <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-emerald-700/70">
                            <span>14:26</span>
                            <CheckCheck className="h-3.5 w-3.5 text-emerald-600" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'roleta' && (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-xs text-sky-900">
                      <span className="inline-flex items-center gap-2 font-bold">
                        <RefreshCw className="h-4 w-4 text-sky-600" />
                        Clique nos interruptores abaixo para ativar ou pausar operadores na Roleta
                      </span>
                      <span className="font-mono-tech font-bold text-sky-700">
                        {teamState.filter((t) => t.inRoulette).length}/{teamState.length} ativos
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {teamState.map((member) => (
                        <div
                          key={member.id}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs transition hover:border-emerald-300"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-xs font-extrabold text-emerald-800">
                              {member.initials}
                            </div>
                            <div>
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-sm font-bold text-slate-900">
                                  {member.name}
                                </span>
                                <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
                                  {member.role}
                                </span>
                                {member.sectors.map((sec) => (
                                  <span
                                    key={sec}
                                    className="rounded bg-sky-50 px-1.5 py-0.5 text-[10px] font-semibold text-sky-700 ring-1 ring-sky-200/70"
                                  >
                                    {sec}
                                  </span>
                                ))}
                              </div>
                              <p className="mt-0.5 text-xs text-slate-500">
                                {member.activeChats} atendimentos ativos no setor
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => toggleMemberRoulette(member.id)}
                            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                              member.inRoulette
                                ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-300 hover:bg-emerald-100'
                                : 'bg-rose-50 text-rose-700 ring-1 ring-rose-200 hover:bg-rose-100'
                            }`}
                          >
                            {member.inRoulette ? (
                              <>
                                <RefreshCw className="h-3.5 w-3.5" />
                                Na Roleta
                              </>
                            ) : (
                              <>
                                <PauseCircle className="h-3.5 w-3.5" />
                                Em Pausa
                              </>
                            )}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'campanhas' && (
                  <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div>
                        <h4 className="text-sm font-extrabold text-slate-900">
                          Nova Campanha Segmentada
                        </h4>
                        <p className="text-xs text-slate-500">
                          Selecione as etiquetas abaixo para simular o público-alvo
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-extrabold text-emerald-700 ring-1 ring-emerald-200">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Modo Anti-Bloqueio
                      </span>
                    </div>

                    <div>
                      <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        <Tag className="h-3.5 w-3.5 text-emerald-600" />
                        Filtrar Leads por Tags
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {[
                          'Orçamento Enviado',
                          'Cliente Quente',
                          'Inativos 30 dias',
                          'Clientes Balcão',
                          'Catálogo 2026',
                          'Pós-Venda',
                        ].map((tag) => {
                          const active = selectedTags.includes(tag)
                          return (
                            <button
                              key={tag}
                              type="button"
                              onClick={() => toggleCampaignTag(tag)}
                              className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold transition ${
                                active
                                  ? 'bg-emerald-600 text-white shadow-sm'
                                  : 'border border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-300'
                              }`}
                            >
                              {tag}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                        <div className="text-[10px] font-bold uppercase text-slate-500">
                          Leads Segmentados
                        </div>
                        <div className="font-mono-tech mt-1 text-xl font-extrabold text-slate-900">
                          {Math.max(48, selectedTags.length * 112)}
                        </div>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                        <div className="text-[10px] font-bold uppercase text-slate-500">
                          Cadência Randômica
                        </div>
                        <div className="font-mono-tech mt-1 text-xl font-extrabold text-emerald-700">
                          25s – 60s
                        </div>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                        <div className="text-[10px] font-bold uppercase text-slate-500">
                          Variações Anti-Spam
                        </div>
                        <div className="font-mono-tech mt-1 text-xl font-extrabold text-sky-700">
                          3 textos
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl border border-purple-200 bg-purple-50/70 p-3.5 text-xs text-purple-950">
                      <div className="flex items-center gap-1.5 font-extrabold text-purple-900">
                        <Sparkles className="h-4 w-4 text-purple-600" />
                        Gatilho Automático de Transição
                      </div>
                      <p className="mt-1 leading-relaxed text-purple-800">
                        Arrastou um card para <strong>Separação</strong> ou <strong>Entrega</strong>?
                        O SeuFluxo dispara automaticamente o status atualizado para o cliente sem
                        esforço manual.
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === 'torre' && (
                  <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-extrabold text-rose-600 ring-1 ring-rose-200">
                          <Radio className="h-3 w-3" />
                          SUPERVISÃO AO VIVO
                        </span>
                        <span className="text-xs font-bold text-slate-700">
                          Painel Gerencial Instantâneo
                        </span>
                      </div>
                      <span className="font-mono-tech text-xs font-semibold text-emerald-700">
                        SLA Médio: 01m 42s
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {[
                        {
                          icon: Clock,
                          label: 'Fila Sem Atendente',
                          value: '4 clientes',
                          tone: 'amber',
                          note: 'Alerta ativo após 3 min',
                        },
                        {
                          icon: Headphones,
                          label: 'Em Atendimento',
                          value: '38 ativos',
                          tone: 'emerald',
                          note: 'Distribuídos em 4 setores',
                        },
                        {
                          icon: Activity,
                          label: 'Finalizados Hoje',
                          value: '146 chats',
                          tone: 'sky',
                          note: '98,2% com protocolo',
                        },
                      ].map(({ icon: Icon, label, value, tone, note }) => (
                        <div
                          key={label}
                          className={`rounded-xl border p-3.5 ${
                            tone === 'amber'
                              ? 'border-amber-200 bg-amber-50/60'
                              : tone === 'emerald'
                                ? 'border-emerald-200 bg-emerald-50/60'
                                : 'border-sky-200 bg-sky-50/60'
                          }`}
                        >
                          <Icon
                            className={`h-5 w-5 ${
                              tone === 'amber'
                                ? 'text-amber-600'
                                : tone === 'emerald'
                                  ? 'text-emerald-600'
                                  : 'text-sky-600'
                            }`}
                          />
                          <div className="mt-2 text-xs font-semibold text-slate-600">{label}</div>
                          <div className="font-mono-tech mt-0.5 text-lg font-extrabold text-slate-900">
                            {value}
                          </div>
                          <div className="mt-1 text-[11px] text-slate-500">{note}</div>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                        <span>Carga Equilibrada por Operador</span>
                        <span className="text-emerald-700">Auditoria 1 Clique</span>
                      </div>
                      <div className="mt-3 space-y-2.5">
                        {[
                          { name: 'Carlos Mendes (Comercial)', pct: 78, count: 14, online: true },
                          { name: 'Fernanda Costa (Balcão)', pct: 64, count: 11, online: true },
                          { name: 'Juliana Alves (Suporte)', pct: 52, count: 9, online: true },
                          { name: 'Rafael Souza (Pausa Almoço)', pct: 22, count: 4, online: false },
                        ].map((row) => (
                          <div key={row.name}>
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-semibold text-slate-700">{row.name}</span>
                              <span className="font-mono-tech font-bold text-slate-500">
                                {row.count} chats
                              </span>
                            </div>
                            <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-200">
                              <div
                                className={`h-full rounded-full ${
                                  row.online ? 'bg-emerald-500' : 'bg-amber-400'
                                }`}
                                style={{ width: `${row.pct}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'ia' && (
                  <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
                    {/* Visual Flow Pipeline */}
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-900">
                          <GitBranch className="h-4 w-4 text-emerald-600" />
                          Fluxo Automatizado + Agente de IA
                        </span>
                        <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                          24/7 Ativo
                        </span>
                      </div>

                      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {[
                          {
                            step: '01. Triagem IA',
                            desc: 'Entende a demanda e consulta sua Base de Conhecimento',
                            icon: Bot,
                          },
                          {
                            step: '02. Qualificação',
                            desc: 'Aplica etiquetas e classifica o estágio no Kanban',
                            icon: Tag,
                          },
                          {
                            step: '03. Entrega na Roleta',
                            desc: 'Transfere ao vendedor livre do setor correto',
                            icon: Users,
                          },
                        ].map(({ step, desc, icon: Icon }) => (
                          <div
                            key={step}
                            className="rounded-lg border border-emerald-200/80 bg-white p-3"
                          >
                            <Icon className="h-4 w-4 text-emerald-600" />
                            <div className="mt-1.5 text-xs font-extrabold text-slate-900">
                              {step}
                            </div>
                            <p className="mt-0.5 text-[11px] leading-snug text-slate-600">{desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Productivity Tools Row */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                        <Keyboard className="h-4 w-4 text-emerald-600" />
                        <div className="mt-1.5 text-xs font-extrabold text-slate-900">
                          Respostas Rápidas
                        </div>
                        <p className="font-mono-tech mt-1 text-[11px] text-emerald-700">
                          /pix • /endereco • /catalogo
                        </p>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                        <FolderOpen className="h-4 w-4 text-sky-600" />
                        <div className="mt-1.5 text-xs font-extrabold text-slate-900">
                          Biblioteca de Mídias
                        </div>
                        <p className="mt-1 text-[11px] text-slate-600">
                          PDFs, fotos e vídeos prontos com 1 clique
                        </p>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                        <BarChart3 className="h-4 w-4 text-purple-600" />
                        <div className="mt-1.5 text-xs font-extrabold text-slate-900">
                          Analytics em Tempo Real
                        </div>
                        <p className="mt-1 text-[11px] text-slate-600">
                          Conversão, volume e SLA por atendente
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
