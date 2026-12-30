import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Monitor,
  Settings,
  ShieldCheck,
  Headset,
  ShoppingCart,
  Clock,
  MapPin,
  User,
} from 'lucide-react'
import PageMeta from '../components/PageMeta'
import { site } from '../data/site'

const areas = [
  {
    icon: Monitor,
    title: 'Automação e sistemas fiscais',
    description:
      'Sistemas de gestão e soluções fiscais para apoiar as operações de empresas e estabelecimentos comerciais.',
  },
  {
    icon: ShieldCheck,
    title: 'Certificação digital e pagamentos',
    description:
      'Certificados digitais, soluções TEF e Smart POS para as necessidades do ambiente comercial.',
  },
  {
    icon: ShoppingCart,
    title: 'Hardware e equipamentos',
    description:
      'Venda de equipamentos de informática, hardware, acessórios e suprimentos.',
  },
  {
    icon: Settings,
    title: 'Assistência e consultoria',
    description:
      'Assistência técnica, manutenção, montagem e consultoria em tecnologia.',
  },
]

function Sobre() {
  return (
    <div className="vtec-page">
      <PageMeta
        title="Sobre a VTEC"
        description="Conheça a VTEC Informática e Automação, empresa fundada em 20 de março de 1998 em Lavras da Mangabeira – CE, com soluções em informática e automação comercial."
      />

      <section className="vtec-page-hero" aria-labelledby="sobre-titulo">
        <span className="vtec-eyebrow">CONHEÇA A VTEC</span>
        <h1 id="sobre-titulo">Experiência em tecnologia. Soluções para o seu negócio.</h1>
        <p>
          Desde 1998, a VTEC Informática e Automação acompanha as
          necessidades de empresas e comércios, oferecendo soluções
          em informática e automação comercial.
        </p>

        <Link to="/contato" className="vtec-primary-button">
          Fale com nossa equipe <ArrowRight size={18} />
        </Link>
      </section>

      <section className="vtec-content vtec-about-content">
        <div className="vtec-about-intro">
          <div>
            <span className="vtec-eyebrow">NOSSA HISTÓRIA</span>
            <h2>Uma trajetória construída com tecnologia</h2>
          </div>

          <div>
            <p>
              Fundada em 20 de março de 1998, em Lavras da Mangabeira,
              no Ceará, a VTEC iniciou sua trajetória com atuação no
              comércio de equipamentos e suprimentos de informática.
            </p>
            <p>
              Ao longo dos anos, ampliou sua atuação para acompanhar
              as mudanças do mercado, incorporando soluções de
              automação comercial, sistemas fiscais, pagamentos
              digitais e serviços técnicos.
            </p>
          </div>
        </div>

        <div className="vtec-about-highlights">
          <article>
            <Clock size={28} />
            <div>
              <strong>Desde 1998</strong>
              <span>Experiência no mercado regional</span>
            </div>
          </article>

          <article>
            <MapPin size={28} />
            <div>
              <strong>Lavras da Mangabeira</strong>
              <span>Presença no Ceará</span>
            </div>
          </article>

          <article>
            <User size={28} />
            <div>
              <strong>{site.founder}</strong>
              <span>Fundador da VTEC</span>
            </div>
          </article>
        </div>

        <div className="vtec-about-founder">
          <span className="vtec-eyebrow">O FUNDADOR</span>
          <h2>Quem fundou a VTEC</h2>
          <p>
            A VTEC Informática e Automação foi fundada por{' '}
            <strong>{site.founder}</strong>, em 20 de março de 1998,
            em Lavras da Mangabeira – CE. A empresa nasceu do comércio
            de equipamentos e suprimentos de informática e cresceu
            junto com as empresas e os comércios da região, ampliando
            sua atuação para sistemas, automação comercial, pagamentos
            digitais e serviços técnicos.
          </p>
        </div>

        <div className="vtec-about-areas">
          <span className="vtec-eyebrow">O QUE FAZEMOS</span>
          <h2>Soluções para diferentes necessidades</h2>

          <div className="vtec-about-grid">
            {areas.map((area) => {
              const Icon = area.icon

              return (
               <article className="vtec-service-card" key={area.title}>
  <div className="service-icon">
    <Icon size={25} />
  </div>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </article>
              )
            })}
          </div>
        </div>

        <div className="vtec-about-support">
          <div>
            <span className="vtec-eyebrow">NOSSO COMPROMISSO</span>
            <h2>Tecnologia próxima de quem faz o comércio acontecer</h2>
            <p>
              Nosso trabalho é entender as necessidades de cada
              negócio e apresentar soluções tecnológicas que
              contribuam para uma rotina mais organizada e eficiente.
            </p>
          </div>

          <div className="vtec-about-support-icon">
            <Headset size={52} strokeWidth={1.5} />
          </div>
        </div>

        <div className="vtec-contact-banner">
          <div>
            <h2>Conte com a experiência da VTEC</h2>
            <p>
              Entre em contato e conheça nossas soluções para sua empresa.
            </p>
          </div>

          <Link to="/contato" className="vtec-secondary-button">
            Entre em contato <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Sobre
