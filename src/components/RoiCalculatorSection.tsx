import { useState } from 'react'
import { ArrowRight, Calculator, Clock, TrendingUp, Users } from 'lucide-react'
import { type DemoContext } from '../config/siteConfig'

interface RoiCalculatorSectionProps {
  onOpenDemo: (ctx?: DemoContext) => void
}

function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value)
}

export function RoiCalculatorSection({ onOpenDemo }: RoiCalculatorSectionProps) {
  const [attendants, setAttendants] = useState(5)
  const [dailyLeads, setDailyLeads] = useState(60)
  const [avgTicket, setAvgTicket] = useState(450)

  // Conservative operational estimates:
  // 22 business days/month; 8% of leads previously lost to delay/lack of follow-up recovered,
  // with 22% closing conversion on recovered leads, plus ~1.1h saved per attendant/business day.
  const monthlyLeads = dailyLeads * 22
  const recoveredLeads = Math.max(4, Math.round(monthlyLeads * 0.08))
  const extraClosedSales = Math.max(1, Math.round(recoveredLeads * 0.22))
  const recoveredRevenue = extraClosedSales * avgTicket
  const hoursSavedMonth = Math.round(attendants * 22 * 1.1)

  return (
    <section className="relative bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
            <Calculator className="h-3.5 w-3.5" />
            Simulador de Impacto Comercial
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Quanto a Desorganização no WhatsApp Está Custando à Sua Empresa?
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Ajuste os números da sua operação para estimar o faturamento recuperado com resposta
            rápida, roleta equilibrada e follow-up organizado no Kanban.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 rounded-3xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm lg:grid-cols-12 lg:p-10">
          {/* Sliders */}
          <div className="space-y-7 lg:col-span-7">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="roi-attendants"
                  className="text-sm font-bold text-slate-800"
                >
                  Atendentes / vendedores no WhatsApp
                </label>
                <span className="font-mono-tech rounded-lg bg-emerald-100 px-3 py-1 text-sm font-extrabold text-emerald-900">
                  {attendants} pessoas
                </span>
              </div>
              <input
                id="roi-attendants"
                type="range"
                min={2}
                max={30}
                step={1}
                value={attendants}
                onChange={(e) => setAttendants(Number(e.target.value))}
                className="fluxo-slider w-full"
              />
              <div className="mt-1 flex justify-between text-[11px] font-medium text-slate-400">
                <span>2 atendentes</span>
                <span>15 atendentes</span>
                <span>30+ atendentes</span>
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label htmlFor="roi-leads" className="text-sm font-bold text-slate-800">
                  Conversas / novos leads recebidos por dia
                </label>
                <span className="font-mono-tech rounded-lg bg-emerald-100 px-3 py-1 text-sm font-extrabold text-emerald-900">
                  {dailyLeads} / dia
                </span>
              </div>
              <input
                id="roi-leads"
                type="range"
                min={15}
                max={400}
                step={5}
                value={dailyLeads}
                onChange={(e) => setDailyLeads(Number(e.target.value))}
                className="fluxo-slider w-full"
              />
              <div className="mt-1 flex justify-between text-[11px] font-medium text-slate-400">
                <span>15/dia</span>
                <span>200/dia</span>
                <span>400/dia</span>
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label htmlFor="roi-ticket" className="text-sm font-bold text-slate-800">
                  Ticket médio de venda ou pedido
                </label>
                <span className="font-mono-tech rounded-lg bg-emerald-100 px-3 py-1 text-sm font-extrabold text-emerald-900">
                  {formatBRL(avgTicket)}
                </span>
              </div>
              <input
                id="roi-ticket"
                type="range"
                min={100}
                max={5000}
                step={50}
                value={avgTicket}
                onChange={(e) => setAvgTicket(Number(e.target.value))}
                className="fluxo-slider w-full"
              />
              <div className="mt-1 flex justify-between text-[11px] font-medium text-slate-400">
                <span>R$ 100</span>
                <span>R$ 2.500</span>
                <span>R$ 5.000</span>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-slate-500">
              * Estimativa conservadora considerando recuperação de apenas 8% dos leads que hoje
              esfriam por demora na fila ou falta de acompanhamento, com conversão média de 22% e
              ganho de produtividade com áudios acelerados, respostas rápidas e automações.
            </p>
          </div>

          {/* Live Results Panel */}
          <div className="flex flex-col justify-between rounded-2xl bg-[#071619] p-6 text-white shadow-xl sm:p-7 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
                <TrendingUp className="h-3.5 w-3.5" />
                Potencial Mensal Estimado
              </div>

              <div className="mt-5">
                <div className="text-xs font-semibold text-slate-400">
                  Receita recuperada por mês
                </div>
                <div className="font-mono-tech mt-1 text-3xl font-extrabold text-emerald-400 sm:text-4xl">
                  + {formatBRL(recoveredRevenue)}
                </div>
                <div className="mt-1 text-xs text-slate-400">
                  Cerca de <strong className="text-white">{extraClosedSales} vendas extras/mês</strong>{' '}
                  que hoje escapam no WhatsApp Web
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                  <Users className="h-4 w-4 text-emerald-400" />
                  <div className="font-mono-tech mt-2 text-xl font-extrabold text-white">
                    +{recoveredLeads}
                  </div>
                  <div className="text-[11px] text-slate-400">Leads atendidos no prazo</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                  <Clock className="h-4 w-4 text-sky-400" />
                  <div className="font-mono-tech mt-2 text-xl font-extrabold text-white">
                    {hoursSavedMonth}h
                  </div>
                  <div className="text-[11px] text-slate-400">Economizadas por mês</div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenDemo({
                  source: 'Calculadora de ROI',
                  teamSize: `${attendants} atendentes`,
                  notes: `Simulação no site: ${attendants} atendentes, ~${dailyLeads} leads/dia e ticket médio de ${formatBRL(avgTicket)}.`,
                })
              }
              className="mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-400"
            >
              Recuperar esse faturamento agora
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
