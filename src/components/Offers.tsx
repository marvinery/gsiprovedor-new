import { ArrowRight, Check } from 'lucide-react'
import { navigateToOrcamentoForm } from '../utils/scroll'
import Reveal from './Reveal'

const offers = [
  {
    img: '/img/oferta-novo.webp',
    alt: 'Família conectada em casa com internet fibra óptica',
    badge: 'Novos assinantes',
    title: 'Novos clientes',
    sub: 'Comece com fibra óptica de verdade',
    highlight: 'ONT em comodato + instalação grátis',
    items: [
      'Nos planos de 300, 400 e 500 Megas: roteador ONT em comodato e instalação grátis.',
      'Nos planos de 100 e 200 Megas, instalação técnica por R$ 150,00 (taxa única).',
      '500 Megas por R$ 102,50/mês — pague R$72,50 nos 2 primeiros meses.',
    ],
  },
  {
    img: '/img/oferta-cliente.webp',
    alt: 'Amigos e clientes satisfeitos com a conexão da GSI',
    badge: 'Já é cliente',
    title: 'Clientes da casa',
    sub: 'Upgrade de velocidade e benefícios',
    highlight: 'Indicação premiada',
    items: [
      'Upgrade de plano rápido pelo WhatsApp, sem burocracia.',
      'GSI Telemed: telemedicina 24h para a família por R$ 19,90/mês.',
      'Indique um amigo e ganhe 1 mês grátis após a 1ª fatura paga do indicado.',
    ],
  },
  {
    img: '/img/oferta-retorno.webp',
    alt: 'Atendimento próximo e parceria para retorno de ex-clientes',
    badge: 'Volte para a GSI',
    title: 'Ex-clientes e retorno',
    sub: 'Condições facilitadas para reativar',
    highlight: 'Reativação simplificada',
    items: [
      'Análise rápida de viabilidade no seu endereço atual.',
      'Condições flexíveis para renegociação de pendências antigas.',
      'Atendimento direto com nossa equipe local pelo WhatsApp.',
    ],
  },
]

export default function Offers() {
  return (
    <section id="ofertas" className="border-t border-line bg-white scroll-mt-20 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand">Condições especiais</p>
          <h2 className="mt-1.5 text-2xl font-extrabold text-navy sm:text-4xl">
            Vantagens para cada perfil de cliente
          </h2>
          <p className="mt-2 text-xs text-muted sm:text-base">
            Seja para contratar pela primeira vez, aumentar sua velocidade ou voltar para a GSI.
          </p>
        </Reveal>

        <div className="mt-8 sm:mt-10 grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
          {offers.map(({ img, alt, badge, title, sub, highlight, items }, idx) => (
            <Reveal key={title} delay={idx * 0.08} className="flex">
              <article className="group flex w-full flex-col overflow-hidden rounded-lg border border-line bg-bg transition-all duration-300 hover:-translate-y-1.5 hover:border-navy/35 hover:shadow-xl hover:shadow-navy/12">
                <div className="relative h-44 w-full overflow-hidden bg-navy">
                  <img
                    src={img}
                    alt={alt}
                    width={720}
                    height={468}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/15 to-transparent" />
                  <span className="absolute bottom-3 left-4 rounded-md bg-white px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-navy shadow-sm transition-transform duration-300 group-hover:translate-x-0.5">
                    {badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-extrabold text-navy transition-colors group-hover:text-brand">{title}</h3>
                  <p className="mt-0.5 text-xs font-medium text-muted">{sub}</p>

                  <div className="my-4 inline-flex w-fit items-center rounded-md bg-brand-light px-3 py-1 text-xs font-bold text-brand">
                    {highlight}
                  </div>

                  <ul className="mb-6 flex-1 space-y-2.5 text-xs sm:text-sm leading-relaxed text-navy/85">
                    {items.map((text, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check size={15} className="mt-0.5 shrink-0 text-brand" strokeWidth={2.8} />
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#orcamento"
                    onClick={(e) => {
                      e.preventDefault()
                      navigateToOrcamentoForm()
                    }}
                    className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-md border border-navy bg-white py-2.5 text-xs font-extrabold uppercase tracking-wider text-navy transition-all duration-200 hover:bg-navy hover:text-white active:scale-[0.98]"
                  >
                    <span>Falar com consultor</span>
                    <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
