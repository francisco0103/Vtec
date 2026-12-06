
import { useState, type FormEvent } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, X, Search } from 'lucide-react'

const navigation = [
  { label: 'Início', path: '/' },
  { label: 'Sistemas fiscais', path: '/sistemas-fiscais' },
  { label: 'Certificados digitais', path: '/certificados-digitais' },
  { label: 'TEF e Smart POS', path: '/tef-smart-pos' },
  { label: 'Equipamentos', path: '/equipamentos' },
  { label: 'Assistência técnica', path: '/assistencia-tecnica' },
  { label: 'Automação comercial', path: '/automacao-comercial' },
  { label: 'Sobre', path: '/sobre' },
  { label: 'Contato', path: '/contato' },
]

const searchIndex = [
  { path: '/', terms: ['início', 'home', 'principal'] },
  {
    path: '/sistemas-fiscais',
    terms: ['sistema', 'sistemas', 'fiscal', 'fiscais', 'nota fiscal', 'nf-e', 'nfc-e', 'digisat', 'gestão'],
  },
  {
    path: '/certificados-digitais',
    terms: ['certificado', 'certificados', 'digital', 'digitais', 'e-cpf', 'e-cnpj'],
  },
  {
    path: '/tef-smart-pos',
    terms: ['tef', 'smart pos', 'pos', 'maquininha', 'pagamento', 'cartão'],
  },
  {
    path: '/equipamentos',
    terms: ['equipamento', 'equipamentos', 'impressora', 'computador', 'leitor', 'suprimentos'],
  },
  {
    path: '/assistencia-tecnica',
    terms: ['assistência', 'assistencia', 'técnica', 'tecnica', 'manutenção', 'manutencao', 'conserto', 'suporte'],
  },
  {
    path: '/automacao-comercial',
    terms: ['automação', 'automacao', 'comercial', 'comércio', 'loja'],
  },
  {
    path: '/sobre',
    terms: ['sobre', 'empresa', 'vtec', 'quem somos'],
  },
  {
    path: '/contato',
    terms: ['contato', 'telefone', 'whatsapp', 'endereço', 'endereco', 'localização'],
  },
]

function normalizeText(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [searchMessage, setSearchMessage] = useState('')
  const navigate = useNavigate()

  const closeMenu = () => setMenuOpen(false)

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const term = normalizeText(searchTerm)

    if (!term) {
      setSearchMessage('Digite o que você está procurando.')
      return
    }

    const result = searchIndex.find((item) =>
      item.terms.some((word) => normalizeText(word).includes(term) || term.includes(normalizeText(word))),
    )

    if (result) {
      navigate(result.path)
      setSearchTerm('')
      setSearchMessage('')
      setSearchOpen(false)
      closeMenu()
      return
    }

    setSearchMessage('Não encontramos esse assunto. Tente outra palavra ou fale com nossa equipe.')
  }

  return (
    <>
      <a className="skip-link" href="#conteudo-principal">
        Pular para o conteúdo
      </a>

      <div className="top-bar">
        <div className="top-bar-inner">
          <a
            href="https://wa.me/5588999572988"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp (88) 99957-2988
          </a>
          <Link to="/contato">Vamos conversar?</Link>
        </div>
      </div>

      <header className="site-header">
      <div className="header-container">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-name">VTEC</span>
          <span className="brand-description">INFORMÁTICA E AUTOMAÇÃO</span>
        </Link>

        <nav
          className={`main-navigation ${menuOpen ? 'is-open' : ''}`}
          aria-label="Navegação principal"
        >
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={closeMenu}
              end={item.path === '/'}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="search-toggle"
            type="button"
            aria-label={searchOpen ? 'Fechar busca' : 'Abrir busca'}
            aria-expanded={searchOpen}
            onClick={() => {
              setSearchOpen(!searchOpen)
              setSearchMessage('')
            }}
          >
            {searchOpen ? <X size={21} /> : <Search size={21} />}
          </button>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <form className="header-search" onSubmit={handleSearch}>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => {
              setSearchTerm(event.target.value)
              setSearchMessage('')
            }}
            placeholder="O que você está procurando?"
            aria-label="Pesquisar no site"
            autoFocus
          />
          <button type="submit" aria-label="Pesquisar">
            <Search size={20} />
          </button>
          {searchMessage && (
            <p className="search-message" role="status">
              {searchMessage}
            </p>
          )}
        </form>
      )}
      </header>
    </>
  )
}

export default Header
