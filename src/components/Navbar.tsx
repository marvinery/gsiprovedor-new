import { useState } from 'react'
import { motion, useScroll } from 'framer-motion'
import { Menu, X, Phone, Instagram, User, MessageCircle } from 'lucide-react'

import { navigateToOrcamentoForm, smoothScrollToElement } from '../utils/scroll'

const navLinks = [
  { label: 'Início', href: '#top' },
  { label: 'Planos', href: '#planos' },
  { label: 'Contrate', href: '#orcamento' },
  { label: 'Benefícios', href: '#beneficios' },
  { label: 'Cobertura', href: '#cobertura' },
  { label: 'Sobre nós', href: '#sobre' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contato', href: '#contato' },
]

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false)
    if (href === '#top') {
      smoothScrollToElement('#top', { offset: 0, duration: 550 })
      return
    }
    if (href === '#orcamento') {
      navigateToOrcamentoForm()
      return
    }
    const el = document.querySelector<HTMLElement>(href)
    if (el) {
      smoothScrollToElement(el, { offset: 85, duration: 800 })
    }
  }

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 w-full border-b border-white/10 bg-navy shadow-lg shadow-navy/20"
      style={{
        transform: 'translate3d(0, 0, 0)',
        WebkitTransform: 'translate3d(0, 0, 0)',
        willChange: 'transform',
      }}
    >
      <div className="mx-auto flex h-16 sm:h-[68px] max-w-[1440px] items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            scrollTo('#top')
          }}
          className="flex items-center shrink-0"
        >
          <img
            src="/logo.png"
            alt="GSI Provedor de Internet"
            width={480}
            height={145}
            decoding="async"
            fetchPriority="high"
            className="h-9 sm:h-11 w-auto object-contain"
          />
        </a>

        <nav className="hidden xl:flex items-center gap-7 text-sm font-semibold text-white/80">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                e.preventDefault()
                scrollTo(link.href)
              }}
              className="relative py-1 transition-colors hover:text-white after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-0 after:bg-brand after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <a
            href="https://wa.me/5575998555984?text=Ol%C3%A1%2C%20gostaria%20de%20assinar%20um%20plano%20da%20GSI!"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-md bg-brand px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-md hover:shadow-brand/30 active:translate-y-0"
          >
            <span>Chamar agora</span>
            <MessageCircle size={16} />
          </a>

          <a
            href="https://instagram.com/gsiprovedor"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram da GSI (@gsiprovedor)"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-white/25 text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-navy active:translate-y-0"
          >
            <Instagram size={19} />
          </a>

          <a
            href="tel:5575998555984"
            aria-label="Ligue para nós: (75) 99855-5984"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-white/25 text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-navy active:translate-y-0"
          >
            <Phone size={18} />
          </a>

          <a
            href="https://central.vigo.com.br/gsi/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-md border border-white/25 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-navy active:translate-y-0"
          >
            <span>Central do cliente</span>
            <User size={15} />
          </a>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <a
            href="https://central.vigo.com.br/gsi/"
            target="_blank"
            rel="noopener noreferrer"
            className="lg:hidden flex items-center gap-1.5 rounded-md border border-white/25 px-2.5 sm:px-3 py-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-wide text-white whitespace-nowrap transition-all duration-200 hover:bg-white hover:text-navy active:scale-95"
          >
            <span>Central do cliente</span>
            <User size={14} className="shrink-0" />
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-md text-white hover:bg-white/10 transition-colors"
            aria-label="Abrir menu"
          >
            {mobileMenuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-white/10 bg-navy-dark px-4 py-5 max-h-[calc(100dvh-64px)] overflow-y-auto">
          <nav className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo(link.href)
                }}
                className="border-b border-white/5 px-1 py-3 text-base font-semibold text-white/90 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-3">
            <a
              href="https://wa.me/5575998555984"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-md bg-brand py-3 text-xs font-extrabold uppercase tracking-wider text-white"
            >
              <span>Chamar agora</span>
              <MessageCircle size={16} />
            </a>

            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/gsiprovedor"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-md border border-white/25 py-2.5 text-xs font-bold text-white"
              >
                <Instagram size={17} />
                <span>@gsiprovedor</span>
              </a>

              <a
                href="tel:5575998555984"
                className="flex flex-1 items-center justify-center gap-2 rounded-md border border-white/25 py-2.5 text-xs font-bold text-white"
              >
                <Phone size={17} />
                <span>Ligar</span>
              </a>
            </div>

            <a
              href="https://central.vigo.com.br/gsi/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-md border border-white/25 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
            >
              <span>Central do cliente</span>
              <User size={15} />
            </a>
          </div>
        </div>
      )}

      {/* Barra de progresso da rolagem */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="h-[2.5px] w-full origin-left bg-brand"
      />
    </header>
  )
}
