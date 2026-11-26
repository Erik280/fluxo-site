import { useState } from 'react'
import { ShieldCheck, X } from 'lucide-react'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { ProblemComparisonSection } from './components/ProblemComparisonSection'
import { InteractivePlatformShowcase } from './components/InteractivePlatformShowcase'
import { MobileAppSection } from './components/MobileAppSection'
import { MetaSecuritySection } from './components/MetaSecuritySection'
import { RoiCalculatorSection } from './components/RoiCalculatorSection'
import { PlansAndOnboardingSection } from './components/PlansAndOnboardingSection'
import { FaqSection } from './components/FaqSection'
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter'
import { DemoModal } from './components/DemoModal'
import { siteConfig, type DemoContext } from './config/siteConfig'

export default function App() {
  const [demoOpen, setDemoOpen] = useState(false)
  const [demoContext, setDemoContext] = useState<DemoContext | undefined>(undefined)
  const [privacyOpen, setPrivacyOpen] = useState(false)

  const handleOpenDemo = (ctx?: DemoContext) => {
    setDemoContext(ctx)
    setDemoOpen(true)
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar onOpenDemo={handleOpenDemo} />

      <main>
        <HeroSection onOpenDemo={handleOpenDemo} />
        <ProblemComparisonSection />
        <InteractivePlatformShowcase onOpenDemo={handleOpenDemo} />
        <MobileAppSection onOpenDemo={handleOpenDemo} />
        <MetaSecuritySection />
        <RoiCalculatorSection onOpenDemo={handleOpenDemo} />
        <PlansAndOnboardingSection onOpenDemo={handleOpenDemo} />
        <FaqSection />
      </main>

      <FinalCtaAndFooter
        onOpenDemo={handleOpenDemo}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />

      <DemoModal
        open={demoOpen}
        context={demoContext}
        onClose={() => setDemoOpen(false)}
      />

      {/* Privacy & LGPD Compliance Modal */}
      {privacyOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setPrivacyOpen(false)}
        >
          <div
            className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPrivacyOpen(false)}
              aria-label="Fechar política de privacidade"
              className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-emerald-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              Conformidade LGPD
            </div>

            <h3 className="mt-3 text-xl font-extrabold text-slate-950">
              Privacidade & Segurança de Dados — {siteConfig.companyName}
            </h3>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
              <p>
                A <strong>{siteConfig.companyName}</strong> (CNPJ{' '}
                <strong>{siteConfig.cnpj}</strong>) atua em conformidade com a Lei Geral de
                Proteção de Dados (Lei nº 13.709/2018 — LGPD).
              </p>
              <p>
                As informações preenchidas nos formulários de demonstração deste site (
                <strong>{siteConfig.domain}</strong>) são utilizadas exclusivamente para contato
                comercial solicitado pelo titular via WhatsApp oficial, não sendo comercializadas
                ou compartilhadas com terceiros.
              </p>
              <p>
                Na operação da plataforma (<strong>{siteConfig.appDomainDisplay}</strong> e App
                Mobile), a empresa contratante mantém total propriedade de sua conta oficial
                WhatsApp Business (WABA) junto à Meta e de toda a base histórica de atendimentos.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setPrivacyOpen(false)}
              className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-slate-800"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
