
import ServicePage from '../components/ServicePage'

function AssistenciaTecnica() {
  return (
    <ServicePage
      title="Manutenção e assistência técnica"
      description="Suporte e assistência para ajudar sua empresa a manter seus equipamentos funcionando."
      benefits={[
        'Manutenção de equipamentos',
        'Suporte técnico',
        'Atendimento para necessidades de informática',
      ]}
    />
  )
}

export default AssistenciaTecnica
