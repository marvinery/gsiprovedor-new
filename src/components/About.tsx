import { ArrowRight } from 'lucide-react'
import { navigateToOrcamentoForm } from '../utils/scroll'
import Reveal from './Reveal'

const stats = [
  { value: '27 anos', label: 'De atuação na região' },
  { value: '100%', label: 'Rede em fibra óptica' },
  { value: 'Local', label: 'Suporte técnico próprio' },
]

export default function About() {
  return (
    <section id="sobre" className="border-t border-line bg-white scroll-mt-20 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-8 lg:gap-10 lg:grid-cols-12">
          <Reveal direction="right" className="lg:col-span-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand">Sobre nós</p>
            <h2 className="mt-1.5 text-2xl font-extrabold text-navy sm:text-4xl leading-tight">
              27 anos conectando Araci e região
            </h2>

            <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-navy/85">
              Fundada em 2000, a <strong className="font-bold text-navy">GSI</strong> começou levando capacitação tecnológica para a região e acompanhou de perto a evolução da internet até construir uma rede própria{' '}
              <strong className="font-bold text-navy">100% fibra óptica</strong>.
            </p>

            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-muted">
              Hoje atendemos residências, comércios e empresas na sede e na zona rural, combinando velocidade estável com atendimento direto feito por técnicos locais.
            </p>

            <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3 border-y border-line py-4 sm:py-5">
              {stats.map((s) => (
                <div key={s.label} className="transition-transform duration-200 hover:-translate-y-0.5">
                  <span className="block text-lg sm:text-2xl font-black text-navy whitespace-nowrap">{s.value}</span>
                  <span className="mt-0.5 block text-[11px] sm:text-xs text-muted leading-tight">{s.label}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 sm:mt-6">
              <a
                href="#orcamento"
                onClick={(e) => {
                  e.preventDefault()
                  navigateToOrcamentoForm()
                }}
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-navy px-6 py-3 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand hover:shadow-md hover:shadow-brand/25 active:scale-[0.98]"
              >
                <span>Conhecer os planos</span>
                <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.1} className="lg:col-span-6">
            <div className="group overflow-hidden rounded-lg border border-line bg-bg shadow-lg shadow-navy/10 transition-shadow duration-300 hover:shadow-xl hover:shadow-navy/15">
              <div className="overflow-hidden">
                <img
                  src="/img/sobre.webp"
                  alt="Equipe da GSI trabalhando no atendimento e infraestrutura"
                  width={1000}
                  height={625}
                  loading="lazy"
                  decoding="async"
                  className="h-56 sm:h-80 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 bg-navy px-5 sm:px-6 py-4 text-white">
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-white/70">
                    Provedor autorizado
                  </span>
                  <span className="text-sm font-bold">
                    Licenciado e regularizado pela Anatel
                  </span>
                </div>
                <span className="rounded bg-brand px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider">
                  Desde 2000
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
