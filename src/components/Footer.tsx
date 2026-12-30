import { Link } from 'react-router-dom'
import Logo from './Logo'
import { navigation } from '../data/navigation'
import { site } from '../data/site'

const solutions = [
  { label: 'Automação comercial', path: '/automacao-comercial' },
  { label: 'Sistemas fiscais', path: '/sistemas-fiscais' },
  { label: 'Certificados digitais', path: '/certificados-digitais' },
  { label: 'TEF e Smart POS', path: '/tef-smart-pos' },
  { label: 'Equipamentos', path: '/equipamentos' },
  { label: 'Assistência técnica', path: '/assistencia-tecnica' },
]

function Footer() {
  return (
    <footer className="vtec-footer">
      <div className="vtec-footer-inner">
        <div>
          <Link to="/" aria-label="VTEC — voltar para o início">
            <Logo className="footer-logo" />
          </Link>
          <p>{site.slogan}</p>
          <p>Soluções em informática e automação comercial desde {site.foundedYear}.</p>
          <p>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noreferrer"
            >
              Instagram {site.instagram.handle}
            </a>
          </p>
        </div>

        <div>
          <h3>Navegação</h3>
          {navigation.map((item) => (
            <Link key={item.id} to={item.path}>
              {item.label}
            </Link>
          ))}
        </div>

        <div>
          <h3>Soluções</h3>
          {solutions.map((item) => (
            <Link key={item.path} to={item.path}>
              {item.label}
            </Link>
          ))}
        </div>

        <div>
          <h3>Contato</h3>
          <a href={site.whatsapp.url} target="_blank" rel="noreferrer">
            WhatsApp {site.whatsapp.display}
          </a>
          <a href={site.instagram.url} target="_blank" rel="noreferrer">
            Instagram {site.instagram.handle}
          </a>
          <p>{site.address.street}</p>
          <p>
            {site.address.city} – CEP {site.address.cep}
          </p>
          <p>CNPJ: {site.cnpj}</p>
          <p>E-mail: {site.email}</p>
        </div>
      </div>

      <div className="vtec-footer-legal">
        <Link to="/privacidade">Política de Privacidade</Link>
        <Link to="/termos">Termos de Uso</Link>
        <span>Site institucional, sem venda online direta.</span>
      </div>

      <div className="vtec-copyright">
        © {new Date().getFullYear()} {site.name}.
        Todos os direitos reservados.
      </div>
    </footer>
  )
}

export default Footer
