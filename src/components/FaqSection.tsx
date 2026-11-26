import { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'

const faqItems = [
  {
    q: 'Vou perder meu número atual do WhatsApp ou o atendimento vai cair durante a implantação?',
    a: 'Não. Nossa equipe técnica conduz a ativação e migração de forma assistida, preservando o seu número comercial atual e garantindo continuidade no atendimento aos seus clientes.',
  },
  {
    q: 'Qual a diferença entre a API Oficial da Meta e sistemas comuns que usam QR Code?',
    a: 'A WhatsApp Cloud API oficial da Meta oferece estabilidade de nível corporativo sem depender de celular ligado no Wi-Fi, protege sua empresa contra bloqueios súbitos por automação clandestina e permite solicitar o selo verde verificado. Quando necessário, a plataforma também comporta conexões adicionais.',
  },
  {
    q: 'Como funciona o Aplicativo Mobile próprio do SeuFluxo?',
    a: 'Além do acesso web completo em app.seufluxo.com.br, sua equipe pode utilizar nosso aplicativo nativo para Android e iOS. Nele os atendentes recebem notificações push em tempo real, gravam e ouvem áudios, enviam fotos e PDFs, assinam mensagens automaticamente e operam o Funil Kanban de qualquer lugar.',
  },
  {
    q: 'O SeuFluxo cobra comissão ou sobrepreço sobre as mensagens oficiais da Meta?',
    a: 'Zero sobrepreço. A conta WABA (WhatsApp Business Account) pertence 100% à sua empresa e o eventual consumo oficial da Meta é faturado diretamente no cartão cadastrado por você junto à Meta, com total transparência.',
  },
  {
    q: 'Quantos atendentes podem atender simultaneamente no mesmo número?',
    a: 'Toda a sua equipe opera conectada ao mesmo número comercial oficial, cada pessoa com login, senha, permissões de setor (Comercial, Balcão, Financeiro, Suporte, etc.) e identificação automática de autoria em cada mensagem.',
  },
  {
    q: 'Já utilizo outro sistema (como Umbler Talk ou WhatsApp Web). Vocês ajudam na migração?',
    a: 'Sim. Possuímos processo estruturado de migração assistida saindo do WhatsApp Web comum ou de plataformas legadas como Umbler Talk, parametrizando seus setores, roletas, fluxos e treinando toda a equipe.',
  },
  {
    q: 'Em quanto tempo minha empresa começa a usar o SeuFluxo?',
    a: 'Após o alinhamento inicial, a homologação da conexão, parametrização de setores, Kanban, roleta e treinamento prático da equipe ficam prontos em até 5 dias.',
  },
]

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-slate-700">
            <HelpCircle className="h-3.5 w-3.5 text-emerald-600" />
            Dúvidas Frequentes
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Perguntas Frequentes Sobre o SeuFluxo
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Tudo o que gestores e diretores precisam saber antes de profissionalizar o WhatsApp da
            empresa.
          </p>
        </div>

        <div className="mt-10 divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white shadow-xs">
          {faqItems.map((item, idx) => {
            const isOpen = openIdx === idx
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-slate-50/70"
                >
                  <span className="text-sm font-extrabold text-slate-900 sm:text-base">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-emerald-600 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pr-12 text-sm leading-relaxed text-slate-600">
                    {item.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
