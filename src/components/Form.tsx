import { useState, useEffect, FormEvent } from 'react'
import { CheckCircle2, ArrowRight, ShieldCheck, PhoneCall, Clock } from 'lucide-react'
import Reveal from './Reveal'

const plans = ['100 Megas', '200 Megas', '300 Megas', '400 Megas', '500 Megas']
// Fonte 16px no mobile evita o zoom automático do Safari no iPhone ao tocar no campo
const input =
  'w-full rounded-md border border-line bg-bg px-3.5 py-3 sm:py-2.5 text-base sm:text-sm text-navy placeholder:text-muted/70 focus:border-navy focus:bg-white focus:ring-1 focus:ring-navy focus:outline-none transition-colors'

interface FormProps {
  selectedPlan?: string
}

export default function Form({ selectedPlan }: FormProps) {
  const [sent, setSent] = useState(false)
  const [plano, setPlano] = useState(selectedPlan || '300 Megas')
  const [highlighted, setHighlighted] = useState(false)

  useEffect(() => {
    if (selectedPlan) {
      setPlano(selectedPlan)
    }
  }, [selectedPlan])

  useEffect(() => {
    const onHighlight = () => {
      setHighlighted(true)
      setTimeout(() => setHighlighted(false), 2400)
    }
    window.addEventListener('highlight-orcamento', onHighlight)
    return () => window.removeEventListener('highlight-orcamento', onHighlight)
  }, [])

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget).entries())

    const message =
      `*Novo Pedido de Orçamento - GSI Provedor*\n\n` +
      `*Nome:* ${data.nome}\n` +
      `*Telefone:* ${data.telefone}\n` +
      `*E-mail:* ${data.email}\n` +
      `*CEP:* ${data.cep}\n` +
      (data.endereco ? `*Endereço:* ${data.endereco}\n` : '') +
      (data.referencia ? `*Ponto de Referência:* ${data.referencia}\n` : '') +
      `*Plano Escolhido:* ${data.plano}\n` +
      `*Melhor Horário para Contato:* ${data.horario}\n`

    const whatsappUrl = `https://wa.me/5575998555984?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
    setSent(true)
  }

  return (
    <section id="orcamento" className="border-t border-line bg-bg scroll-mt-20 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-5xl items-center gap-6 sm:gap-8 lg:grid-cols-12">
        {/* Foto real da equipe de atendimento */}
        <Reveal direction="right" className="lg:col-span-5">
          <div className="group relative overflow-hidden rounded-lg bg-navy shadow-xl shadow-navy/15">
            <img
              src="/img/atendimento.webp"
              alt="Equipe de atendimento da GSI pronta para tirar dúvidas"
              width={800}
              height={1000}
              loading="lazy"
              decoding="async"
              className="h-[410px] sm:h-[460px] lg:h-[520px] w-full object-cover object-[50%_28%] lg:object-[50%_34%] transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/75 via-35% to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-white">
              <span className="inline-block rounded-md bg-brand px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider">
                Atendimento local
              </span>
              <h3 className="mt-2 text-lg sm:text-xl font-extrabold leading-tight">
                Fale direto com nossa equipe em Araci
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-white/80">
                Consultamos a viabilidade do seu endereço na hora e agendamos a instalação com técnicos próprios.
              </p>

              <div className="mt-3.5 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-white/15 pt-3 text-xs text-white/90">
                <span className="inline-flex items-center gap-1.5">
                  <PhoneCall size={14} className="text-brand" />
                  (75) 99855-5984
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} className="text-brand" />
                  Seg a Sex, 08h às 18h
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Formulário */}
        <Reveal direction="left" delay={0.08} className="lg:col-span-7">
          <div
            id="formulario-dados"
            className={`rounded-lg bg-white p-5 sm:p-8 transition-all duration-500 ${
              highlighted
                ? 'ring-2 ring-brand shadow-xl shadow-brand/15'
                : 'border border-line shadow-sm hover:shadow-md hover:shadow-navy/5'
            }`}
          >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand">
              Contrate agora
            </span>
            {plano && (
              <span className="inline-flex items-center gap-1.5 rounded-md bg-navy/5 px-2.5 py-1 text-xs font-bold text-navy">
                <CheckCircle2 size={13} className="text-brand shrink-0" />
                Plano selecionado: {plano}
              </span>
            )}
          </div>

          <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">
            Peça seu orçamento
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-muted leading-relaxed">
            Preencha seus dados e continue o atendimento direto no WhatsApp. Planos a partir de 300 Megas têm roteador ONT em comodato e instalação grátis.
          </p>

          {sent ? (
            <div className="mt-6 rounded-lg border border-navy/20 bg-bg p-6 text-center">
              <CheckCircle2 size={36} className="mx-auto text-brand mb-2" />
              <h4 className="font-extrabold text-base text-navy">Pedido enviado com sucesso</h4>
              <p className="text-xs sm:text-sm text-muted mt-1">
                Abrimos uma janela do WhatsApp para você concluir o atendimento com um consultor.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-4 rounded-md bg-navy px-5 py-2.5 text-xs font-bold text-white uppercase tracking-wider hover:bg-navy-soft"
              >
                Enviar novo pedido
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-5 space-y-3">
              <input name="nome" required className={input} placeholder="Seu nome completo" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  name="telefone"
                  required
                  type="tel"
                  className={input}
                  placeholder="WhatsApp com DDD"
                />
                <input name="email" required type="email" className={input} placeholder="Seu e-mail" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  name="cep"
                  required
                  className={input}
                  placeholder="CEP (para consultar viabilidade)"
                />
                <input
                  name="endereco"
                  className={input}
                  placeholder="Endereço (Rua, Nº, Bairro)"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  name="referencia"
                  className={input}
                  placeholder="Ponto de referência (opcional)"
                />

                <select
                  name="plano"
                  required
                  value={plano}
                  onChange={(e) => setPlano(e.target.value)}
                  className={input}
                >
                  <option value="" disabled>
                    Selecione seu plano
                  </option>
                  {plans.map((p) => (
                    <option key={p} value={p}>
                      Plano {p}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 rounded-md border border-line bg-bg px-3.5 py-3 sm:py-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted">
                  Melhor horário:
                </span>
                <div className="flex items-center justify-between sm:justify-end gap-4">
                  {['Manhã', 'Tarde', 'Noite'].map((h, i) => (
                    <label key={h} className="flex cursor-pointer items-center gap-2 text-sm font-medium text-navy">
                      <input
                        type="radio"
                        name="horario"
                        value={h}
                        defaultChecked={i === 0}
                        className="accent-brand h-4 w-4 sm:h-3.5 sm:w-3.5"
                      />
                      {h}
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2 rounded-md bg-brand py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white shadow-md shadow-brand/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-lg hover:shadow-brand/30 active:translate-y-0 active:scale-[0.99]"
              >
                <span>Solicitar orçamento no WhatsApp</span>
                <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-muted">
                <ShieldCheck size={14} className="text-navy" />
                <span>Seus dados são usados apenas para consultar a cobertura e entrar em contato.</span>
              </p>
            </form>
          )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
