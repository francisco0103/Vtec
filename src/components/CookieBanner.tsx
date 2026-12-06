
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const STORAGE_KEY = 'vtec-cookie-consent'

function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(STORAGE_KEY)) {
        setVisible(true)
      }
    } catch {
      setVisible(true)
    }
  }, [])

  function choose(value: 'aceito' | 'rejeitado') {
    try {
      window.localStorage.setItem(STORAGE_KEY, value)
    } catch {
      // Armazenamento local indisponível: a escolha não será lembrada.
    }
    setVisible(false)
  }

  if (!visible) {
    return null
  }

  return (
    <div
      className="cookie-banner"
      role="region"
      aria-label="Aviso sobre cookies"
    >
      <p>
        Este site não usa cookies de rastreamento. Usamos apenas o
        armazenamento local do seu navegador para lembrar a sua escolha
        neste aviso. Saiba mais na nossa{' '}
        <Link to="/privacidade">Política de Privacidade</Link>.
      </p>
      <div className="cookie-banner-actions">
        <button
          type="button"
          className="vtec-primary-button"
          onClick={() => choose('aceito')}
        >
          Aceitar
        </button>
        <button
          type="button"
          className="vtec-secondary-button"
          onClick={() => choose('rejeitado')}
        >
          Rejeitar
        </button>
      </div>
    </div>
  )
}

export default CookieBanner
