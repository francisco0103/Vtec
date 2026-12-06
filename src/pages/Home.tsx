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
  BadgeCheck,
  Handshake,
  Store,
} from 'lucide-react'
import PageMeta from '../components/PageMeta'
import { site } from '../data/site'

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
    icon: BadgeCheck,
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

const differentials = [
  {
    icon: CalendarDays,
    title: 'Experiência desde 1998',
    description:
      'Atuação no mercado regional há mais de duas décadas, acompanhando as mudanças da tecnologia e do comércio.',
  },
  {
    icon: Store,
    title: 'Soluções completas',
    description:
      'Sistemas, equipamentos, pagamentos e assistência técnica em um só lugar, para a rotina da sua empresa.',
  },
  {
    icon: Handshake,
    title: 'Atendimento próximo',
    description:
      'Orientação para entender a necessidade de cada negócio e apresentar a opção adequada, sem complicação.',
  },
  {
    icon: MapPin,
    title: 'Presença local',
    description:
      'Empresa de Lavras da Mangabeira – CE, com atendimento voltado a empresas e comércios da região.',
  },
]

function Home() {
  const years = new Date().getFullYear() - site.foundedYear

  const stats = [
    {
      icon: CalendarDays,
      number: String(years),
      label: 'anos de experiência no mercado',
    },
    {
      icon: Layers,
      number: '6',
      label: 'soluções para o seu negócio',
    },
    {
      icon: MapPin,
      number: String(site.foundedYear),
      label: `fundação em ${site.city}`,
    },
  ]

  return (
    <>
      <PageMeta
        title="Início"
        description="VTEC Informática e Automação: sistemas fiscais, certificados digitais, TEF e Smart POS, equipamentos, assistência técnica e automação comercial em Lavras da Mangabeira – CE."
      />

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

            <p className="home-hero-facts">
              <span>Desde {site.foundedYear}</span>
              <span aria-hidden="true">•</span>
              <span>{site.city}</span>
              <span aria-hidden="true">•</span>
              <a href={`tel:${site.whatsapp.number}`}>
                {site.whatsapp.display}
              </a>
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
        className="home-differentials"
        aria-labelledby="home-differentials-title"
      >
        <div className="vtec-content">
          <div className="vtec-section-heading">
            <span className="vtec-eyebrow">POR QUE A VTEC</span>
            <h2 id="home-differentials-title">
              Tecnologia com experiência e atendimento próximo.
            </h2>
          </div>

          <div className="differentials-grid">
            {differentials.map(({ icon: Icon, title, description }) => (
              <article className="differential-card" key={title}>
                <Icon size={26} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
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
              <blockquote className="home-quote">
                <p>
                  “Tecnologia próxima de quem faz o comércio acontecer.”
                </p>
                <footer>— VTEC Informática e Automação</footer>
              </blockquote>
              <Link to="/sobre" className="vtec-secondary-button">
                Conheça a VTEC <ArrowRight size={18} />
              </Link>
            </div>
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
      </section>

      <section className="home-doubts" aria-labelledby="home-doubts-title">
        <div className="vtec-content">
          <div className="vtec-section-heading home-doubts-heading">
            <h2 id="home-doubts-title">Ficou alguma dúvida? Fale com nossa equipe</h2>
            <p>
              Entre em contato pelo WhatsApp ou por ligação e conheça as
              soluções da VTEC para a sua empresa.
            </p>
          </div>

          <div className="home-doubts-grid">
            <a
              className="home-doubt-card"
              href={site.whatsapp.url}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={30} aria-hidden="true" />
              <h3>WhatsApp</h3>
              <p>{site.whatsapp.display}</p>
              <span>
                Iniciar conversa <ArrowRight size={16} aria-hidden="true" />
              </span>
            </a>

            <a className="home-doubt-card" href={`tel:${site.whatsapp.number}`}>
              <Phone size={30} aria-hidden="true" />
              <h3>Ligação</h3>
              <p>{site.whatsapp.display}</p>
              <span>
                Ligar agora <ArrowRight size={16} aria-hidden="true" />
              </span>
            </a>
          </div>

          <p className="home-doubts-note">
            O atendimento é feito diretamente pelo WhatsApp ou por
            ligação — não há formulário de contato neste site. Veja
            todos os canais na nossa{' '}
            <Link to="/contato">página de contato</Link>.
          </p>
        </div>
      </section>
    </>
  )
}

export default Home
