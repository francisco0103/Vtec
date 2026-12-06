import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, type LucideIcon } from 'lucide-react'
import Faq, { type FaqItem } from './Faq'
import PageMeta from './PageMeta'
import { site, whatsappLink } from '../data/site'

type SolutionPageProps = {
  title: string
  description: string
  introTitle: string
  intro: string
  icon: LucideIcon
  solutions?: {
    title: string
    description: string
  }[]
  benefits: string[]
  steps: {
    title: string
    description: string
  }[]
  audience: string[]
  faq: FaqItem[]
  ctaTitle?: string
  ctaDescription?: string
}

/**
 * Template das páginas de serviço: hero, o que é, soluções,
 * benefícios, como funciona, indicado para, FAQ e CTA de WhatsApp.
 * Todo o conteúdo vem das props — nada é inventado aqui.
 */
function SolutionPage({
  title,
  description,
  introTitle,
  intro,
  icon: Icon,
  solutions = [],
  benefits,
  steps,
  audience,
  faq,
  ctaTitle = 'Conte com o suporte da VTEC',
  ctaDescription = 'Nossa equipe está disponível para orientar você e esclarecer suas dúvidas.',
}: SolutionPageProps) {
  const whatsappUrl = whatsappLink(`Olá! Gostaria de saber mais sobre ${title}.`)

  return (
    <div className="vtec-page">
      <PageMeta title={title} description={description} />

      <section className="vtec-page-hero" aria-labelledby="solucao-titulo">
        <span className="vtec-eyebrow">SOLUÇÕES VTEC</span>
        <h1 id="solucao-titulo">{title}</h1>
        <p>{description}</p>

        <a
          className="vtec-primary-button"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
        >
          Solicitar atendimento <ArrowRight size={18} aria-hidden="true" />
        </a>
      </section>

      <div className="vtec-content">
        <section
          className="vtec-service-intro"
          aria-labelledby="solucao-sobre-titulo"
        >
          <div>
            <span className="vtec-eyebrow">CONHEÇA A SOLUÇÃO</span>
            <h2 id="solucao-sobre-titulo">{introTitle}</h2>
            <p>{intro}</p>
          </div>

          <div className="vtec-service-icon" aria-hidden="true">
            <Icon size={54} strokeWidth={1.5} />
          </div>
        </section>

        {solutions.length > 0 && (
          <section
            className="vtec-service-solutions"
            aria-labelledby="solucao-recursos-titulo"
          >
            <span className="vtec-eyebrow">O QUE VOCÊ PRECISA SABER</span>
            <h2 id="solucao-recursos-titulo">Entenda nossas soluções</h2>

            <div className="vtec-solution-grid">
              {solutions.map((solution) => (
                <article className="vtec-solution-card" key={solution.title}>
                  <h3>{solution.title}</h3>
                  <p>{solution.description}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        <section
          className="vtec-service-benefits"
          aria-labelledby="solucao-beneficios-titulo"
        >
          <span className="vtec-eyebrow">VANTAGENS</span>
          <h2 id="solucao-beneficios-titulo">
            Atendimento pensado para sua empresa
          </h2>

          <div className="vtec-benefits">
            {benefits.map((benefit) => (
              <div className="vtec-benefit" key={benefit}>
                <CheckCircle2 size={21} aria-hidden="true" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </section>

        <section
          className="solution-steps"
          aria-labelledby="solucao-passos-titulo"
        >
          <span className="vtec-eyebrow">COMO FUNCIONA</span>
          <h2 id="solucao-passos-titulo">Como funciona o atendimento</h2>

          <ol className="solution-steps-list">
            {steps.map((step, index) => (
              <li className="solution-step" key={step.title}>
                <span className="solution-step-number" aria-hidden="true">
                  {index + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section
          className="solution-audience"
          aria-labelledby="solucao-indicado-titulo"
        >
          <span className="vtec-eyebrow">INDICADO PARA</span>
          <h2 id="solucao-indicado-titulo">Para quem é esta solução</h2>

          <ul className="solution-audience-list">
            {audience.map((item) => (
              <li key={item}>
                <CheckCircle2 size={20} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <Faq items={faq} idPrefix="solucao-faq" />

        <section className="vtec-contact-banner">
          <div>
            <h2>{ctaTitle}</h2>
            <p>{ctaDescription}</p>
          </div>

          <a
            className="vtec-primary-button"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            Falar no WhatsApp <ArrowRight size={18} aria-hidden="true" />
          </a>
        </section>

        <p className="solution-contact-note">
          Prefere outro canal? Veja todos os contatos na nossa{' '}
          <Link to="/contato">página de contato</Link> ou ligue para{' '}
          <a href={`tel:${site.whatsapp.number}`}>
            {site.whatsapp.display}
          </a>
          .
        </p>
      </div>
    </div>
  )
}

export default SolutionPage
