
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  ChevronDown,
  Cpu,
  FileCheck,
  Headset,
  Menu,
  Monitor,
  Phone,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  X,
  Zap,
} from "lucide-react";
import "./App.css";

const services = [
  {
    icon: FileCheck,
    number: "01",
    title: "Sistemas fiscais",
    description:
      "Soluções para facilitar a rotina fiscal e dar mais organização ao seu negócio.",
  },
  {
    icon: ShieldCheck,
    number: "02",
    title: "Certificados digitais",
    description:
      "Certificação digital com praticidade, segurança e orientação especializada.",
  },
  {
    icon: Smartphone,
    number: "03",
    title: "TEF e Smart POS",
    description:
      "Tecnologia para tornar os pagamentos do seu estabelecimento mais simples.",
  },
  {
    icon: ShoppingCart,
    number: "04",
    title: "Equipamentos e suprimentos",
    description:
      "Equipamentos e produtos para acompanhar as necessidades da sua empresa.",
  },
  {
    icon: Headset,
    number: "05",
    title: "Manutenção e assistência",
    description:
      "Suporte técnico para manter seus equipamentos funcionando corretamente.",
  },
  {
    icon: Cpu,
    number: "06",
    title: "Automação comercial",
    description:
      "Tecnologia para otimizar processos e melhorar a gestão do seu negócio.",
  },
];

const whatsappLink =
  "https://wa.me/5588999572988?text=Olá!%20Gostaria%20de%20conhecer%20as%20soluções%20da%20VTEC.";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-wrapper">
      <div className="topbar">
        <div className="container topbar-content">
          <span>
            <span className="status-dot" />
            Tecnologia para impulsionar seu negócio
          </span>
          <a href={whatsappLink} target="_blank" rel="noreferrer">
            Fale com um especialista <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      <header className="header">
        <div className="container header-content">
          <a href="#inicio" className="brand" onClick={closeMenu}>
            <span className="brand-symbol">
              <Zap size={23} fill="currentColor" />
            </span>
            <span className="brand-name">
              VTEC
              <small>INFORMÁTICA E AUTOMAÇÃO</small>
            </span>
          </a>

          <button
            className="mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <nav className={`navigation ${menuOpen ? "navigation-open" : ""}`}>
            <a href="#inicio" onClick={closeMenu}>Início</a>
            <a href="#servicos" onClick={closeMenu}>Soluções</a>
            <a href="#sobre" onClick={closeMenu}>Sobre nós</a>
            <a href="#contato" onClick={closeMenu}>Contato</a>
            <a
              className="nav-cta"
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
            >
              Fale conosco <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-grid" />
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />

          <div className="container hero-content">
            <motion.div
              className="hero-copy"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="eyebrow">
                <span className="eyebrow-line" />
                SISTEMAS · AUTOMAÇÃO · TECNOLOGIA
              </div>

              <h1>
                Seu negócio merece
                <br />
                <span>tecnologia</span> que
                <br />
                faz acontecer.
              </h1>

              <p className="hero-description">
                Soluções em informática e automação comercial para simplificar
                processos, conectar pessoas e impulsionar empresas.
              </p>

              <div className="hero-actions">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-primary"
                >
                  Converse com a VTEC <ArrowRight size={18} />
                </a>
                <a href="#servicos" className="button button-secondary">
                  Conheça nossas soluções
                </a>
              </div>

              <div className="hero-note">
                <BadgeCheck size={17} />
                Tecnologia e suporte para o dia a dia da sua empresa.
              </div>
            </motion.div>

            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="visual-orbit orbit-one" />
              <div className="visual-orbit orbit-two" />
              <div className="visual-core">
                <div className="core-glow" />
                <Cpu size={88} strokeWidth={1.1} />
                <span>VTEC</span>
                <small>TECNOLOGIA EM MOVIMENTO</small>
              </div>

              <div className="floating-card floating-card-top">
                <span className="floating-icon"><Monitor size={19} /></span>
                <span>
                  <strong>Soluções inteligentes</strong>
                  <small>Para sua empresa</small>
                </span>
              </div>

              <div className="floating-card floating-card-bottom">
                <span className="floating-icon"><ShieldCheck size={19} /></span>
                <span>
                  <strong>Suporte especializado</strong>
                  <small>Conte com a VTEC</small>
                </span>
              </div>

              <div className="visual-caption">INOVAÇÃO QUE CONECTA</div>
            </motion.div>
          </div>

          <div className="container hero-bottom">
            <span>01 — TECNOLOGIA PARA NEGÓCIOS</span>
            <a href="#servicos">Explore nossas soluções <ChevronDown size={15} /></a>
          </div>
        </section>

        <section className="services-section section-padding" id="servicos">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-line" />
                  O QUE FAZEMOS
                </div>
                <h2>
                  Tecnologia para cada
                  <br />
                  <span>etapa do seu negócio.</span>
                </h2>
              </div>
              <p>
                Da gestão aos equipamentos, reunimos soluções que ajudam sua
                empresa a trabalhar melhor.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <motion.article
                    className="service-card"
                    key={service.number}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: index * 0.07 }}
                  >
                    <div className="service-card-top">
                      <span className="service-icon"><Icon size={23} /></span>
                      <span className="service-number">{service.number}</span>
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <a href="#contato" aria-label={`Consultar sobre ${service.title}`}>
                      Saiba mais <ArrowUpRight size={16} />
                    </a>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="about-section section-padding" id="sobre">
          <div className="container about-content">
            <div className="about-visual">
              <div className="about-frame">
                <div className="about-frame-inner">
                  <Cpu size={64} strokeWidth={1} />
                  <span>TECNOLOGIA</span>
                  <strong>QUE APROXIMA.</strong>
                </div>
                <div className="about-corner about-corner-one" />
                <div className="about-corner about-corner-two" />
              </div>
              <span className="about-side-label">VTEC INFORMÁTICA E AUTOMAÇÃO</span>
            </div>

            <div className="about-copy">
              <div className="eyebrow">
                <span className="eyebrow-line" />
                SOBRE A VTEC
              </div>
              <h2>
                Mais que tecnologia.
                <br />
                <span>Uma parceira para</span>
                <br />
                o seu negócio.
              </h2>
              <p>
                A VTEC Informática e Automação oferece soluções em tecnologia
                para empresas que buscam mais organização, praticidade e
                eficiência em suas operações.
              </p>
              <p>
                Trabalhamos com sistemas, automação comercial, equipamentos
                e suporte técnico, sempre buscando entender as necessidades
                de cada negócio.
              </p>
              <a href="#contato" className="text-link">
                Vamos conversar <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>

        <section className="contact-section section-padding" id="contato">
          <div className="container contact-content">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" />
                FALE COM A VTEC
              </div>
              <h2>
                Vamos encontrar
                <br />
                a solução certa
                <br />
                <span>para sua empresa.</span>
              </h2>
              <p>
                Conte o que seu negócio precisa. Nossa equipe está pronta
                para conversar com você.
              </p>
            </div>

            <div className="contact-card">
              <span className="contact-card-icon"><Phone size={22} /></span>
              <small>ATENDIMENTO PELO WHATSAPP</small>
              <strong>(88) 99957-2988</strong>
              <p>Entre em contato para conhecer nossas soluções.</p>
              <a href={whatsappLink} target="_blank" rel="noreferrer">
                Iniciar conversa <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-main">
          <a href="#inicio" className="brand footer-brand">
            <span className="brand-symbol"><Zap size={23} fill="currentColor" /></span>
            <span className="brand-name">
              VTEC
              <small>INFORMÁTICA E AUTOMAÇÃO</small>
            </span>
          </a>

          <p>Sistemas • Automação • Tecnologia</p>

          <div className="footer-address">
            <strong>Onde estamos</strong>
            <span>Rua Vicente Favela, 360 – Centro</span>
            <span>Lavras da Mangabeira – CE, CEP 63300-000</span>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} VTEC Informática e Automação.</span>
          <a href="https://www.instagram.com/vtec_automacao/" target="_blank" rel="noreferrer">
            Instagram <ArrowUpRight size={14} />
          </a>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Conversar com a VTEC pelo WhatsApp"
      >
        <Phone size={22} />
        <span>Fale conosco</span>
      </a>
    </div>
  );
}

export default App;
