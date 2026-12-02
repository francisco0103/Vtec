
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

type ServicePageProps = {
  title: string
  description: string
  benefits: string[]
}

function ServicePage({ title, description, benefits }: ServicePageProps) {
  return (
    <section className="vtec-page">
      <div className="vtec-page-hero">
        <span className="vtec-eyebrow">SOLUÇÕES VTEC</span>
        <h1>{title}</h1>
        <p>{description}</p>
        <a
          className="vtec-primary-button"
          href={`https://wa.me/5588999572988?text=${encodeURIComponent(`Olá! Gostaria de saber mais sobre ${title}.`)}`}
          target="_blank"
          rel="noreferrer"
        >
          Solicitar atendimento <ArrowRight size={18} />
        </a>
      </div>

      <div className="vtec-content">
        <span className="vtec-eyebrow">COMO PODEMOS AJUDAR</span>
        <h2>Soluções para sua empresa</h2>

        <div className="vtec-benefits">
          {benefits.map((benefit) => (
            <div className="vtec-benefit" key={benefit}>
              <CheckCircle2 size={21} />
              <span>{benefit}</span>
            </div>
          ))}
        </div>

        <div className="vtec-contact-banner">
          <div>
            <h2>Precisa de mais informações?</h2>
            <p>Entre em contato com nossa equipe.</p>
          </div>
          <Link to="/contato" className="vtec-secondary-button">
            Falar com a VTEC <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ServicePage
