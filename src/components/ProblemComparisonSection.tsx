import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ShieldCheck,
  XCircle,
} from 'lucide-react'

const chaosItems = [
  {
    title: 'Apenas poucos navegadores que caem toda hora',
    desc: 'Sessões desconectam no meio da venda e dependem de um aparelho celular físico ligado no Wi-Fi.',
  },
  {
    title: 'Atendentes batendo cabeça no mesmo chat',
    desc: 'Dois vendedores respondem o mesmo cliente ao mesmo tempo — ou ninguém responde achando que o colega assumiu.',
  },
  {
    title: 'Leads esquecidos no histórico cronológico',
    desc: 'Sem fila visível de novos chamados, clientes interessados esfriam esperando horas ou dias por retorno.',
  },
  {
    title: 'Gestão completamente no escuro',
    desc: 'O dono ou supervisor não sabe quem está atendendo, qual o tempo de resposta ou como está a qualidade das conversas.',
  },
  {
    title: 'Perda de patrimônio e dados da empresa',
    desc: 'Se um vendedor sai da empresa ou apaga mensagens no aparelho, todo o histórico comercial desaparece.',
  },
]

const fluxoItems = [
  {
    title: 'Equipe ilimitada no mesmo número oficial',
    desc: 'Cada atendente entra com login, senha, setor e permissões exclusivas pelo navegador ou pelo App Mobile.',
  },
  {
    title: 'Assinatura automática de autoria',
    desc: 'Toda mensagem enviada identifica o responsável (ex: *Carlos - Comercial*), trazendo clareza para cliente e gestor.',
  },
  {
    title: 'Fila Geral de Triagem e Roleta justa',
    desc: 'Alertas visuais e sonoros impedem atrasos e o algoritmo round-robin distribui novos leads igualmente por setor.',
  },
  {
    title: 'Torre de Controle ao vivo com 1 clique',
    desc: 'Veja colunas por operador, status Online/Pausa e abra qualquer chat instantaneamente para orientar ou assumir.',
  },
  {
    title: 'Histórico perpétuo em nuvem segura',
    desc: 'Mensagens, áudios, imagens e orçamentos em PDF ficam protegidos com backup diário e conformidade LGPD.',
  },
]

const matrixRows = [
  {
    feature: 'Acessos Simultâneos',
    traditional: 'Instável, limitado a 4 navegadores que desconectam com frequência.',
    seufluxo: 'Central multiatendente em nuvem com logins individuais sem queda.',
  },
  {
    feature: 'Distribuição de Leads',
    traditional: 'Manual e desordenada. Atendentes disputam ou abandonam contatos.',
    seufluxo: 'Roleta rotacional automática (round-robin) por setor ou etiqueta.',
  },
  {
    feature: 'Auditoria Gerencial',
    traditional: 'Inexistente. O gestor precisa pegar o celular físico na mão.',
    seufluxo: 'Monitor ao vivo com colunas por operador e intervenção em 1 clique.',
  },
  {
    feature: 'Controle de Processos',
    traditional: 'Conversas misturadas em lista infinita sem saber a etapa do pedido.',
    seufluxo: 'CRM Kanban visual integrado às fases da sua operação + Mini-Chat.',
  },
  {
    feature: 'Mobilidade da Equipe',
    traditional: 'Apenas quem está com o celular físico responde fora da empresa.',
    seufluxo: 'App Mobile próprio (Android & iOS) com push, áudio nativo e Kanban.',
  },
  {
    feature: 'Segurança da Conta',
    traditional: 'Alto risco de bloqueio e perda de histórico em caso de troca de aparelho.',
    seufluxo: 'Integração direta com WhatsApp Meta Cloud API Oficial e backup diário.',
  },
]

export function ProblemComparisonSection() {
  return (
    <section id="comparativo" className="relative bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-rose-700">
            <AlertTriangle className="h-3.5 w-3.5" />
            Diagnóstico de Produtividade
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            O Abismo entre o WhatsApp Web Comum e a Plataforma SeuFluxo
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            O WhatsApp é o maior canal de faturamento da sua empresa. Operar em abas de navegador
            comuns faz você perder vendas todos os dias por pura falta de processo.
          </p>
        </div>

        {/* Two Side-by-Side Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Chaos Card */}
          <div className="rounded-3xl border border-rose-200/80 bg-white p-7 shadow-sm sm:p-8">
            <div className="flex items-center gap-3 border-b border-rose-100 pb-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 ring-1 ring-rose-200">
                <XCircle className="h-6 w-6" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-rose-600">
                  Operação Vulnerável
                </div>
                <h3 className="text-xl font-extrabold text-slate-900">
                  O Caos do WhatsApp Web Tradicional
                </h3>
              </div>
            </div>

            <ul className="mt-6 space-y-4">
              {chaosItems.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">{item.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* SeuFluxo Card */}
          <div className="relative overflow-hidden rounded-3xl border-2 border-emerald-500/40 bg-gradient-to-b from-emerald-50/70 via-white to-white p-7 shadow-lg shadow-emerald-900/5 sm:p-8">
            <div className="flex items-center gap-3 border-b border-emerald-200/70 pb-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-md shadow-emerald-600/25">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Governança Corporativa
                </div>
                <h3 className="text-xl font-extrabold text-slate-900">
                  A Eficiência com a Plataforma SeuFluxo
                </h3>
              </div>
            </div>

            <ul className="mt-6 space-y-4">
              {fluxoItems.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">{item.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/90 text-xs font-extrabold uppercase tracking-wider">
                  <th className="px-6 py-4 text-slate-600">Recurso Operacional</th>
                  <th className="px-6 py-4 text-rose-700">Com WhatsApp Web Comum</th>
                  <th className="bg-emerald-50/80 px-6 py-4 text-emerald-800">
                    Com a Plataforma SeuFluxo
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {matrixRows.map((row) => (
                  <tr key={row.feature} className="transition hover:bg-slate-50/60">
                    <td className="px-6 py-4 font-bold text-slate-900">{row.feature}</td>
                    <td className="px-6 py-4 text-slate-500">{row.traditional}</td>
                    <td className="bg-emerald-50/40 px-6 py-4 font-semibold text-emerald-950">
                      <span className="inline-flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{row.seufluxo}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col items-start justify-between gap-3 border-t border-slate-200 bg-slate-900 px-6 py-5 text-white sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-400" />
              <p className="text-sm text-slate-200">
                <strong className="text-white">Conclusão estratégica:</strong> sair do WhatsApp Web
                comum para o SeuFluxo transforma atendimento reativo em uma máquina previsível de
                vendas e fidelização.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
