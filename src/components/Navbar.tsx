import { useEffect, useState } from 'react'
import { ArrowRight, ExternalLink, Menu, Smartphone, X } from 'lucide-react'
import { siteConfig, type DemoContext } from '../config/siteConfig'

interface NavbarProps {
  onOpenDemo: (ctx?: DemoContext) => void
}

const navLinks = [
  { label: 'Plataforma', href: '#plataforma' },
  { label: 'App Mobile', href: '#app-mobile', highlight: true },
  { label: 'Comparativo', href: '#comparativo' },
  { label: 'API Oficial Meta', href: '#seguranca-meta' },
  { label: 'Planos', href: '#planos' },
  { label: 'FAQ', href: '#faq' },
]

export function Navbar({ onOpenDemo }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-emerald-500/15 bg-[#061114]/92 backdrop-blur-xl shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#inicio" className="group flex items-center gap-2.5 focus:outline-none">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 ring-1 ring-emerald-400/30 transition group-hover:bg-emerald-500/25">
            <img
              src="/fluxo-dark.png"
              alt="SeuFluxo"
              className="h-6 w-6 object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-extrabold tracking-tight text-white leading-none">
              Seu<span className="text-emerald-400">Fluxo</span>
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
              WhatsApp Corporativo
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegação principal">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                item.highlight
                  ? 'text-emerald-300 hover:bg-emerald-500/15 hover:text-emerald-200'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              {item.highlight && <Smartphone className="h-3.5 w-3.5" />}
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={siteConfig.appUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-emerald-400/40 hover:bg-white/10"
          >
            Acessar Sistema
            <ExternalLink className="h-3.5 w-3.5 text-emerald-400" />
          </a>
          <button
            type="button"
            onClick={() => onOpenDemo({ source: 'Navbar — Agendar Demonstração' })}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-400"
          >
            Agendar Demo
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#071519]/98 px-4 pb-6 pt-4 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/5 hover:text-emerald-300"
              >
                <span className="flex items-center gap-2">
                  {item.highlight && <Smartphone className="h-4 w-4 text-emerald-400" />}
                  {item.label}
                </span>
                <ArrowRight className="h-4 w-4 text-slate-500" />
              </a>
            ))}
          </nav>

          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-4">
            <a
              href={siteConfig.appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white"
            >
              Acessar {siteConfig.appDomainDisplay}
              <ExternalLink className="h-4 w-4 text-emerald-400" />
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenDemo({ source: 'Menu Mobile — Agendar Demonstração' })
              }}
              className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-bold text-slate-950"
            >
              Agendar Demonstração ao Vivo
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
