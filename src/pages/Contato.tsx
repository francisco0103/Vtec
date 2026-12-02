import { MapPin, MessageCircle, Camera } from 'lucide-react'

function Contato() {
  return (
    <section className="vtec-page">
      <div className="vtec-page-hero">
        <span className="vtec-eyebrow">ESTAMOS À DISPOSIÇÃO</span>
        <h1>Entre em contato</h1>
        <p>
          Precisa de informações sobre nossos serviços?
          Fale com a equipe VTEC.
        </p>
      </div>

      <div className="vtec-contact-grid">
        <a
          className="vtec-contact-card"
          href="https://wa.me/5588999572988"
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={30} />
          <h2>WhatsApp</h2>
          <p>(88) 99957-2988</p>
          <span>Iniciar conversa</span>
        </a>

         <a
          className="vtec-contact-card"
          href="https://www.instagram.com/vtec_automacao/"
          target="_blank"
          rel="noreferrer"
        >
          <Camera size={30} />
          <h2>Instagram</h2>
          <p>@vtec_automacao</p>
          <span>Visitar perfil</span>
        </a> 

        <div className="vtec-contact-card">
          <MapPin size={30} />
          <h2>Endereço</h2>
          <p>Rua Vicente Favela, 360 – Centro</p>
          <p>Lavras da Mangabeira – CE, CEP 63300-000</p>
        </div>
      </div>
    </section>
  )
}

export default Contato
