import { useState, type FocusEvent } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, Search, X } from 'lucide-react'
import Logo from './Logo'
import MobileMenu from './MobileMenu'
import SearchBar from './SearchBar'
import { navigation } from '../data/navigation'
import { site } from '../data/site'

function Header() {
  const location = useLocation()

  // A troca de rota remonta o conteúdo do cabeçalho, o que fecha
  // menu mobile, busca e dropdown — inclusive ao voltar/avançar
  // no navegador — sem useEffect com setState.
  return <HeaderInner key={location.pathname} />
}

function HeaderInner() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null)

  function handleDropdownBlur(event: FocusEvent<HTMLLIElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setDropdownOpen(null)
    }
  }

  return (
    <>
      <a className="skip-link" href="#conteudo-principal">
        Pular para o conteúdo
      </a>

      <div className="top-bar">
        <div className="top-bar-inner">
          <a
            href={site.whatsapp.url}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp {site.whatsapp.display}
          </a>
          <Link to="/contato">Vamos conversar?</Link>
        </div>
      </div>

      <header className="site-header">
        <div className="header-container">
          <Link
            to="/"
            className="brand"
            aria-label="VTEC Informática e Automação — voltar para o início"
            onClick={() => setMenuOpen(false)}
          >
            <Logo className="brand-logo" />
          </Link>

          <nav aria-label="Navegação principal">
            <ul className="main-navigation">
              {navigation.map((item) => {
                if (!item.children) {
                  return (
                    <li key={item.id} className="nav-item">
                      <NavLink
                        to={item.path}
                        end={item.path === '/'}
                        className={({ isActive }) =>
                          isActive ? 'nav-link active' : 'nav-link'
                        }
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  )
                }

                const isOpen = dropdownOpen === item.id

                return (
                  <li
                    key={item.id}
                    className="nav-item nav-item--dropdown"
                    onMouseEnter={() => setDropdownOpen(item.id)}
                    onMouseLeave={() => setDropdownOpen(null)}
                    onFocus={() => setDropdownOpen(item.id)}
                    onBlur={handleDropdownBlur}
                  >
                    <NavLink
                      to={item.path}
                      aria-haspopup="true"
                      aria-expanded={isOpen}
                      className={({ isActive }) =>
                        isActive ? 'nav-link active' : 'nav-link'
                      }
                    >
                      {item.label}
                      <ChevronDown
                        size={14}
                        aria-hidden="true"
                        className="nav-link-chevron"
                      />
                    </NavLink>

                    {isOpen && (
                      <ul className="nav-dropdown">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <NavLink to={child.path}>{child.label}</NavLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="header-actions">
            <button
              className="search-toggle"
              type="button"
              aria-label={searchOpen ? 'Fechar busca' : 'Abrir busca'}
              aria-expanded={searchOpen}
              onClick={() => {
                setSearchOpen(!searchOpen)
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
          <div className="header-search">
            <SearchBar variant="header" autoFocus />
          </div>
        )}
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}

export default Header
