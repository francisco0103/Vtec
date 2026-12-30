import {
  MapPin,
  MessageCircle,
  Camera,
  ArrowRight,
} from 'lucide-react'
import PageMeta from '../components/PageMeta'
import { site } from '../data/site'

function Contato() {
  return (
    <div className="vtec-page">
      <PageMeta
        title="Contato"
        description="Fale com a VTEC Informática e Automação pelo WhatsApp (88) 99957-2988 ou pelo Instagram @vtec_automacao. Rua Vicente Favela, 360 – Centro, Lavras da Mangabeira – CE."
      />

      <section className="vtec-page-hero" aria-labelledby="contato-titulo">
        <span className="vtec-eyebrow">ESTAMOS À DISPOSIÇÃO</span>
        <h1 id="contato-titulo">Vamos conversar?</h1>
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
            href={site.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={30} />
            <h2>WhatsApp</h2>
            <p>{site.whatsapp.display}</p>
            <span>
              Iniciar conversa <ArrowRight size={16} />
            </span>
          </a>

          <a
            className="vtec-contact-card"
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Camera size={30} />
            <h2>Instagram</h2>
            <p>{site.instagram.handle}</p>
            <span>
              Visitar perfil <ArrowRight size={16} />
            </span>
          </a>

          <a
            className="vtec-contact-card"
            href={site.address.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin size={30} />
            <h2>Endereço</h2>
            <p>{site.address.street}</p>
            <p>{site.address.city} – CEP {site.address.cep}</p>
            <span>
              Ver localização <ArrowRight size={16} />
            </span>
          </a>
        </div>

        <p className="contact-note">
          O atendimento é feito diretamente pelo WhatsApp ou pelo
          Instagram. <strong>Não há formulário de contato neste
          site</strong> e nenhum mapa embutido: ao clicar em “Ver
          localização”, você abre o Google Maps em uma nova aba.
        </p>
      </section>
    </div>
  )
}

export default Contato
