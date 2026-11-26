import { useState } from 'react'
import {
  ArrowRight,
  BellRing,
  Bot,
  CheckCheck,
  Image as ImageIcon,
  Kanban,
  MessageSquare,
  Mic,
  Moon,
  Paperclip,
  Play,
  Send,
  ShieldCheck,
  Smartphone,
  Sun,
  User,
  Zap,
} from 'lucide-react'
import { type DemoContext } from '../config/siteConfig'

interface MobileAppSectionProps {
  onOpenDemo: (ctx?: DemoContext) => void
}

type PhoneTab = 'chats' | 'conversation' | 'kanban'

const mobileHighlights = [
  {
    icon: BellRing,
    title: 'Notificações Push Instantâneas',
    desc: 'Receba alerta em tempo real quando um novo cliente entra na sua fila ou responde uma proposta — toque e abra o chat direto.',
  },
  {
    icon: Mic,
    title: 'Áudio Nativo, Fotos e Documentos',
    desc: 'Grave notas de voz pelo microfone do celular, ouça áudios com player nativo e envie fotos da galeria ou PDFs em segundos.',
  },
  {
    icon: Kanban,
    title: 'Kanban Completo + Quick Chat',
    desc: 'Visualize suas colunas do funil de vendas no celular, mova leads de fase e responda no Mini-Chat sem sair da esteira.',
  },
  {
    icon: ShieldCheck,
    title: 'Assinatura & Sincronização 100% Real-Time',
    desc: 'Tudo que você responde no App Mobile aparece no mesmo milissegundo na Torre de Controle da matriz em app.seufluxo.com.br.',
  },
]

export function MobileAppSection({ onOpenDemo }: MobileAppSectionProps) {
  const [phoneTab, setPhoneTab] = useState<PhoneTab>('conversation')
  const [phoneDark, setPhoneDark] = useState(true)

  return (
    <section
      id="app-mobile"
      className="relative overflow-hidden bg-[#071317] py-20 text-white sm:py-28"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50" />
      <div className="pointer-events-none absolute left-0 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-[#00E5CC]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          {/* Left Column: Narrative & Mobile Benefits */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00E5CC]/30 bg-[#00E5CC]/10 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#00E5CC]">
              <Smartphone className="h-3.5 w-3.5" />
              App Mobile Próprio • Android & iOS
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:leading-[1.15]">
              Sua Operação de WhatsApp no Bolso — com{' '}
              <span className="text-[#00E5CC]">Aplicativo Nativo Próprio.</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Diferente de sistemas presos ao navegador, o SeuFluxo conta com aplicativo mobile
              dedicado para Android e iOS. Ideal para diretores, vendedores externos, técnicos em
              campo e equipes comerciais que não param na mesa.
            </p>

            {/* 4 Highlight Cards */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {mobileHighlights.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm transition hover:border-[#00E5CC]/40"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#00E5CC]/15 text-[#00E5CC] ring-1 ring-[#00E5CC]/30">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 text-sm font-extrabold text-white">{title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{desc}</p>
                </div>
              ))}
            </div>

            {/* Platform compatibility & CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  onOpenDemo({
                    source: 'Seção App Mobile — Solicitar Demo',
                    notes: 'Tenho interesse na plataforma Web + App Mobile SeuFluxo (Android/iOS).',
                  })
                }
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#00E5CC] px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-[#00E5CC]/25 transition hover:bg-[#2dd4bf]"
              >
                Conhecer o App na Demonstração
                <ArrowRight className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-slate-200">
                  Android
                </span>
                <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-slate-200">
                  iOS / iPhone
                </span>
                <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-slate-200">
                  Dark & Light Mode
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Native Mobile Phone Mockup */}
          <div className="flex flex-col items-center lg:col-span-6">
            {/* Screen Selector Pills + Dark/Light Toggle */}
            <div className="mb-5 flex flex-wrap items-center justify-center gap-2">
              {[
                { id: 'chats' as PhoneTab, label: 'Lista de Chats', icon: MessageSquare },
                { id: 'conversation' as PhoneTab, label: 'Conversa & Áudio', icon: Mic },
                { id: 'kanban' as PhoneTab, label: 'Kanban Mobile', icon: Kanban },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPhoneTab(id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    phoneTab === id
                      ? 'bg-[#00E5CC] text-slate-950 shadow-md shadow-[#00E5CC]/25'
                      : 'border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setPhoneDark((d) => !d)}
                aria-label="Alternar tema escuro ou claro no celular"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-slate-200 transition hover:bg-white/10"
              >
                {phoneDark ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-amber-300" />
                    Claro
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 text-sky-300" />
                    Escuro
                  </>
                )}
              </button>
            </div>

            {/* Realistic Phone Bezel */}
            <div className="relative w-full max-w-[330px] rounded-[42px] border-[8px] border-slate-800 bg-slate-950 p-2 shadow-[0_30px_80px_-10px_rgba(0,229,204,0.25)] ring-1 ring-white/15">
              {/* Dynamic Island / Speaker */}
              <div className="mx-auto mb-1.5 mt-1 h-5 w-24 rounded-full bg-black" />

              {/* Phone Inner Screen (matching exact fluxo-app ThemeColors!) */}
              <div
                className={`flex h-[540px] flex-col overflow-hidden rounded-[30px] transition-colors duration-300 ${
                  phoneDark ? 'bg-[#0b1118] text-slate-100' : 'bg-[#f0f4f8] text-slate-900'
                }`}
              >
                {/* App Top Header */}
                <div
                  className={`flex items-center justify-between border-b px-4 py-3 ${
                    phoneDark
                      ? 'border-[#1c2b3a] bg-[#0e1620]'
                      : 'border-slate-200 bg-[#f8fafc]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <img
                      src={phoneDark ? '/fluxo-dark.png' : '/fluxo-light.png'}
                      alt="Fluxo App"
                      className="h-5 w-5 object-contain"
                    />
                    <div>
                      <div className="text-xs font-extrabold leading-none">
                        {phoneTab === 'chats' && 'Conversas'}
                        {phoneTab === 'conversation' && 'Construtora Alpha'}
                        {phoneTab === 'kanban' && 'Gestão de Funil'}
                      </div>
                      <div
                        className={`mt-0.5 text-[10px] ${
                          phoneDark ? 'text-[#00E5CC]' : 'text-emerald-700'
                        }`}
                      >
                        {phoneTab === 'conversation'
                          ? 'Online • Assinatura ativa'
                          : 'Sincronizado em tempo real'}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      phoneDark
                        ? 'bg-[#00E5CC]/15 text-[#00E5CC]'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    App v1.0
                  </span>
                </div>

                {/* Screen Body */}
                <div className="flex-1 overflow-y-auto p-3">
                  {phoneTab === 'chats' && (
                    <div className="space-y-2.5">
                      {/* Quick filter pills */}
                      <div className="flex gap-1.5 text-[10px] font-bold">
                        <span
                          className={`rounded-full px-2.5 py-1 ${
                            phoneDark
                              ? 'bg-[#00E5CC] text-slate-950'
                              : 'bg-emerald-600 text-white'
                          }`}
                        >
                          Todas (18)
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-1 ${
                            phoneDark
                              ? 'bg-[#131e29] text-slate-300'
                              : 'bg-white text-slate-600'
                          }`}
                        >
                          Não lidas (5)
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-1 ${
                            phoneDark
                              ? 'bg-[#131e29] text-slate-300'
                              : 'bg-white text-slate-600'
                          }`}
                        >
                          Quentes
                        </span>
                      </div>

                      {[
                        {
                          name: 'Construtora Alpha',
                          msg: 'Fechado! Pode mandar o contrato.',
                          time: '15:12',
                          unread: 2,
                          bot: false,
                        },
                        {
                          name: 'Clínica Sorriso',
                          msg: 'Áudio recebido (0:28)',
                          time: '15:04',
                          unread: 1,
                          bot: false,
                        },
                        {
                          name: 'Auto Peças Lider',
                          msg: 'IA: Enviamos o catálogo 2026',
                          time: '14:49',
                          unread: 0,
                          bot: true,
                        },
                        {
                          name: 'Grupo Horizon',
                          msg: 'Transferido para Comercial',
                          time: '14:22',
                          unread: 3,
                          bot: false,
                        },
                        {
                          name: 'Mercado Bom Dia',
                          msg: 'Pedido separado para retirada',
                          time: '13:55',
                          unread: 0,
                          bot: true,
                        },
                      ].map((chat) => (
                        <button
                          key={chat.name}
                          type="button"
                          onClick={() => setPhoneTab('conversation')}
                          className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-2xl border p-3 text-left transition ${
                            phoneDark
                              ? 'border-[#223547] bg-[#131e29] hover:border-[#00E5CC]/60'
                              : 'border-slate-200 bg-white hover:border-emerald-400'
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <span className="truncate text-xs font-extrabold">{chat.name}</span>
                              <span className="font-mono-tech text-[10px] opacity-60">
                                {chat.time}
                              </span>
                            </div>
                            <p className="mt-0.5 truncate text-[11px] opacity-75">{chat.msg}</p>
                            <div className="mt-1.5 flex items-center gap-1.5">
                              <span
                                className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[9px] font-bold ${
                                  chat.bot
                                    ? 'bg-emerald-500/15 text-emerald-400'
                                    : 'bg-sky-500/15 text-sky-400'
                                }`}
                              >
                                {chat.bot ? (
                                  <Bot className="h-2.5 w-2.5" />
                                ) : (
                                  <User className="h-2.5 w-2.5" />
                                )}
                                {chat.bot ? 'Bot Ativo' : 'Humano'}
                              </span>
                            </div>
                          </div>
                          {chat.unread > 0 && (
                            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-500 px-1.5 text-[10px] font-extrabold text-slate-950">
                              {chat.unread}
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  )}

                  {phoneTab === 'conversation' && (
                    <div className="flex h-full flex-col justify-between gap-3">
                      <div className="space-y-2.5">
                        {/* Incoming bubble */}
                        <div
                          className={`max-w-[88%] rounded-2xl rounded-tl-sm px-3 py-2 text-xs leading-relaxed ${
                            phoneDark
                              ? 'bg-[#1a2734] text-slate-100'
                              : 'border border-slate-200 bg-white text-slate-800'
                          }`}
                        >
                          Olá! Conseguem atender 10 vendedores usando o mesmo WhatsApp da matriz?
                          <div className="mt-1 text-right text-[9px] opacity-60">15:08</div>
                        </div>

                        {/* Outgoing signed bubble */}
                        <div
                          className={`ml-auto max-w-[88%] rounded-2xl rounded-tr-sm px-3 py-2 text-xs leading-relaxed ${
                            phoneDark
                              ? 'bg-[#064e3b] text-slate-50'
                              : 'bg-[#d9fdd3] text-slate-900'
                          }`}
                        >
                          <div
                            className={`mb-0.5 text-[10px] font-extrabold ${
                              phoneDark ? 'text-[#00E5CC]' : 'text-emerald-800'
                            }`}
                          >
                            *Carlos — Comercial*
                          </div>
                          Sim! Sem limite de acessos, com Roleta por setor e acesso pelo Web e App
                          Mobile.
                          <div className="mt-1 flex items-center justify-end gap-1 text-[9px] opacity-70">
                            <span>15:09</span>
                            <CheckCheck className="h-3 w-3 text-[#00E5CC]" />
                          </div>
                        </div>

                        {/* Native Audio Player Bubble */}
                        <div
                          className={`max-w-[88%] rounded-2xl rounded-tl-sm px-3 py-2.5 ${
                            phoneDark
                              ? 'bg-[#1a2734] text-slate-100'
                              : 'border border-slate-200 bg-white text-slate-800'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#00E5CC] text-slate-950">
                              <Play className="h-3.5 w-3.5 fill-current" />
                            </span>
                            <div className="flex-1">
                              <div className="h-1.5 overflow-hidden rounded-full bg-slate-500/30">
                                <div className="h-full w-2/3 rounded-full bg-[#00E5CC]" />
                              </div>
                              <div className="mt-1 flex justify-between text-[9px] opacity-70">
                                <span>Nota de voz</span>
                                <span className="font-mono-tech">0:24</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Incoming reply */}
                        <div
                          className={`max-w-[88%] rounded-2xl rounded-tl-sm px-3 py-2 text-xs font-semibold ${
                            phoneDark
                              ? 'bg-[#1a2734] text-slate-100'
                              : 'border border-slate-200 bg-white text-slate-800'
                          }`}
                        >
                          Fechado! Pode mandar a proposta para validarmos hoje.
                          <div className="mt-1 text-right text-[9px] opacity-60">15:12</div>
                        </div>
                      </div>

                      {/* Composer Bar */}
                      <div
                        className={`flex items-center gap-2 rounded-2xl border px-3 py-2 ${
                          phoneDark
                            ? 'border-[#223547] bg-[#131e29]'
                            : 'border-slate-200 bg-white'
                        }`}
                      >
                        <Paperclip className="h-4 w-4 opacity-60" />
                        <ImageIcon className="h-4 w-4 opacity-60" />
                        <span className="flex-1 text-[11px] opacity-55">
                          Responder como Carlos...
                        </span>
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#00E5CC] text-slate-950">
                          <Send className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  )}

                  {phoneTab === 'kanban' && (
                    <div className="space-y-3">
                      {[
                        {
                          stage: 'NOVOS LEADS',
                          steps: '6 STEPS',
                          accent: '#00E5CC',
                          items: [
                            { name: 'Construtora Alpha', value: 'Proposta Solicitada' },
                            { name: 'Metalúrgica Prime', value: 'Triagem IA Concluída' },
                          ],
                        },
                        {
                          stage: 'NEGOCIAÇÃO',
                          steps: '12 STEPS',
                          accent: '#38bdf8',
                          items: [
                            { name: 'Distribuidora Atlas', value: 'Aguardando Aprovação' },
                            { name: 'Clínica Vida Plena', value: 'Demo Agendada' },
                          ],
                        },
                      ].map((col) => (
                        <div
                          key={col.stage}
                          className={`rounded-2xl border p-3 ${
                            phoneDark
                              ? 'border-[#223547] bg-[#131e29]'
                              : 'border-slate-200 bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className="text-[11px] font-extrabold tracking-wide"
                              style={{ color: phoneDark ? col.accent : '#047857' }}
                            >
                              {col.stage}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded bg-amber-500/15 px-1.5 py-0.5 text-[9px] font-extrabold text-amber-400">
                              <Zap className="h-2.5 w-2.5" />
                              {col.steps}
                            </span>
                          </div>
                          <div className="mt-2 space-y-2">
                            {col.items.map((item) => (
                              <button
                                key={item.name}
                                type="button"
                                onClick={() => setPhoneTab('conversation')}
                                className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-3 py-2 text-left transition ${
                                  phoneDark
                                    ? 'border-[#1c2b3a] bg-[#0e1620] hover:border-[#00E5CC]/50'
                                    : 'border-slate-100 bg-slate-50 hover:border-emerald-300'
                                }`}
                              >
                                <div>
                                  <div className="text-xs font-bold">{item.name}</div>
                                  <div className="text-[10px] opacity-65">{item.value}</div>
                                </div>
                                <MessageSquare className="h-3.5 w-3.5 text-[#00E5CC]" />
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Phone Bottom Tab Bar */}
                <div
                  className={`grid grid-cols-2 border-t py-2 text-[10px] font-bold ${
                    phoneDark
                      ? 'border-[#1c2b3a] bg-[#0e1620]'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setPhoneTab('chats')}
                    className={`flex cursor-pointer flex-col items-center gap-1 ${
                      phoneTab !== 'kanban'
                        ? phoneDark
                          ? 'text-[#00E5CC]'
                          : 'text-emerald-700'
                        : 'opacity-50'
                    }`}
                  >
                    <MessageSquare className="h-4 w-4" />
                    Chat
                  </button>
                  <button
                    type="button"
                    onClick={() => setPhoneTab('kanban')}
                    className={`flex cursor-pointer flex-col items-center gap-1 ${
                      phoneTab === 'kanban'
                        ? phoneDark
                          ? 'text-[#00E5CC]'
                          : 'text-emerald-700'
                        : 'opacity-50'
                    }`}
                  >
                    <Kanban className="h-4 w-4" />
                    Kanban
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
