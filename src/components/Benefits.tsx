import { Check, ArrowRight } from 'lucide-react'
import { navigateToOrcamentoForm } from '../utils/scroll'
import Reveal from './Reveal'

const benefits = [
  {
    title: 'Fibra óptica de ponta a ponta',
    text: 'Sinal estável mesmo em dias chuvosos ou horários de maior movimento, com download e upload consistentes.',
  },
  {
    title: 'Conexão para a casa toda',
    text: 'Streaming em 4K, reuniões em vídeo, estudos e jogos online rodando juntos sem queda de desempenho.',
  },
  {
    title: 'Sem limite de franquia',
    text: 'Use o quanto precisar ao longo do mês, sem redução de velocidade por volume de dados.',
  },
  {
    title: '27 anos de história',
    text: 'Empresa regional consolidada, com transparência no contrato e compromisso de longo prazo.',
  },
  {
    title: 'Suporte técnico local',
    text: 'Atendimento feito por pessoas da sua cidade, com visitas técnicas ágeis quando você precisa.',
  },
]

export default function Benefits() {
  return (
    <section id="beneficios" className="bg-navy scroll-mt-20 py-12 sm:py-16 px-4 sm:px-6 lg:px-8 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-8 lg:gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand">Diferenciais</p>
              <h2 className="mt-1.5 text-2xl font-extrabold text-white sm:text-4xl">
                Por que escolher a GSI
              </h2>
              <p className="mt-2 text-xs sm:text-base text-white/75 max-w-xl">
                Infraestrutura de fibra óptica aliada ao atendimento próximo de quem conhece a região.
              </p>
            </Reveal>

            <div className="mt-6 sm:mt-8 grid gap-3.5 sm:gap-4 sm:grid-cols-2">
              {benefits.map(({ title, text }, idx) => (
                <Reveal
                  key={title}
                  delay={idx * 0.06}
                  className={idx === benefits.length - 1 ? 'sm:col-span-2' : ''}
                >
                  <div className="group h-full rounded-lg border border-white/10 bg-navy-soft/50 p-4 sm:p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand/60 hover:bg-navy-soft/80">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-brand text-white transition-transform duration-200 group-hover:scale-110">
                        <Check size={13} strokeWidth={3} />
                      </span>
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-white">{title}</h3>
                        <p className="mt-1 text-xs sm:text-sm leading-relaxed text-white/75">{text}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal direction="left" delay={0.1} className="lg:col-span-5">
            <div className="group overflow-hidden rounded-lg border border-white/15 bg-navy-dark shadow-2xl">
              <img
                src="/img/beneficios.webp"
                alt="Equipe da GSI Provedor de Internet"
                width={880}
                height={880}
                loading="lazy"
                decoding="async"
                className="aspect-square h-auto lg:aspect-auto lg:h-[440px] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>

        {/* Destaque GSI Telemed */}
        <Reveal delay={0.08}>
          <div className="group mt-8 sm:mt-10 flex flex-col items-start justify-between gap-5 rounded-lg bg-white p-5 sm:p-8 text-navy shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="inline-block rounded-md bg-brand-light px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-brand">
                Benefício opcional para assinantes
              </span>
              <h3 className="mt-2 text-lg sm:text-2xl font-extrabold text-navy">
                GSI Telemed: atendimento médico 24h por vídeo
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-muted leading-relaxed">
                Consultas médicas online a qualquer hora do dia, sem filas e no conforto de casa. Disponível para clientes GSI por apenas{' '}
                <strong className="text-navy">R$ 19,90/mês</strong> adicionais.
              </p>
            </div>

            <a
              href="#orcamento"
              onClick={(e) => {
                e.preventDefault()
                navigateToOrcamentoForm()
              }}
              className="inline-flex w-full md:w-auto shrink-0 items-center justify-center gap-2 rounded-md bg-brand px-6 py-3 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-md hover:shadow-brand/30 active:scale-[0.98]"
            >
              <span>Adicionar Telemed</span>
              <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
