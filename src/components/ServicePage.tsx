
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react'

type ServicePageProps = {
  title: string
  description: string
  benefits: string[]
  introTitle?: string
  intro?: string
  solutions?: {
    title: string
    description: string
  }[]
  supportTitle?: string
  supportDescription?: string
}

function ServicePage({
  title,
  description,
  benefits,
  introTitle = 'Tecnologia para facilitar sua rotina',
  intro = 'Conheça nossas soluções e conte com orientação para encontrar a opção adequada às necessidades da sua empresa.',
  solutions = [],
  supportTitle = 'Conte com o suporte da VTEC',
  supportDescription = 'Nossa equipe está disponível para orientar você e esclarecer suas dúvidas.',
}: ServicePageProps) {
  const whatsappUrl = `https://wa.me/5588999572988?text=${encodeURIComponent(`Olá! Gostaria de saber mais sobre ${title}.`)}`

  return (
    <main className="vtec-page">
      <section className="vtec-page-hero">
        <span className="vtec-eyebrow">SOLUÇÕES VTEC</span>
        <h1>{title}</h1>
        <p>{description}</p>

        <a
          className="vtec-primary-button"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
        >
          Solicitar atendimento <ArrowRight size={18} />
        </a>
      </section>

      <section className="vtec-content">
        <div className="vtec-service-intro">
          <div>
            <span className="vtec-eyebrow">CONHEÇA A SOLUÇÃO</span>
            <h2>{introTitle}</h2>
            <p>{intro}</p>
          </div>

          <div className="vtec-service-icon">
            <ShieldCheck size={54} strokeWidth={1.5} />
          </div>
        </div>

        {solutions.length > 0 && (
          <section className="vtec-service-solutions">
            <span className="vtec-eyebrow">O QUE VOCÊ PRECISA SABER</span>
            <h2>Entenda nossas soluções</h2>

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

        <section className="vtec-service-benefits">
          <span className="vtec-eyebrow">VANTAGENS</span>
          <h2>Atendimento pensado para sua empresa</h2>

          <div className="vtec-benefits">
            {benefits.map((benefit) => (
              <div className="vtec-benefit" key={benefit}>
                <CheckCircle2 size={21} />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="vtec-contact-banner">
          <div>
            <h2>{supportTitle}</h2>
            <p>{supportDescription}</p>
          </div>

          <Link to="/contato" className="vtec-secondary-button">
            Falar com a VTEC <ArrowRight size={18} />
          </Link>
        </section>
      </section>
    </main>
  )
}

export default ServicePage