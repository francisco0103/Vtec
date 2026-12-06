import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronUp, Search, X } from 'lucide-react'
import Logo from './Logo'
import SearchBar from './SearchBar'
import { navigation } from '../data/navigation'

type MobileMenuProps = {
  open: boolean
  onClose: () => void
}

/**
 * Menu mobile de largura total, conforme a referência visual enviada
 * pelo proprietário: cabeçalho azul-marinho com a logo, botão X para
 * fechar e lupa de pesquisa; categoria aberta em faixa azul-marinho
 * com seta para cima; subcategorias em lista cinza-claro; demais
 * categorias visíveis abaixo, em branco.
 */
function MobileMenu({ open, onClose }: MobileMenuProps) {
  const [openCategory, setOpenCategory] = useState<string | null>(
    'automacao-comercial',
  )
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    if (!open) {
      return
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [open, onClose])

  if (!open) {
    return null
  }

  return (
    <div
      className="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu principal"
    >
      <div className="mobile-menu-header">
        <Link to="/" onClick={onClose} aria-label="VTEC — voltar para o início">
          <Logo className="mobile-menu-logo" />
        </Link>

        <div className="mobile-menu-header-actions">
          <button
            type="button"
            className="mobile-menu-close"
            onClick={onClose}
            aria-label="Fechar menu"
            autoFocus
          >
            <X size={30} aria-hidden="true" />
          </button>
          <span className="mobile-menu-divider" aria-hidden="true" />
          <button
            type="button"
            className="mobile-menu-search-toggle"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label={searchOpen ? 'Fechar busca' : 'Abrir busca'}
            aria-expanded={searchOpen}
          >
            <Search size={28} aria-hidden="true" />
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="mobile-menu-search">
          <SearchBar variant="menu" autoFocus onNavigate={onClose} />
        </div>
      )}

      <nav aria-label="Categorias do menu">
        <ul className="mobile-menu-list">
          {navigation.map((item) => {
            const isOpen = openCategory === item.id

            if (!item.children) {
              return (
                <li key={item.id}>
                  <Link
                    to={item.path}
                    className="mobile-menu-link"
                    onClick={onClose}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            }

            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={`mobile-menu-category ${isOpen ? 'is-open' : ''}`}
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpenCategory(isOpen ? null : item.id)
                  }
                >
                  <span>{item.label}</span>
                  {isOpen ? (
                    <ChevronUp size={30} aria-hidden="true" />
                  ) : (
                    <ChevronDown size={30} aria-hidden="true" />
                  )}
                </button>

                {isOpen && (
                  <ul className="mobile-menu-sublist">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <Link to={child.path} onClick={onClose}>
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}

export default MobileMenu
