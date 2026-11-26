import { useEffect, useState, type FormEvent } from 'react'
import { ArrowRight, CheckCircle2, MessageSquare, ShieldCheck, X } from 'lucide-react'
import { buildWhatsAppUrl, type DemoContext } from '../config/siteConfig'

interface DemoModalProps {
  open: boolean
  context?: DemoContext
  onClose: () => void
}

export function DemoModal({ open, context, onClose }: DemoModalProps) {
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [teamSize, setTeamSize] = useState('3 a 8 atendentes')
  const [needMobile, setNeedMobile] = useState(true)
  const [goal, setGoal] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (open) {
      setSubmitted(false)
      if (context?.teamSize) setTeamSize(context.teamSize)
      if (context?.notes) setGoal(context.notes)
      else setGoal('')
    }
  }, [open, context])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    const lines = [
      'Olá, equipe SeuFluxo! Gostaria de agendar uma demonstração da plataforma.',
      '',
      `Nome: ${name.trim() || 'Não informado'}`,
      `Empresa: ${company.trim() || 'Não informada'}`,
      `Tamanho da equipe no WhatsApp: ${teamSize}`,
      `Interesse no App Mobile (Android/iOS): ${needMobile ? 'Sim' : 'Apenas Web por enquanto'}`,
      context?.planName ? `Plano de interesse: ${context.planName}` : null,
      goal.trim() ? `Detalhes: ${goal.trim()}` : null,
      context?.source ? `Origem: seufluxo.com.br (${context.source})` : 'Origem: seufluxo.com.br',
    ].filter(Boolean)

    const url = buildWhatsAppUrl(lines.join('\n'))
    window.open(url, '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela"
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <X className="h-5 w-5" />
        </button>

        {!submitted ? (
          <>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-200">
              <MessageSquare className="h-3.5 w-3.5" />
              Demonstração Personalizada
            </div>

            <h3
              id="demo-modal-title"
              className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950"
            >
              Agende sua apresentação ao vivo
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Preencha os dados rápidos abaixo para iniciar o atendimento imediato com nosso
              consultor no WhatsApp oficial.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="lead-name" className="block text-xs font-bold text-slate-700">
                  Seu Nome *
                </label>
                <input
                  id="lead-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Marcelo Silva"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div>
                <label htmlFor="lead-company" className="block text-xs font-bold text-slate-700">
                  Nome da Empresa *
                </label>
                <input
                  id="lead-company"
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Ex: Distribuidora Brasil Ltda"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div>
                <label htmlFor="lead-team" className="block text-xs font-bold text-slate-700">
                  Quantas pessoas atendem no WhatsApp hoje?
                </label>
                <select
                  id="lead-team"
                  value={teamSize}
                  onChange={(e) => setTeamSize(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                >
                  <option value="1 a 2 atendentes">1 a 2 atendentes</option>
                  <option value="3 a 8 atendentes">3 a 8 atendentes</option>
                  <option value="9 a 20 atendentes">9 a 20 atendentes</option>
                  <option value="Mais de 20 atendentes">Mais de 20 atendentes</option>
                  {context?.teamSize &&
                    ![
                      '1 a 2 atendentes',
                      '3 a 8 atendentes',
                      '9 a 20 atendentes',
                      'Mais de 20 atendentes',
                    ].includes(context.teamSize) && (
                      <option value={context.teamSize}>{context.teamSize}</option>
                    )}
                </select>
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-xs font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={needMobile}
                  onChange={(e) => setNeedMobile(e.target.checked)}
                  className="h-4 w-4 accent-emerald-600"
                />
                <span>Também quero conhecer o App Mobile próprio (Android & iOS)</span>
              </label>

              <div>
                <label htmlFor="lead-goal" className="block text-xs font-bold text-slate-700">
                  Principal objetivo ou sistema atual (opcional)
                </label>
                <textarea
                  id="lead-goal"
                  rows={3}
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder="Ex: Sair do WhatsApp Web, migrar da Umbler, usar API Oficial da Meta..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-emerald-500"
              >
                Iniciar Atendimento no WhatsApp Oficial
                <ArrowRight className="h-4 w-4" />
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                <span>Seus dados são usados apenas para agendar sua demonstração.</span>
              </div>
            </form>
          </>
        ) : (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="mt-4 text-xl font-extrabold text-slate-950">
              Solicitação pronta no WhatsApp!
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Abrimos a conversa com nosso consultor comercial com os dados da sua operação já
              preenchidos. Basta enviar a mensagem para confirmar o melhor horário.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-slate-800"
            >
              Voltar para o site
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
