import { MessageCircle } from 'lucide-react'
import { site } from '../data/site'

function WhatsAppButton() {
  return (
    <a
      className="vtec-whatsapp"
      href={site.whatsapp.url}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar com a VTEC pelo WhatsApp"
    >
      <MessageCircle size={25} aria-hidden="true" />
      <span>Fale conosco</span>
    </a>
  )
}

export default WhatsAppButton
