import {
  MapPin,
  MessageCircle,
  Camera,
  ArrowRight,
} from 'lucide-react'

function Contato() {
  return (
    <main className="vtec-page">
      <section className="vtec-page-hero">
        <span className="vtec-eyebrow">ESTAMOS À DISPOSIÇÃO</span>
        <h1>Vamos conversar?</h1>
        <p>
          Precisa de informações sobre nossos serviços ou soluções?
          Entre em contato com a equipe VTEC. Estamos prontos para
          atender você.
        </p>
      </section>

      <section className="vtec-content">
        <div className="vtec-contact-grid">
          <a
            className="vtec-contact-card"
            href="https://wa.me/5588999572988"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={30} />
            <h2>WhatsApp</h2>
            <p>(88) 99957-2988</p>
            <span>
              Iniciar conversa <ArrowRight size={16} />
            </span>
          </a>

          <a
            className="vtec-contact-card"
            href="https://www.instagram.com/vtec_automacao/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Camera size={30} />
            <h2>Instagram</h2>
            <p>@vtec_automacao</p>
            <span>
              Visitar perfil <ArrowRight size={16} />
            </span>
          </a>

          <a
            className="vtec-contact-card"
            href="https://www.google.com/maps/search/?api=1&query=Rua+Vicente+Favela%2C+360%2C+Centro%2C+Lavras+da+Mangabeira%2C+CE"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin size={30} />
            <h2>Endereço</h2>
            <p>Rua Vicente Favela, 360 – Centro</p>
            <p>Lavras da Mangabeira – CE</p>
            <span>
              Ver localização <ArrowRight size={16} />
            </span>
          </a>
        </div>
      </section>
    </main>
  )
}

export default Contato
