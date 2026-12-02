
import ServicePage from '../components/ServicePage'

function Equipamentos() {
  return (
    <ServicePage
      title="Equipamentos e suprimentos"
      description="Equipamentos e suprimentos de informática para apoiar o funcionamento da sua empresa."
      benefits={[
        'Equipamentos de informática',
        'Suprimentos para empresas',
        'Orientação para encontrar a solução adequada',
      ]}
    />
  )
}

export default Equipamentos
