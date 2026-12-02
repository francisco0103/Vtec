
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

function Sobre() {
  return (
    <section className="vtec-page">
      <div className="vtec-page-hero">
        <span className="vtec-eyebrow">CONHEÇA NOSSA EMPRESA</span>
        <h1>Sobre a VTEC</h1>
        <p>
          Informática, sistemas e automação para atender às necessidades
          de empresas e estabelecimentos comerciais.
        </p>
        <Link to="/contato" className="vtec-primary-button">
          Fale com a equipe <ArrowRight size={18} />
        </Link>
      </div>

      <div className="vtec-content vtec-about-content">
        <span className="vtec-eyebrow">NOSSA ATUAÇÃO</span>
        <h2>Tecnologia a serviço dos negócios</h2>
        <p>
          A VTEC Informática e Automação atua com soluções em sistemas
          fiscais, certificados digitais, TEF, Smart POS, equipamentos,
          assistência técnica e automação comercial.
        </p>
        <p>
          Nosso objetivo é oferecer orientação e soluções tecnológicas
          de acordo com as necessidades de cada cliente.
        </p>
      </div>
    </section>
  )
}

export default Sobre
