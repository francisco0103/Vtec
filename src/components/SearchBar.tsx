import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { searchSite } from '../data/navigation'

type SearchBarProps = {
  variant: 'header' | 'menu'
  autoFocus?: boolean
  onNavigate?: () => void
  id?: string
}

function SearchBar({ variant, autoFocus, onNavigate, id }: SearchBarProps) {
  const [term, setTerm] = useState('')
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  const results = searchSite(term)
  const inputId = id ?? `busca-${variant}`
  const hasQuery = term.trim() !== ''

  function goTo(path: string) {
    setTerm('')
    setMessage('')
    onNavigate?.()
    navigate(path)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!hasQuery) {
      setMessage('Digite o que você está procurando.')
      return
    }

    const first = searchSite(term)[0]
    if (first) {
      goTo(first.path)
      return
    }

    setMessage(
      'Não encontramos esse assunto. Tente outra palavra ou fale com nossa equipe pelo WhatsApp.',
    )
  }

  return (
    <form
      className={`search-bar search-bar--${variant}`}
      role="search"
      onSubmit={handleSubmit}
    >
      <div className="search-bar-field">
        <label className="visually-hidden" htmlFor={inputId}>
          Pesquisar no site
        </label>
        <input
          id={inputId}
          type="search"
          value={term}
          onChange={(event) => {
            setTerm(event.target.value)
            setMessage('')
          }}
          placeholder="O que você está procurando?"
          autoComplete="off"
          autoFocus={autoFocus}
          aria-expanded={results.length > 0}
          aria-controls={`${inputId}-resultados`}
        />
        <button type="submit" aria-label="Pesquisar">
          <Search size={20} aria-hidden="true" />
        </button>
      </div>

      {hasQuery && results.length > 0 && (
        <ul
          id={`${inputId}-resultados`}
          className="search-results"
          aria-label="Resultados da busca"
        >
          {results.map((result) => (
            <li key={`${result.label}|${result.path}`}>
              <Link to={result.path} onClick={() => goTo(result.path)}>
                {result.label}
              </Link>
            </li>
          ))}
        </ul>
      )}

      {hasQuery && results.length === 0 && (
        <p className="search-message" role="status">
          Não encontramos esse assunto. Tente outra palavra ou fale com
          nossa equipe pelo WhatsApp.
        </p>
      )}

      {!hasQuery && message && (
        <p className="search-message" role="status">
          {message}
        </p>
      )}
    </form>
  )
}

export default SearchBar
