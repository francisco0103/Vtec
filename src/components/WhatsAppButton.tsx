
import { MessageCircle } from 'lucide-react'

function WhatsAppButton() {
  return (
    <a
      className="vtec-whatsapp"
      href="https://wa.me/5588999572988"
      target="_blank"
      rel="noreferrer"
      aria-label="Falar com a VTEC pelo WhatsApp"
    >
      <MessageCircle size={25} />
      <span>Fale conosco</span>
    </a>
  )
}

export default WhatsAppButton
