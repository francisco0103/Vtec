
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

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const navigate = useNavigate()

  const closeMenu = () => setMenuOpen(false)

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const term = searchTerm.trim().toLocaleLowerCase('pt-BR')

    if (!term) return

    const result = navigation.find((item) =>
      item.label.toLocaleLowerCase('pt-BR').includes(term),
    )

    if (result) {
      navigate(result.path)
      setSearchTerm('')
      setSearchOpen(false)
      closeMenu()
    }
  }

  return (
    <header className="site-header">
      <div className="header-container">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-name">VTEC</span>
          <span className="brand-description">INFORMÁTICA E AUTOMAÇÃO</span>
        </Link>

        <nav className={`main-navigation ${menuOpen ? 'is-open' : ''}`}>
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
            onClick={() => setSearchOpen(!searchOpen)}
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
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="O que você está procurando?"
            aria-label="Pesquisar no site"
            autoFocus
          />
          <button type="submit" aria-label="Pesquisar">
            <Search size={20} />
          </button>
        </form>
      )}
    </header>
  )
}

export default Header
