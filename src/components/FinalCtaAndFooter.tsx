import {
  ArrowRight,
  ExternalLink,
  MessageCircle,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import { buildWhatsAppUrl, siteConfig, type DemoContext } from '../config/siteConfig'

interface FinalCtaAndFooterProps {
  onOpenDemo: (ctx?: DemoContext) => void
  onOpenPrivacy: () => void
}

export function FinalCtaAndFooter({ onOpenDemo, onOpenPrivacy }: FinalCtaAndFooterProps) {
  const quickWaUrl = buildWhatsAppUrl(
    'Olá! Vim pelo site oficial seufluxo.com.br e gostaria de conhecer a plataforma SeuFluxo.',
  )

  return (
    <>
      {/* Final Conversion CTA Section */}
      <section className="relative overflow-hidden bg-[#061114] py-20 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/15 blur-[120px]" />

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-300">
            <ShieldCheck className="h-4 w-4" />
            Demonstração Personalizada ao Vivo
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Quer Ver a Plataforma SeuFluxo Rodando na Prática?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Fale agora com um consultor de tecnologia e veja ao vivo como a Torre de Controle, a
            Roleta por Setor, o CRM Kanban e o App Mobile podem ser adaptados para o processo da
            sua empresa.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <button
              type="button"
              onClick={() => onOpenDemo({ source: 'CTA Final — Agendar Demonstração' })}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-8 py-4 text-base font-extrabold text-slate-950 shadow-xl shadow-emerald-500/25 transition hover:-translate-y-0.5 hover:bg-emerald-400 sm:w-auto"
            >
              Agendar Demonstração Gratuita
              <ArrowRight className="h-5 w-5" />
            </button>

            <a
              href={siteConfig.appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-7 py-4 text-base font-bold text-white transition hover:border-emerald-400/40 hover:bg-white/10 sm:w-auto"
            >
              Acessar {siteConfig.appDomainDisplay}
              <ExternalLink className="h-4 w-4 text-emerald-400" />
            </a>
          </div>
        </div>
      </section>

      {/* Corporate Footer */}
      <footer className="border-t border-white/10 bg-[#040c0f] text-slate-400">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 ring-1 ring-emerald-400/30">
                  <img
                    src="/fluxo-dark.png"
                    alt="SeuFluxo"
                    className="h-6 w-6 object-contain"
                  />
                </div>
                <div>
                  <div className="text-lg font-extrabold text-white leading-none">
                    Seu<span className="text-emerald-400">Fluxo</span>
                  </div>
                  <div className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    {siteConfig.companyName}
                  </div>
                </div>
              </div>

              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
                Plataforma corporativa multiatendente para WhatsApp com API Oficial Meta, Torre de
                Controle ao vivo, CRM Kanban, Roleta por Setor e Aplicativo Mobile próprio.
              </p>

              <div className="mt-5 space-y-1 text-xs text-slate-500">
                <div>
                  <strong className="text-slate-300">{siteConfig.companyName}</strong> • CNPJ{' '}
                  <span className="font-mono-tech text-slate-300">{siteConfig.cnpj}</span>
                </div>
                <div>{siteConfig.location}</div>
              </div>
            </div>

            {/* Platform Links */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
                Navegação
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#plataforma" className="transition hover:text-emerald-300">
                    Módulos da Plataforma
                  </a>
                </li>
                <li>
                  <a
                    href="#app-mobile"
                    className="inline-flex items-center gap-1.5 transition hover:text-emerald-300"
                  >
                    <Smartphone className="h-3.5 w-3.5 text-emerald-400" />
                    App Mobile (Android & iOS)
                  </a>
                </li>
                <li>
                  <a href="#comparativo" className="transition hover:text-emerald-300">
                    WhatsApp Web vs SeuFluxo
                  </a>
                </li>
                <li>
                  <a href="#seguranca-meta" className="transition hover:text-emerald-300">
                    API Oficial Meta Cloud
                  </a>
                </li>
                <li>
                  <a href="#planos" className="transition hover:text-emerald-300">
                    Planos & Implantação
                  </a>
                </li>
                <li>
                  <a href="#faq" className="transition hover:text-emerald-300">
                    Perguntas Frequentes
                  </a>
                </li>
              </ul>
            </div>

            {/* Access & Commercial */}
            <div className="md:col-span-4">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
                Acesso & Comercial
              </h3>
              <div className="mt-4 space-y-3">
                <a
                  href={siteConfig.appUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-bold text-white transition hover:border-emerald-400/40 hover:bg-white/[0.08]"
                >
                  <span>Portal do Cliente ({siteConfig.appDomainDisplay})</span>
                  <ExternalLink className="h-4 w-4 text-emerald-400" />
                </a>

                <a
                  href={quickWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-bold text-emerald-300 transition hover:bg-emerald-500/20"
                >
                  <span>WhatsApp Comercial: {siteConfig.whatsappDisplay}</span>
                  <MessageCircle className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="cursor-pointer text-xs font-medium text-slate-500 underline underline-offset-4 transition hover:text-slate-300"
                >
                  Privacidade, Segurança & Conformidade LGPD
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
            <div>
              © {new Date().getFullYear()} {siteConfig.companyName}. Todos os direitos reservados.
            </div>
            <div className="font-mono-tech text-[11px] text-slate-500">
              {siteConfig.domain} • {siteConfig.appDomainDisplay}
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Direct Contact Button */}
      <a
        href={quickWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com consultor SeuFluxo no WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-emerald-500 px-4 py-3 text-sm font-extrabold text-slate-950 shadow-2xl shadow-emerald-500/40 ring-2 ring-emerald-300/60 transition hover:scale-105 hover:bg-emerald-400"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">Falar no WhatsApp</span>
      </a>
    </>
  )
}
