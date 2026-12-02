
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ShieldCheck,
  Monitor,
  Headset,
  Zap,
  Printer,
  CreditCard,
  Settings,
  CheckCircle2,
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

function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero-inner">
          <div className="home-hero-copy">
            <span className="home-eyebrow">
              SISTEMAS • AUTOMAÇÃO • TECNOLOGIA
            </span>

            <h1>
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

            <div className="home-highlights">
              {highlights.map((item) => (
                <div key={item}>
                  <CheckCircle2 size={17} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="home-hero-visual" aria-label="Soluções de informática e automação comercial">
            <div className="home-visual-glow" />

            <div className="home-device-card home-monitor">
              <div className="device-top">
                <span />
                <span />
                <span />
              </div>
              <div className="monitor-screen">
                <div className="screen-sidebar" />
                <div className="screen-content">
                  <div />
                  <div />
                  <div />
                  <div />
                </div>
              </div>
              <Monitor size={34} />
              <span className="device-label">Sistemas de gestão</span>
            </div>

            <div className="home-device-card home-pos">
              <CreditCard size={38} />
              <span className="device-label">Smart POS</span>
            </div>

            <div className="home-device-card home-printer">
              <Printer size={38} />
              <span className="device-label">Equipamentos</span>
            </div>

            <div className="home-visual-badge">
              <Zap size={18} />
              <span>Tecnologia para sua empresa</span>
            </div>
          </div>
        </div>
      </section>

      <section className="home-services vtec-content">
        <div className="vtec-section-heading">
          <span className="vtec-eyebrow">NOSSAS SOLUÇÕES</span>
          <h2>Tudo o que sua empresa precisa em tecnologia.</h2>
          <p>
            Conheça nossas soluções para simplificar processos e
            melhorar a rotina do seu negócio.
          </p>
        </div>

        <div className="vtec-service-grid">
          {services.map(({ title, description, path, icon: Icon }) => (
            <Link to={path} className="vtec-service-card" key={path}>
              <div className="service-icon">
                <Icon size={27} />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <span>
                Saiba mais <ArrowRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-about">
        <div className="home-about-inner">
          <div className="home-about-mark">
            <span>VTEC</span>
            <small>INFORMÁTICA E AUTOMAÇÃO</small>
            <div className="about-mark-line" />
            <Settings size={48} />
          </div>

          <div className="home-about-copy">
            <span className="vtec-eyebrow">SOBRE A VTEC</span>
            <h2>Mais tecnologia, mais praticidade para o seu negócio.</h2>
            <p>
              A VTEC oferece soluções em informática e automação comercial
              para atender às necessidades de empresas e comerciantes.
              Nosso objetivo é aproximar a tecnologia da rotina de quem empreende.
            </p>
            <Link to="/sobre" className="vtec-primary-button">
              Conheça a VTEC <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div>
          <span className="home-eyebrow">VAMOS CONVERSAR?</span>
          <h2>Encontre a solução ideal para sua empresa.</h2>
          <p>
            Entre em contato com nossa equipe e conheça as soluções da VTEC.
          </p>
          <Link to="/contato" className="home-cta-button">
            Fale com nossa equipe <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  )
}

export default Home
