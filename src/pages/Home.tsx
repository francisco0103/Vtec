
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ShieldCheck,
  CreditCard,
  Printer,
  Headset,
  Settings,
  CheckCircle2,
  Phone,
  MessageCircle,
  CalendarDays,
  Layers,
  MapPin,
} from 'lucide-react'

const services = [
  {
    title: 'Sistemas fiscais',
    description: 'Sistemas para facilitar a gestão fiscal e as rotinas do seu negócio.',
    path: '/sistemas-fiscais',
    icon: ShieldCheck,
  },
  {
    title: 'Certificados digitais',
    description: 'Certificação digital com orientação para sua empresa.',
    path: '/certificados-digitais',
    icon: ShieldCheck,
  },
  {
    title: 'TEF e Smart POS',
    description: 'Soluções para tornar os pagamentos mais práticos e seguros.',
    path: '/tef-smart-pos',
    icon: CreditCard,
  },
  {
    title: 'Equipamentos e suprimentos',
    description: 'Equipamentos e acessórios para o funcionamento da sua operação.',
    path: '/equipamentos',
    icon: Printer,
  },
  {
    title: 'Assistência técnica',
    description: 'Suporte técnico e manutenção para seus equipamentos.',
    path: '/assistencia-tecnica',
    icon: Headset,
  },
  {
    title: 'Automação comercial',
    description: 'Tecnologia para integrar e organizar os processos comerciais.',
    path: '/automacao-comercial',
    icon: Settings,
  },
]

const highlights = [
  'Soluções para empresas e comércios',
  'Tecnologia e automação comercial',
  'Suporte e orientação especializada',
]

const stats = [
  {
    icon: CalendarDays,
    number: '28',
    label: 'anos de experiência no mercado',
  },
  {
    icon: Layers,
    number: '6',
    label: 'soluções para o seu negócio',
  },
  {
    icon: MapPin,
    number: '1998',
    label: 'fundação em Lavras da Mangabeira – CE',
  },
]

function Home() {
  return (
    <>
      <section className="home-hero" aria-labelledby="home-hero-title">
        <div className="home-hero-inner">
          <div className="home-hero-copy">
            <span className="home-eyebrow">
              SISTEMAS • AUTOMAÇÃO • TECNOLOGIA
            </span>

            <h1 id="home-hero-title">
              A tecnologia certa para fazer seu negócio <span>evoluir.</span>
            </h1>

            <p>
              Sistemas, equipamentos e soluções em automação comercial
              para sua empresa trabalhar com mais eficiência e praticidade.
            </p>

            <div className="home-hero-actions">
              <Link to="/contato" className="vtec-primary-button">
                Fale com a VTEC <ArrowRight size={18} />
              </Link>

              <Link to="/sobre" className="home-secondary-link">
                Conheça nossa empresa
              </Link>
            </div>

            <ul className="home-highlights">
              {highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        className="home-services-overlap"
        aria-labelledby="home-services-title"
      >
        <div className="vtec-content home-services-content">
          <div className="vtec-section-heading">
            <span className="vtec-eyebrow">NOSSAS SOLUÇÕES</span>
            <h2 id="home-services-title">
              Tudo o que sua empresa precisa em tecnologia.
            </h2>
            <p>
              Conheça nossas soluções para simplificar processos e
              melhorar a rotina do seu negócio.
            </p>
          </div>

          <div className="vtec-service-grid">
            {services.map(({ title, description, path, icon: Icon }) => (
              <Link to={path} className="vtec-service-card" key={path}>
                <div className="service-icon">
                  <Icon size={27} aria-hidden="true" />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <span>
                  Saiba mais <ArrowRight size={16} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        className="home-institutional"
        aria-labelledby="home-institutional-title"
      >
        <div className="vtec-content">
          <div className="home-institutional-inner">
            <div className="home-institutional-copy">
              <span className="vtec-eyebrow">SOBRE A VTEC</span>
              <h2 id="home-institutional-title">
                Tecnologia, confiança e experiência desde 1998.
              </h2>
              <p>
                Desde 1998, a VTEC Informática e Automação acompanha as
                necessidades de empresas e comércios, oferecendo soluções
                em informática e automação comercial.
              </p>
              <p>
                Fundada em 20 de março de 1998, em Lavras da Mangabeira,
                no Ceará, a VTEC iniciou sua trajetória no comércio de
                equipamentos e suprimentos de informática e ampliou sua
                atuação para automação comercial, sistemas fiscais,
                pagamentos digitais e serviços técnicos.
              </p>
              <Link to="/sobre" className="vtec-primary-button">
                Conheça a VTEC <ArrowRight size={18} />
              </Link>
            </div>

            <div className="home-stats">
              {stats.map(({ icon: Icon, number, label }) => (
                <div className="home-stat" key={label}>
                  <Icon size={30} aria-hidden="true" />
                  <strong className="home-stat-number">{number}</strong>
                  <span className="home-stat-label">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="home-commitment"
        aria-labelledby="home-commitment-title"
      >
        <div className="home-commitment-inner">
          <span className="home-eyebrow">NOSSO COMPROMISSO</span>
          <h2 id="home-commitment-title" className="visually-hidden">
            Nosso compromisso
          </h2>
          <blockquote>
            <p>
              “Tecnologia próxima de quem faz o comércio acontecer.”
            </p>
            <footer>— VTEC Informática e Automação</footer>
          </blockquote>
          <p className="home-commitment-text">
            Nosso trabalho é entender as necessidades de cada negócio e
            apresentar soluções tecnológicas que contribuam para uma
            rotina mais organizada e eficiente.
          </p>
        </div>
      </section>

      <section className="home-doubts" aria-labelledby="home-doubts-title">
        <div className="vtec-content">
          <div className="vtec-section-heading home-doubts-heading">
            <span className="vtec-eyebrow">FICOU ALGUMA DÚVIDA?</span>
            <h2 id="home-doubts-title">Fale com nossa equipe</h2>
            <p>
              Entre em contato pelo WhatsApp ou por ligação e conheça as
              soluções da VTEC para a sua empresa.
            </p>
          </div>

          <div className="home-doubts-grid">
            <a
              className="home-doubt-card"
              href="https://wa.me/5588999572988"
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={30} aria-hidden="true" />
              <h3>WhatsApp</h3>
              <p>(88) 99957-2988</p>
              <span>
                Iniciar conversa <ArrowRight size={16} aria-hidden="true" />
              </span>
            </a>

            <a className="home-doubt-card" href="tel:+5588999572988">
              <Phone size={30} aria-hidden="true" />
              <h3>Ligação</h3>
              <p>(88) 99957-2988</p>
              <span>
                Ligar agora <ArrowRight size={16} aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
