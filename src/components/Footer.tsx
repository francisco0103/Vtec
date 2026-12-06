
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="vtec-footer">
      <div className="vtec-footer-inner">
        <div>
          <Link to="/" className="vtec-footer-brand">VTEC</Link>
          <p>Sistemas • Automação • Tecnologia</p>
          <p>Soluções em informática e automação comercial.</p>
        </div>

        <div>
          <h3>Navegação</h3>
          <Link to="/">Início</Link>
          <Link to="/sobre">Sobre a VTEC</Link>
          <Link to="/contato">Contato</Link>
        </div>

        <div>
          <h3>Informações legais</h3>
          <Link to="/privacidade">Política de Privacidade</Link>
          <Link to="/termos">Termos de Uso</Link>
          <p>Site institucional, sem venda online direta.</p>
        </div>

        <div>
          <h3>Contato</h3>
          <a href="https://wa.me/5588999572988" target="_blank" rel="noreferrer">
            (88) 99957-2988
          </a>
          <p>Rua Vicente Favela, 360 – Centro</p>
          <p>Lavras da Mangabeira – CE</p>
        </div>
      </div>

      <div className="vtec-copyright">
        © {new Date().getFullYear()} VTEC Informática e Automação.
        Todos os direitos reservados.
      </div>
    </footer>
  )
}

export default Footer
