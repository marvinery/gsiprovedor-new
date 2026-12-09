import { Mail, Clock, MessageCircle, ArrowUp } from 'lucide-react'
import Reveal from './Reveal'
import { smoothScrollToElement } from '../utils/scroll'

export default function Footer() {
  const scrollToTop = () => {
    smoothScrollToElement('#top', { offset: 0, duration: 550 })
  }

  return (
    <footer id="contato" className="bg-navy text-white/80">
      {/* Barra de contatos */}
      <div className="border-b border-white/10">
        <Reveal className="mx-auto max-w-6xl px-4 py-6 sm:py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-2.5 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <a
              href="https://wa.me/5575998555984"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 sm:gap-4 rounded-lg border border-white/10 bg-navy-soft/40 p-3 sm:p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/60 hover:bg-navy-soft/75"
            >
              <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-md bg-brand text-white transition-transform duration-200 group-hover:scale-105">
                <MessageCircle size={20} />
              </div>
              <div className="min-w-0">
                <span className="block text-[10px] sm:text-[11px] uppercase font-bold tracking-wider text-white/60">
                  WhatsApp oficial
                </span>
                <span className="text-sm font-bold text-white">
                  (75) 99855-5984
                </span>
              </div>
            </a>

            <a
              href="mailto:contato@gsiprovedor.com.br"
              className="group flex items-center gap-3 sm:gap-4 rounded-lg border border-white/10 bg-navy-soft/40 p-3 sm:p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/60 hover:bg-navy-soft/75"
            >
              <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-md bg-white/10 text-white transition-all duration-200 group-hover:scale-105 group-hover:bg-brand">
                <Mail size={20} />
              </div>
              <div className="min-w-0">
                <span className="block text-[10px] sm:text-[11px] uppercase font-bold tracking-wider text-white/60">
                  E-mail comercial
                </span>
                <span className="block truncate text-sm font-bold text-white">
                  contato@gsiprovedor.com.br
                </span>
              </div>
            </a>

            <div className="flex items-center gap-3 sm:gap-4 rounded-lg border border-white/10 bg-navy-soft/40 p-3 sm:p-4 transition-all duration-200 hover:-translate-y-0.5 sm:col-span-2 lg:col-span-1">
              <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-md bg-white/10 text-white">
                <Clock size={20} />
              </div>
              <div className="min-w-0">
                <span className="block text-[10px] sm:text-[11px] uppercase font-bold tracking-wider text-white/60">
                  Horário de atendimento
                </span>
                <span className="text-sm font-bold text-white">
                  Seg a Sex: 08h às 18h
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Créditos e links institucionais */}
      <div className="bg-navy-dark py-6 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          {/* Layout mobile organizado */}
          <div className="flex flex-col gap-4 md:hidden">
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href="https://central.vigo.com.br/gsi/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center rounded-md border border-white/15 bg-navy py-2.5 px-3 text-xs font-bold text-white transition-colors hover:border-brand hover:text-brand"
              >
                Central do Cliente
              </a>
              <a
                href="https://instagram.com/gsiprovedor"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center rounded-md border border-white/15 bg-navy py-2.5 px-3 text-xs font-bold text-white transition-colors hover:border-brand hover:text-brand"
              >
                @gsiprovedor
              </a>
            </div>

            <div className="flex items-center justify-between gap-3 border-y border-white/10 py-3.5">
              <div className="flex items-center gap-2">
                <span className="text-[11px] leading-tight text-white/60">
                  Autorizado pela:
                </span>
                <img
                  src="/logo-anatel.png"
                  alt="Anatel - Agência Nacional de Telecomunicações"
                  width={288}
                  height={98}
                  loading="lazy"
                  decoding="async"
                  className="h-6 w-auto object-contain opacity-95"
                />
              </div>

              <button
                onClick={scrollToTop}
                aria-label="Voltar ao topo da página"
                className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-navy px-3 py-1.5 text-[11px] font-bold text-white/90 transition-colors active:bg-brand"
              >
                <span>Topo</span>
                <ArrowUp size={13} />
              </button>
            </div>

            <div className="space-y-1 text-left pr-14">
              <p className="text-[11px] text-white/65">
                2000 - 2027 &copy; GSI Provedor. Todos os direitos reservados.
              </p>
              <p className="text-[11px] text-white/65">
                Site desenvolvido por:{' '}
                <a
                  href="https://instagram.com/marvinery"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-extrabold text-brand hover:underline"
                >
                  Marvin Nery
                </a>
              </p>
            </div>
          </div>

          {/* Layout desktop */}
          <div className="hidden md:flex items-center justify-between gap-5 text-left">
            <div className="text-xs text-white/70 font-medium">
              2000 - 2027 &copy; GSI Provedor. Todos os direitos reservados.
            </div>

            <div className="flex items-center gap-6 text-xs font-bold">
              <a
                href="https://central.vigo.com.br/gsi/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-brand transition-colors"
              >
                Central do Cliente
              </a>
              <a
                href="https://instagram.com/gsiprovedor"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-brand transition-colors"
              >
                Instagram @gsiprovedor
              </a>
            </div>

            <div className="flex items-center gap-2 text-white/70">
              <span className="text-[11px] leading-tight text-white/60 text-right">
                Provedor autorizado pela:
              </span>
              <img
                src="/logo-anatel.png"
                alt="Anatel - Agência Nacional de Telecomunicações"
                width={288}
                height={98}
                loading="lazy"
                decoding="async"
                className="h-8 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity"
              />
            </div>

            <div className="flex items-center gap-1.5 text-xs text-white/70">
              <span>Site desenvolvido por:</span>
              <a
                href="https://instagram.com/marvinery"
                target="_blank"
                rel="noopener noreferrer"
                className="font-extrabold text-brand tracking-wide hover:underline transition-colors cursor-pointer"
              >
                Marvin Nery
              </a>
            </div>

            <button
              onClick={scrollToTop}
              aria-label="Voltar ao topo da página"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/15 bg-navy text-white/80 transition-colors hover:border-brand hover:bg-brand hover:text-white"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
