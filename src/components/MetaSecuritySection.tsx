import {
  BadgeCheck,
  Cloud,
  CreditCard,
  Database,
  Lock,
  Server,
  ShieldCheck,
  WifiOff,
} from 'lucide-react'

const securityCards = [
  {
    icon: ShieldCheck,
    title: 'Zero Risco de Banimento com API Oficial',
    desc: 'Conexão direta com a WhatsApp Cloud API oficial da Meta. Esqueça robôs clandestinos que derrubam o número comercial da sua empresa.',
  },
  {
    icon: CreditCard,
    title: 'Faturamento Direto à Meta (Zero Sobrepreço)',
    desc: 'A conta WABA pertence 100% à sua empresa. O consumo oficial é faturado diretamente no seu cartão na Meta, sem taxas ocultas de intermediários.',
  },
  {
    icon: Database,
    title: 'Histórico Perpétuo em Nuvem Dedicada',
    desc: 'Mensagens, áudios, imagens e documentos PDF ficam arquivados com backup diário automático — protegidos mesmo se apagados em um celular.',
  },
  {
    icon: WifiOff,
    title: 'Estabilidade Sem Depender de Celular',
    desc: 'A operação roda em servidores de alta disponibilidade 24 horas por dia, sem precisar manter aparelho físico ligado na tomada ou no Wi-Fi.',
  },
  {
    icon: BadgeCheck,
    title: 'Elegível ao Selo Verde Oficial da Meta',
    desc: 'Eleve a autoridade da sua marca com nome oficial verificado no WhatsApp e taxas máximas de entrega em campanhas e notificações.',
  },
  {
    icon: Lock,
    title: 'Governança & Conformidade LGPD',
    desc: 'Controle de acessos por setor e cargo, rastreabilidade completa de autoria em cada mensagem e proteção patrimonial da sua base de clientes.',
  },
]

export function MetaSecuritySection() {
  return (
    <section id="seguranca-meta" className="relative bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Banner */}
        <div className="overflow-hidden rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-[#061c19] via-[#092b24] to-[#07151c] p-8 text-white shadow-xl sm:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                <Cloud className="h-3.5 w-3.5" />
                Infraestrutura & Conformidade Enterprise
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Segurança Patrimonial com Conexão Oficial WhatsApp Meta Cloud API
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                O número comercial e a carteira de clientes são ativos valiosos do seu negócio. O
                SeuFluxo protege sua conta com integração oficial homologada, independência total de
                faturamento e flexibilidade para conexões adicionais quando a operação exigir.
              </p>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-md lg:col-span-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
                  <Server className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                    Soberania da Conta
                  </div>
                  <div className="text-base font-extrabold text-white">100% da Sua Empresa</div>
                </div>
              </div>
              <div className="h-px bg-white/10" />
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="rounded-xl bg-black/25 px-3 py-2.5">
                  <div className="font-mono-tech text-lg font-extrabold text-emerald-300">0%</div>
                  <div className="text-[11px] text-slate-300">Ágio sobre a Meta</div>
                </div>
                <div className="rounded-xl bg-black/25 px-3 py-2.5">
                  <div className="font-mono-tech text-lg font-extrabold text-emerald-300">24/7</div>
                  <div className="text-[11px] text-slate-300">Backup em nuvem</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 6 Security Pillars Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {securityCards.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-extrabold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
