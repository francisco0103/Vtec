import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const STORAGE_KEY = 'vtec-cookie-consent'

/**
 * Aviso sobre cookies — honesto: o site é estático e não usa cookies
 * de rastreamento, analytics, publicidade ou qualquer rastreador.
 * A única coisa guardada é a escolha sobre este aviso, no
 * armazenamento local do navegador. Por isso há um só botão,
 * "Entendi", em vez de aceitar/rejeitar um rastreamento que não existe.
 */
function CookieBanner() {
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      return !window.localStorage.getItem(STORAGE_KEY)
    } catch {
      return true
    }
  })

  // Levanta o botão flutuante do WhatsApp enquanto o aviso está visível,
  // para ele não cobrir os botões do aviso em telas pequenas.
  useEffect(() => {
    document.body.classList.toggle('cookie-banner-visible', visible)
    return () => {
      document.body.classList.remove('cookie-banner-visible')
    }
  }, [visible])

  function dismiss() {
    try {
      window.localStorage.setItem(STORAGE_KEY, 'visto')
    } catch {
      // Armazenamento local indisponível: o aviso volta na próxima visita.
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
        Este site não usa cookies de rastreamento, analytics ou
        publicidade. Guardamos apenas a sua escolha sobre este aviso,
        no armazenamento local do seu navegador. Saiba mais na nossa{' '}
        <Link to="/privacidade">Política de Privacidade</Link>.
      </p>
      <div className="cookie-banner-actions">
        <button
          type="button"
          className="vtec-primary-button"
          onClick={dismiss}
        >
          Entendi
        </button>
      </div>
    </div>
  )
}

export default CookieBanner
